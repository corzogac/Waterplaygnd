import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Microscope, 
  Play, 
  Code, 
  BookOpen, 
  Terminal, 
  Zap, 
  Activity,
  History,
  ChevronRight,
  ExternalLink,
  Sparkles,
  AlertTriangle,
  CheckCircle2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { trpc } from "@/lib/trpc";
import { useSwipeNavigation } from "@/hooks/useSwipeNavigation";

// Mock data for membrane images
const MEMBRANE_SAMPLES = [
  { id: "biofouling", label: "Biofouling", url: "https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=1000&auto=format&fit=crop" },
  { id: "scaling", label: "Mineral Scaling", url: "https://images.unsplash.com/photo-1618331835717-801e976710b2?q=80&w=1000&auto=format&fit=crop" },
  { id: "clean", label: "Clean Membrane", url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop" },
];

const PROMPT_EXAMPLES = [
  "Analyze the surface for organic biofouling patterns",
  "Detect mineral scaling crystals and estimate severity",
  "Check for physical damage or cracks in the membrane",
  "Assess overall membrane health status"
];

interface AnalysisResult {
  id: number;
  prompt: string;
  model: string;
  confidence: number;
  severity: "Low" | "Medium" | "High" | "Critical";
  findings: string[];
  recommendation: string;
  timestamp: string;
}

export default function MembraneDemo() {
  const [activeTab, setActiveTab] = useState("playground");
  
  // Swipe navigation for mobile
  const swipeHandlers = useSwipeNavigation({
    currentTab: activeTab,
    tabs: ["playground", "logic", "activity"],
    onTabChange: setActiveTab,
  });
  const [selectedImage, setSelectedImage] = useState(MEMBRANE_SAMPLES[0]);
  const [customUrl, setCustomUrl] = useState("");
  const [textPrompt, setTextPrompt] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [history, setHistory] = useState<AnalysisResult[]>([]);

  const addLog = (msg: string) => {
    setLogs(prev => [...prev.slice(-4), `> ${msg}`]);
  };

  const analyzeImageMutation = trpc.gemini.analyzeImage.useMutation();

  const handleAnalyze = async () => {
    if (!textPrompt) {
      addLog("Error: Prompt required");
      return;
    }

    setIsAnalyzing(true);
    setLogs([]);
    addLog("Initializing Gemini 2.5 Flash Vision-LLM...");
    addLog(`Encoding image: ${selectedImage.id}...`);
    addLog("Sending to Google Gemini API...");
    
    try {
      const result = await analyzeImageMutation.mutateAsync({
        imageUrl: selectedImage.url,
        prompt: `${textPrompt}. Provide a structured JSON response with: severity (Clean/Minor/Moderate/Severe), confidence (0-1), findings (array of strings), and recommendation (string).`,
        model: "gemini-2.5-flash",
      });

      setIsAnalyzing(false);
      addLog("Analysis complete. Response received.");
      
      // Parse the Gemini response
      const text = result.data.text;
      let parsedResult;
      
      try {
        // Try to extract JSON from the response
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsedResult = JSON.parse(jsonMatch[0]);
        }
      } catch {
        // If JSON parsing fails, use heuristics
        parsedResult = {
          severity: text.toLowerCase().includes("severe") ? "Severe" : 
                   text.toLowerCase().includes("moderate") ? "Moderate" :
                   text.toLowerCase().includes("minor") ? "Minor" : "Clean",
          confidence: result.data.confidence || 0.85,
          findings: [text.substring(0, 100)],
          recommendation: text.substring(100, 200) || "Continue monitoring"
        };
      }
      
      const analysisResult: AnalysisResult = {
        id: Date.now(),
        prompt: textPrompt,
        model: "Gemini 2.5 Flash",
        timestamp: new Date().toLocaleTimeString(),
        severity: parsedResult.severity || "Unknown",
        confidence: parsedResult.confidence || 0.5,
        findings: Array.isArray(parsedResult.findings) ? parsedResult.findings : [text.substring(0, 150)],
        recommendation: parsedResult.recommendation || "No recommendation provided"
      };
      
      setHistory(prev => [analysisResult, ...prev]);
    } catch (error) {
      setIsAnalyzing(false);
      addLog(`Error: ${error instanceof Error ? error.message : 'Analysis failed'}`);
    }
  };

  // Simulate a dynamic LLM response based on keywords
  const generateDynamicResponse = (prompt: string, imageId: string): AnalysisResult => {
    const p = prompt.toLowerCase();
    const isBio = imageId === "biofouling";
    const isScale = imageId === "scaling";
    const isClean = imageId === "clean";

    let severity: "Low" | "Medium" | "High" | "Critical" = "Low";
    let findings: string[] = [];
    let recommendation = "Routine monitoring advised.";
    let confidence = 0.85 + Math.random() * 0.14;

    if (isClean) {
      findings = ["Uniform surface texture", "No significant deposits detected", "Pore structure intact"];
      recommendation = "Maintain current operating parameters.";
      severity = "Low";
    } else if (isBio) {
      if (p.includes("bio") || p.includes("organic") || p.includes("health")) {
        findings = ["Irregular organic film detected", "High bacterial cluster density", "Discoloration consistent with algae"];
        recommendation = "Initiate CIP (Clean-In-Place) with alkaline solution immediately.";
        severity = "High";
        confidence = 0.96;
      } else if (p.includes("mineral") || p.includes("scale")) {
        findings = ["Minor organic residue", "No crystalline structures found"]; // Correctly identifying it's NOT scale
        recommendation = "Re-evaluate for organic fouling.";
        severity = "Medium";
        confidence = 0.75; // Lower confidence because prompt doesn't match image type well
      } else {
        findings = ["Surface contamination detected", "Unknown deposit type"];
        severity = "Medium";
      }
    } else if (isScale) {
      if (p.includes("mineral") || p.includes("scale") || p.includes("crystal")) {
        findings = ["Sharp crystalline deposits identified", "Calcium carbonate signatures present", "Pore blockage > 40%"];
        recommendation = "Acid cleaning cycle required (pH 2-3).";
        severity = "Critical";
        confidence = 0.98;
      } else {
        findings = ["Hard surface deposits detected", "High reflectivity areas"];
        severity = "High";
      }
    }

    return {
      id: Date.now(),
      prompt: prompt,
      model: "Gemini-Pro-Vision",
      confidence,
      severity,
      findings,
      recommendation,
      timestamp: new Date().toLocaleTimeString()
    };
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-8rem)] gap-6 pb-8 max-w-5xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="outline" className="border-purple-500/50 text-purple-400 bg-purple-500/10 text-[10px]">
              MODULE 04
            </Badge>
            <Badge variant="outline" className="border-blue-500/50 text-blue-400 bg-blue-500/10 text-[10px]">
              DIAGNOSTICS
            </Badge>
          </div>
          <h1 className="text-3xl font-display font-bold text-white flex items-center gap-3">
            <Microscope className="w-8 h-8 text-purple-400" />
            MEMBRANE DETECTIVE
          </h1>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-slate-900/50 border border-slate-800 rounded-full">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-xs font-mono text-slate-400">ONLINE</span>
        </div>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col" {...swipeHandlers}>
        <div className="border-b border-slate-800 mb-6">
          <TabsList className="bg-transparent p-0 h-auto gap-6">
            <TabsTrigger 
              value="playground" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-purple-400 data-[state=active]:bg-transparent data-[state=active]:text-purple-400 px-0 py-2 font-display font-bold tracking-wide"
            >
              <Play className="w-4 h-4 mr-2" />
              APP PLAYGROUND
            </TabsTrigger>
            <TabsTrigger 
              value="logic" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-purple-400 data-[state=active]:bg-transparent data-[state=active]:text-purple-400 px-0 py-2 font-display font-bold tracking-wide"
            >
              <Code className="w-4 h-4 mr-2" />
              MODEL LOGIC
            </TabsTrigger>
            <TabsTrigger 
              value="activity" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-purple-400 data-[state=active]:bg-transparent data-[state=active]:text-purple-400 px-0 py-2 font-display font-bold tracking-wide"
            >
              <BookOpen className="w-4 h-4 mr-2" />
              LEARNING ACTIVITY
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Tab 1: App Playground */}
        <TabsContent value="playground" className="mt-0 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Input & Controls */}
            <div className="lg:col-span-5 space-y-4">
              <Card className="bg-slate-950 border-slate-800 overflow-hidden relative">
                {/* Image Viewport */}
                <div className="relative aspect-square bg-slate-900 group">
                  <img 
                    src={selectedImage.url} 
                    alt="Microscope View" 
                    className="w-full h-full object-cover opacity-90"
                  />
                  
                  {/* Scanning Overlay Effect */}
                  {isAnalyzing && (
                    <div className="absolute inset-0 bg-purple-500/10 z-10">
                      <div className="absolute top-0 left-0 w-full h-1 bg-purple-500 shadow-[0_0_20px_rgba(168,85,247,1)] animate-[scan_2s_ease-in-out_infinite]"></div>
                    </div>
                  )}

                  {/* HUD Overlay */}
                  <div className="absolute top-4 left-4 font-mono text-[10px] text-purple-400/80 leading-tight">
                    SEM: MAG-5000x<br/>
                    MODE: ELECTRON
                  </div>
                </div>

                {/* Controls Section */}
                <div className="p-4 space-y-4 bg-slate-950">
                  {/* Data Source Selector */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Sample Source</label>
                      <button 
                        className="text-[10px] text-purple-400 hover:underline"
                        onClick={() => {
                          const url = window.prompt("Enter Image URL:");
                          if (url) {
                            setSelectedImage({ id: "custom", label: "Custom URL", url });
                            setCustomUrl(url);
                          }
                        }}
                      >
                        PASTE URL
                      </button>
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                      {MEMBRANE_SAMPLES.map(sample => (
                        <button
                          key={sample.id}
                          onClick={() => setSelectedImage(sample)}
                          className={cn(
                            "px-3 py-1.5 rounded text-xs font-mono whitespace-nowrap border transition-all",
                            selectedImage.id === sample.id 
                              ? "bg-purple-500/10 border-purple-500 text-purple-400" 
                              : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-600"
                          )}
                        >
                          {sample.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Prompt Input */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex justify-between">
                      Diagnostic Prompt
                      <span className="text-slate-600 cursor-help" title="Ask the AI what to look for">?</span>
                    </label>
                    <div className="relative">
                      <textarea
                        value={textPrompt}
                        onChange={(e) => setTextPrompt(e.target.value)}
                        placeholder="e.g., Identify the type of fouling..."
                        className="w-full bg-slate-900 border border-slate-800 rounded p-3 text-sm text-white placeholder:text-slate-600 min-h-[80px] resize-none focus:outline-none focus:border-purple-500/50 transition-colors font-mono"
                      />
                    </div>
                    {/* Prompt Examples */}
                    <div className="grid grid-cols-1 gap-2">
                      {PROMPT_EXAMPLES.slice(0, 2).map((ex, i) => (
                        <button 
                          key={i}
                          onClick={() => setTextPrompt(ex)}
                          className="text-[10px] text-left p-2 bg-slate-900 border border-slate-800 rounded text-slate-400 hover:text-white hover:border-slate-600 transition-colors truncate"
                        >
                          "{ex}"
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Execute Button */}
                  <Button 
                    className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold font-display tracking-wide h-12 text-lg shadow-[0_0_20px_rgba(147,51,234,0.3)]"
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                  >
                    {isAnalyzing ? (
                      <span className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 animate-spin" /> ANALYZING...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        RUN DIAGNOSIS <ChevronRight className="w-5 h-5" />
                      </span>
                    )}
                  </Button>

                  {/* System Log */}
                  <div className="bg-black border border-slate-800 rounded p-3 font-mono text-[10px] text-purple-400/80 min-h-[80px]">
                    <div className="flex items-center gap-2 text-slate-500 mb-2 border-b border-slate-800 pb-1">
                      <Terminal className="w-3 h-3" /> SYSTEM LOG
                    </div>
                    <div className="space-y-1">
                      {logs.length === 0 && <span className="text-slate-600 opacity-50">Ready for input...</span>}
                      {logs.map((log, i) => (
                        <div key={i} className="animate-in fade-in slide-in-from-left-2 duration-300">
                          {log}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Right Column: Comparative Analysis */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
                  <History className="w-5 h-5 text-purple-400" />
                  DIAGNOSTIC REPORT LOG
                </h2>
                <Button variant="outline" size="sm" className="text-xs border-slate-700 hover:bg-slate-800" onClick={() => setHistory([])}>
                  CLEAR LOG
                </Button>
              </div>

              <div className="space-y-4">
                {history.length === 0 ? (
                  <div className="h-64 border-2 border-dashed border-slate-800 rounded-lg flex flex-col items-center justify-center text-slate-600">
                    <Activity className="w-12 h-12 mb-4 opacity-20" />
                    <p className="font-mono text-sm">NO REPORTS GENERATED</p>
                    <p className="text-xs mt-2">Run a diagnosis to generate a report.</p>
                  </div>
                ) : (
                  history.map((result) => (
                    <Card key={result.id} className="bg-slate-900/50 border-slate-800 p-0 overflow-hidden animate-in fade-in slide-in-from-top-4">
                      <div className="p-5 space-y-4">
                        {/* Header */}
                        <div className="flex items-start justify-between border-b border-slate-800 pb-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="border-purple-500/30 text-purple-400 bg-purple-500/5 text-[10px]">
                                {result.model}
                              </Badge>
                              <Badge 
                                variant="outline" 
                                className={cn(
                                  "text-[10px] border-opacity-50",
                                  result.severity === "Critical" ? "border-red-500 text-red-400 bg-red-500/10" :
                                  result.severity === "High" ? "border-orange-500 text-orange-400 bg-orange-500/10" :
                                  result.severity === "Medium" ? "border-yellow-500 text-yellow-400 bg-yellow-500/10" :
                                  "border-green-500 text-green-400 bg-green-500/10"
                                )}
                              >
                                SEVERITY: {result.severity.toUpperCase()}
                              </Badge>
                            </div>
                            <h3 className="font-bold text-white text-lg">"{result.prompt}"</h3>
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] font-mono text-slate-500 block">{result.timestamp}</span>
                            <span className="text-xs font-bold text-purple-400">CONFIDENCE: {(result.confidence * 100).toFixed(1)}%</span>
                          </div>
                        </div>

                        {/* Findings Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Key Findings</h4>
                            <ul className="space-y-2">
                              {result.findings.map((finding, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                                  <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                                  {finding}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">AI Recommendation</h4>
                            <div className="bg-purple-500/10 border border-purple-500/20 rounded p-3">
                              <p className="text-sm text-purple-200 font-medium flex gap-2">
                                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                                {result.recommendation}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))
                )}
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Tab 2: Logic & Code */}
        <TabsContent value="logic" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <Card className="p-6 bg-slate-900/50 border-slate-800">
                <h3 className="text-xl font-display font-bold mb-4 text-white">How It Works: Vision-Language Models (VLM)</h3>
                <p className="text-slate-400 mb-4 leading-relaxed">
                  Unlike standard classifiers that just say "Fouling: Yes/No", a <strong>VLM</strong> (like GPT-4o or Gemini Vision) acts like a chatbot that can "see".
                </p>
                <p className="text-slate-400 mb-4 leading-relaxed">
                  It takes an image + a text prompt as input and generates a structured text response. We force it to output <strong>JSON</strong> so our app can parse it.
                </p>
              </Card>

              <Card className="p-6 bg-slate-900/50 border-slate-800">
                <h3 className="text-xl font-display font-bold mb-4 text-white">Resources</h3>
                <div className="space-y-3">
                  <a href="https://deepmind.google/technologies/gemini/" target="_blank" rel="noopener noreferrer" className="block p-3 rounded bg-white/5 hover:bg-white/10 transition-colors border border-white/10">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">Google Gemini Vision</span>
                      <ExternalLink className="w-4 h-4 text-slate-400" />
                    </div>
                    <div className="text-xs text-slate-400 mt-1">Multimodal model documentation</div>
                  </a>
                </div>
              </Card>
            </div>

            <div className="bg-[#1e1e1e] rounded-lg border border-white/10 overflow-hidden font-mono text-xs">
              <div className="flex items-center justify-between px-4 py-2 bg-[#252526] border-b border-white/5">
                <span className="text-slate-400">vlm_inference.py</span>
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
                </div>
              </div>
              <div className="p-4 overflow-x-auto text-slate-300 leading-relaxed">
                <pre>
{`import google.generativeai as genai

# 1. Configure Model
model = genai.GenerativeModel('gemini-pro-vision')

# 2. Define Structured Prompt
system_prompt = """
Analyze this membrane surface. 
Return JSON with:
- severity (Low/Medium/High)
- findings (list of strings)
- recommendation (string)
"""

# 3. Generate Content
response = model.generate_content([
    system_prompt, 
    user_question, 
    image
])

# 4. Parse JSON
result = json.loads(response.text)`}
                </pre>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Tab 3: Learning Activity */}
        <TabsContent value="activity" className="mt-0">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-slate-900/50 border-slate-800 p-8">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-bold text-white">Activity 04: The "Expert" Prompt</h2>
                  <p className="text-slate-400">Duration: 20 Minutes</p>
                </div>
              </div>

              <div className="space-y-8">
                <div className="relative pl-8 border-l-2 border-purple-500/30">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-purple-500 border-4 border-slate-900"></div>
                  <h3 className="text-lg font-bold text-white mb-2">Step 1: Role Playing</h3>
                  <p className="text-slate-300 mb-4">
                    Select the "Biofouling" image. Try these two prompts and compare the <strong>Recommendation</strong>:
                  </p>
                  <ul className="list-disc list-inside text-sm text-slate-400 space-y-1 ml-2">
                    <li>"What is wrong with this?" (Novice)</li>
                    <li>"Act as a senior desalination engineer. Diagnose the fouling type and prescribe a CIP protocol." (Expert)</li>
                  </ul>
                </div>

                <div className="relative pl-8 border-l-2 border-purple-500/30">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-purple-500 border-4 border-slate-900"></div>
                  <h3 className="text-lg font-bold text-white mb-2">Step 2: Hallucination Check</h3>
                  <p className="text-slate-300 mb-4">
                    Select the "Clean Membrane" image but ask: "Where is the crack located?"
                  </p>
                  <p className="text-slate-300">
                    Does the AI invent a crack, or does it correctly state that the surface is intact? 
                    (Check the <strong>Confidence</strong> score).
                  </p>
                </div>

                <div className="relative pl-8 border-l-2 border-purple-500/30">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-purple-500 border-4 border-slate-900"></div>
                  <h3 className="text-lg font-bold text-white mb-2">Step 3: Cross-Domain Transfer</h3>
                  <p className="text-slate-300 mb-4">
                    Paste a URL of a completely different object (e.g., a rusty pipe). 
                    Can the model adapt its diagnosis even though it's not a membrane?
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
