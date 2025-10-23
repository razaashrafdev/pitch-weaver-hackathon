import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { startupIdea, industry } = await req.json();
    console.log('Generating pitch for:', { startupIdea, industry });

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const prompt = `You are a professional startup consultant. Generate a complete startup pitch for the following idea:

Startup Idea: ${startupIdea}
Industry: ${industry || 'Not specified'}

Generate a comprehensive startup pitch in the following JSON format:
{
  "startupName": "Creative, memorable name",
  "tagline": "Catchy 5-8 word tagline",
  "elevatorPitch": "2-3 sentence compelling pitch",
  "problemSolution": "Clear problem and solution description",
  "targetAudience": "Specific target audience persona with demographics",
  "landingCopy": "Hero section copy for a landing page (2-3 sentences)"
}

Make it professional, exciting, and investor-ready. Be specific and actionable.`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: 'You are a professional startup consultant who generates structured, professional startup pitches.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.8,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Rate limit exceeded. Please try again in a moment.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'AI credits exhausted. Please add credits to continue.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    const generatedText = data.choices[0].message.content;
    
    console.log('Generated text:', generatedText);

    // Parse JSON from the response
    let pitchData;
    try {
      // Try to extract JSON from markdown code blocks if present
      const jsonMatch = generatedText.match(/```json\n([\s\S]*?)\n```/) || 
                       generatedText.match(/```\n([\s\S]*?)\n```/) ||
                       [null, generatedText];
      const parsed = JSON.parse(jsonMatch[1] || generatedText);
      
      // Flatten any nested objects to strings
      const flattenValue = (value: any): string => {
        if (typeof value === 'string') return value;
        if (typeof value === 'object' && value !== null) {
          // Convert object to readable string format
          return Object.entries(value)
            .map(([key, val]) => `${key}: ${val}`)
            .join('\n');
        }
        return String(value);
      };
      
      pitchData = {
        startupName: flattenValue(parsed.startupName),
        tagline: flattenValue(parsed.tagline),
        elevatorPitch: flattenValue(parsed.elevatorPitch),
        problemSolution: flattenValue(parsed.problemSolution),
        targetAudience: flattenValue(parsed.targetAudience),
        landingCopy: flattenValue(parsed.landingCopy)
      };
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      // Return a structured error response
      pitchData = {
        startupName: 'Parse Error',
        tagline: 'Unable to parse AI response',
        elevatorPitch: generatedText.substring(0, 200),
        problemSolution: 'Please try again',
        targetAudience: 'N/A',
        landingCopy: generatedText.substring(0, 200)
      };
    }

    return new Response(
      JSON.stringify(pitchData),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in generate-pitch function:', error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});