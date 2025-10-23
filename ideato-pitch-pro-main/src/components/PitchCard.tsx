import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2, Calendar } from "lucide-react";
import type { Database } from "@/integrations/supabase/types";

type Pitch = Database['public']['Tables']['pitches']['Row'];

interface PitchCardProps {
  pitch: Pitch;
  onDelete: (id: string) => void;
}

const PitchCard = ({ pitch, onDelete }: PitchCardProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <Card className="hover:shadow-card transition-all border-border">
      <CardHeader>
        <div className="flex justify-between items-start mb-2">
          <Badge variant="secondary" className="mb-2">
            {pitch.industry || 'General'}
          </Badge>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(pitch.id)}
            className="text-destructive hover:text-destructive h-8 w-8 p-0"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
        <CardTitle className="text-2xl">{pitch.startup_name}</CardTitle>
        <CardDescription className="text-base italic">
          "{pitch.tagline}"
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div>
          <h4 className="font-semibold text-sm text-muted-foreground mb-1">
            Elevator Pitch
          </h4>
          <p className="text-foreground">{pitch.elevator_pitch}</p>
        </div>

        <div>
          <h4 className="font-semibold text-sm text-muted-foreground mb-1">
            Problem & Solution
          </h4>
          <p className="text-sm text-foreground">{pitch.problem_solution}</p>
        </div>

        <div>
          <h4 className="font-semibold text-sm text-muted-foreground mb-1">
            Target Audience
          </h4>
          <p className="text-sm text-foreground">{pitch.target_audience}</p>
        </div>
      </CardContent>

      <CardFooter className="border-t border-border pt-4">
        <div className="flex items-center text-xs text-muted-foreground">
          <Calendar className="h-3 w-3 mr-1" />
          {formatDate(pitch.created_at)}
        </div>
      </CardFooter>
    </Card>
  );
};

export default PitchCard;