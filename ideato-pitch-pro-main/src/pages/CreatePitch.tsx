import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, ArrowLeft, Wand2 } from "lucide-react";
import { Link } from "react-router-dom";
import GeneratedPitch from "@/components/GeneratedPitch";

const CreatePitch = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [startupIdea, setStartupIdea] = useState("");
  const [industry, setIndustry] = useState("");
  const [generatedPitch, setGeneratedPitch] = useState<any>(null);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/auth");
      return;
    }
    setUser(session.user);
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('generate-pitch', {
        body: { startupIdea, industry }
      });

      if (error) throw error;

      setGeneratedPitch(data);
      toast({
        title: "Success!",
        description: "Your pitch has been generated",
      });
    } catch (error: any) {
      console.error('Error generating pitch:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to generate pitch",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!generatedPitch || !user) return;

    try {
      const { error } = await supabase.from('pitches').insert({
        user_id: user.id,
        startup_idea: startupIdea,
        industry: industry || null,
        startup_name: generatedPitch.startupName,
        tagline: generatedPitch.tagline,
        elevator_pitch: generatedPitch.elevatorPitch,
        problem_solution: generatedPitch.problemSolution,
        target_audience: generatedPitch.targetAudience,
        landing_copy: generatedPitch.landingCopy,
      });

      if (error) throw error;

      toast({
        title: "Saved!",
        description: "Pitch saved to your dashboard",
      });

      navigate("/dashboard");
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to save pitch",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-800">
      <nav className="border-b border-gray-800 bg-gray-900/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <Link to="/dashboard" className="inline-flex items-center gap-2 text-gray-400 hover:text-gray-300 transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Sparkles className="h-12 w-12 text-cyan-400 mx-auto mb-4" />
            <h1 className="text-4xl font-bold mb-2 text-gray-100">Generate Your Pitch</h1>
            <p className="text-gray-400">
              Apna startup idea share karein, AI se professional pitch generate karein
            </p>
          </div>

          {!generatedPitch ? (
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-lg">
              <form onSubmit={handleGenerate} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="idea" className="text-gray-300">
                    Startup Idea <span className="text-red-400">*</span>
                  </Label>
                  <Textarea
                    id="idea"
                    placeholder="Apna startup idea detail mein likhein... Example: A mobile app that connects local farmers directly with consumers"
                    value={startupIdea}
                    onChange={(e) => setStartupIdea(e.target.value)}
                    required
                    rows={5}
                    className="resize-none bg-gray-800 border-gray-700 text-gray-100 placeholder-gray-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="industry" className="text-gray-300">Industry (Optional)</Label>
                  <Input
                    id="industry"
                    placeholder="Example: Agriculture, EdTech, FinTech"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="bg-gray-800 border-gray-700 text-gray-100 placeholder-gray-500"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full rounded-full text-lg bg-cyan-500 hover:bg-cyan-600 text-white"
                  disabled={loading}
                  size="lg"
                >
                  {loading ? (
                    "Generating..."
                  ) : (
                    <>
                      <Wand2 className="mr-2 h-5 w-5" />
                      Generate Pitch with AI
                    </>
                  )}
                </Button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              <GeneratedPitch pitch={generatedPitch} />
              
              <div className="flex gap-4 justify-center">
                <Button
                  onClick={handleSave}
                  className="rounded-full px-8 bg-cyan-500 hover:bg-cyan-600 text-white"
                  size="lg"
                >
                  Save to Dashboard
                </Button>
                <Button
                  onClick={() => setGeneratedPitch(null)}
                  variant="outline"
                  className="rounded-full px-8 border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white"
                  size="lg"
                >
                  Generate Another
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreatePitch;