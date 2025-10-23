import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";

interface GeneratedPitchProps {
  pitch: {
    startupName: string;
    tagline: string;
    elevatorPitch: string;
    problemSolution: string;
    targetAudience: string;
    landingCopy: string;
  };
}

const GeneratedPitch = ({ pitch }: GeneratedPitchProps) => {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <Badge className="mb-4">
          <Sparkles className="h-3 w-3 mr-1" />
          AI Generated
        </Badge>
        <h2 className="text-4xl font-bold mb-2">{pitch.startupName}</h2>
        <p className="text-xl text-muted-foreground italic">"{pitch.tagline}"</p>
      </div>

      <Card className="border-primary/20 shadow-glow">
        <CardHeader>
          <CardTitle className="text-lg">Elevator Pitch</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-foreground leading-relaxed">{pitch.elevatorPitch}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Problem & Solution</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-foreground leading-relaxed">{pitch.problemSolution}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Target Audience</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-foreground leading-relaxed">{pitch.targetAudience}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Landing Page Copy</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-foreground leading-relaxed">{pitch.landingCopy}</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default GeneratedPitch;