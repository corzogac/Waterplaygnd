import { Linkedin, Mail, GraduationCap, Award, BookOpen, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <div className="flex flex-col gap-8 pb-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-4xl font-display font-bold text-white">About This Project</h1>
        <p className="text-lg text-muted-foreground">
          AI-powered demonstration platform for water sustainability applications
        </p>
      </div>

      {/* Creator Section */}
      <Card className="bg-slate-950 border-slate-800 p-8">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white text-3xl font-bold">
            GC
          </div>
          <div className="flex-1 space-y-4">
            <div>
              <h2 className="text-2xl font-display font-bold text-white mb-1">Gerald Corzo</h2>
              <p className="text-cyan-400 font-semibold">Hydroinformatics & Machine Learning Expert</p>
            </div>
            
            <p className="text-slate-300 leading-relaxed">
              Developer and designer of the AI.WATER Pattern Recognition Platform. 
              Specializing in applying machine learning and artificial intelligence to solve 
              complex water sustainability challenges through innovative hydroinformatics solutions.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.linkedin.com/in/gcorzo?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-cyan-600 hover:bg-cyan-500 text-white flex items-center gap-2">
                  <Linkedin className="w-4 h-4" />
                  Connect on LinkedIn
                </Button>
              </a>
            </div>
          </div>
        </div>
      </Card>

      {/* Project Overview */}
      <div className="space-y-4">
        <h2 className="text-2xl font-display font-bold text-white">Project Overview</h2>
        <Card className="bg-slate-950 border-slate-800 p-6">
          <p className="text-slate-300 leading-relaxed mb-4">
            This interactive demonstration platform showcases the transition from traditional machine learning 
            to modern multimodal foundation models. Developed at <strong>IHE Delft Institute for Water Education</strong>, 
            it provides hands-on experience with CLIP and Large Vision-Language Models (LVLMs) applied to 
            real-world water sustainability challenges.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
                <Zap className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">Real-Time Analysis</h3>
                <p className="text-sm text-slate-400">
                  Powered by Google Gemini 2.5 Flash for instant image analysis
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">Educational Focus</h3>
                <p className="text-sm text-slate-400">
                  Structured workshops with code examples and activities
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">IHE Delft</h3>
                <p className="text-sm text-slate-400">
                  Institute for Water Education partnership
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
                <Award className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">4 Active Modules</h3>
                <p className="text-sm text-slate-400">
                  Coastal, Flood, Crop, and Membrane analysis demos
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Technology Stack */}
      <div className="space-y-4">
        <h2 className="text-2xl font-display font-bold text-white">Technology Stack</h2>
        <Card className="bg-slate-950 border-slate-800 p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 rounded-lg bg-slate-900/50 border border-slate-800">
              <p className="font-mono text-xs text-cyan-400 mb-1">Frontend</p>
              <p className="text-sm font-semibold text-white">React 19</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-slate-900/50 border border-slate-800">
              <p className="font-mono text-xs text-cyan-400 mb-1">Styling</p>
              <p className="text-sm font-semibold text-white">Tailwind 4</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-slate-900/50 border border-slate-800">
              <p className="font-mono text-xs text-cyan-400 mb-1">AI Model</p>
              <p className="text-sm font-semibold text-white">Gemini 2.5</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-slate-900/50 border border-slate-800">
              <p className="font-mono text-xs text-cyan-400 mb-1">Backend</p>
              <p className="text-sm font-semibold text-white">tRPC</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Platform Details */}
      <div className="space-y-4">
        <h2 className="text-2xl font-display font-bold text-white">Platform Details</h2>
        <Card className="bg-slate-950 border-slate-800 p-6">
          <div className="space-y-3 text-slate-300">
            <p><strong className="text-white">Purpose:</strong> Demonstration platform for multimodal AI in water applications</p>
            <p><strong className="text-white">Institution:</strong> IHE Delft Institute for Water Education</p>
            <p><strong className="text-white">Location:</strong> Delft, Netherlands (52.0116° N, 4.3571° E)</p>
            <p><strong className="text-white">Focus:</strong> Transition from ML patterns to AI patterns in water sustainability</p>
          </div>
        </Card>
      </div>

      {/* Disclaimer & Terms */}
      <div className="space-y-4">
        <h2 className="text-2xl font-display font-bold text-white">Disclaimer & Terms of Use</h2>
        <Card className="bg-amber-950/20 border-amber-800/50 p-6">
          <div className="space-y-4 text-slate-300 leading-relaxed">
            <div>
              <h3 className="font-semibold text-amber-400 mb-2">Educational & Research Purpose</h3>
              <p className="text-sm">
                This platform is designed for <strong>educational and academic research purposes</strong>. 
                It demonstrates AI model capabilities in water sustainability applications. 
                The system should <strong>not be used for operational decision-making</strong> or real-world water management applications.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-amber-400 mb-2">Accuracy & Limitations</h3>
              <p className="text-sm">
                AI-generated analysis results are <strong>not guaranteed to be accurate</strong> and should be treated as 
                experimental outputs for learning purposes only. The models may produce errors, biases, or incomplete assessments. 
                Users should critically evaluate all outputs and understand the limitations of current AI vision models.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-amber-400 mb-2">Image Attribution & Copyright</h3>
              <p className="text-sm mb-2">
                Sample images used in this platform are sourced from <strong>Unsplash</strong> under the 
                <a href="https://unsplash.com/license" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 underline">
                  Unsplash License
                </a>, which allows free use for educational purposes. 
                We acknowledge and thank the photographers who contributed these images:
              </p>
              <ul className="text-xs space-y-1 ml-4 list-disc text-slate-400">
                <li>
                  <strong>Coastal & Ocean Images:</strong> Photos by various Unsplash contributors. 
                  View original sources at <a href="https://unsplash.com/s/photos/coastal-erosion" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 underline">Unsplash Coastal Collection</a>
                </li>
                <li>
                  <strong>Flood & Water Images:</strong> Photos by Unsplash contributors. 
                  View at <a href="https://unsplash.com/s/photos/flood" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 underline">Unsplash Flood Collection</a>
                </li>
                <li>
                  <strong>Agricultural & Crop Images:</strong> Photos by Unsplash contributors. 
                  View at <a href="https://unsplash.com/s/photos/agriculture" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 underline">Unsplash Agriculture Collection</a>
                </li>
                <li>
                  <strong>Membrane & Infrastructure Images:</strong> Photos by Unsplash contributors. 
                  View at <a href="https://unsplash.com/s/photos/water-treatment" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 underline">Unsplash Water Treatment Collection</a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-amber-400 mb-2">Data Privacy</h3>
              <p className="text-sm">
                Image URLs and prompts submitted through this platform are processed by Google Gemini API. 
                Please do not upload sensitive, confidential, or personally identifiable information. 
                This is a workshop prototype and does not guarantee data retention or security policies.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-amber-400 mb-2">No Warranty</h3>
              <p className="text-sm">
                This platform is provided "as-is" without any warranties, express or implied. 
                The developer and IHE Delft are not liable for any damages or losses resulting from the use of this system.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
