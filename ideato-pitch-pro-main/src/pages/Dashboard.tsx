import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, Plus, LogOut } from "lucide-react";
import { Link } from "react-router-dom";
import PitchCard from "@/components/PitchCard";
import type { Database } from "@/integrations/supabase/types";

type Pitch = Database['public']['Tables']['pitches']['Row'];

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [pitches, setPitches] = useState<Pitch[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    checkUser();
    fetchPitches();
  }, []);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/auth");
      return;
    }
    setUser(session.user);
  };

  const fetchPitches = async () => {
    try {
      const { data, error } = await supabase
        .from('pitches')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPitches(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load pitches",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const handleDelete = async (id: string) => {
    try {
      const { error } = await supabase
        .from('pitches')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setPitches(pitches.filter(p => p.id !== id));
      toast({
        title: "Deleted",
        description: "Pitch successfully deleted",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to delete pitch",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-800">
      <nav className="border-b border-gray-800 bg-gray-900/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/dashboard" className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-cyan-400" />
            <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              PitchCraft
            </h1>
          </Link>
          
          <div className="flex items-center gap-4">
            <Link to="/create">
              <Button className="rounded-full bg-cyan-500 hover:bg-cyan-600 text-white">
                <Plus className="h-4 w-4 mr-2" />
                New Pitch
              </Button>
            </Link>
            <Button variant="ghost" onClick={handleLogout} className="rounded-full text-gray-300 hover:text-white hover:bg-gray-800">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl font-bold mb-2 text-gray-100">Your Pitches</h2>
            <p className="text-gray-400">
              Apne saved startup pitches yahan dekhein aur manage karein
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-400">Loading pitches...</p>
            </div>
          ) : pitches.length === 0 ? (
            <div className="text-center py-12 bg-gray-900 border border-gray-800 rounded-2xl">
              <Sparkles className="h-16 w-16 text-cyan-400 mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold mb-2 text-gray-100">No pitches yet</h3>
              <p className="text-gray-400 mb-6">
                Apna pehla startup pitch generate karein
              </p>
              <Link to="/create">
                <Button className="rounded-full bg-cyan-500 hover:bg-cyan-600 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Pitch
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {pitches.map((pitch) => (
                <PitchCard
                  key={pitch.id}
                  pitch={pitch}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;