import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Sparkles, Rocket, Users, TrendingUp } from "lucide-react";

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-800">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <nav className="flex justify-between items-center mb-20">
          <div className="flex items-center gap-2">
            <Sparkles className="h-8 w-8 text-cyan-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              PitchCraft
            </h1>
          </div>
          <Link to="/auth">
            <Button variant="outline" className="rounded-full border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white">
              Sign In
            </Button>
          </Link>
        </nav>

        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-block">
            <span className="px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-full text-sm font-medium">
              AI-Powered Startup Assistant
            </span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold leading-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Turn Your Idea
            </span>
            <br />
            <span className="text-gray-100">Into a Perfect Pitch</span>
          </h2>
          
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Har idea ko professional pitch mein convert karein. AI ke zariye instantly startup name, tagline, aur complete pitch generate karein.
          </p>

          <div className="flex gap-4 justify-center pt-4">
            <Link to="/auth">
              <Button size="lg" className="rounded-full text-lg px-8 bg-cyan-500 hover:bg-cyan-600 text-white shadow-lg shadow-cyan-500/25">
                Get Started Free
                <Rocket className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="rounded-full text-lg px-8 border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white">
              Learn More
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-32 max-w-5xl mx-auto">
          <div className="p-6 rounded-2xl bg-gray-900 border border-gray-800 hover:border-cyan-500/30 transition-all">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mb-4">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-100">AI-Powered Generation</h3>
            <p className="text-gray-400">
              Gemini AI se powered, instantly professional startup pitches generate karein
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-gray-900 border border-gray-800 hover:border-cyan-500/30 transition-all">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mb-4">
              <Users className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-100">Target Audience Analysis</h3>
            <p className="text-gray-400">
              Apne ideal customers ko samajhein detailed persona ke saath
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-gray-900 border border-gray-800 hover:border-cyan-500/30 transition-all">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mb-4">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-100">Investor-Ready</h3>
            <p className="text-gray-400">
              Professional pitches jo investors ko impress karein
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-32">
        <div className="container mx-auto px-4 py-8 text-center text-gray-500">
          <p>© 2024 PitchCraft. Built with Lovable.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;