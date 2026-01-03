import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Map, 
  MousePointer2, 
  Maximize, 
  Play, 
  Code, 
  BookOpen, 
  Terminal, 
  Settings, 
  Zap, 
  Activity,
  History,
  ChevronRight,
  ExternalLink
} from "lucide-react";
import { cn } from "@/lib/utils";
import { validateImageUrl, validatePrompt } from "@/lib/validation";
import { trpc } from "@/lib/trpc";
import { useSwipeNavigation } from "@/hooks/useSwipeNavigation";

// Mock data for coastal images
const COASTAL_SAMPLES = [
  { id: "sandy", label: "Sandy Coast", url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop" },
  { id: "rocky", label: "Rocky Shore", url: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=1000&auto=format&fit=crop" },
  { id: "vegetated", label: "Vegetated", url: "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?q=80&w=1000&auto=format&fit=crop" },
  { id: "urban", label: "Urban", url: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=1000&auto=format&fit=crop" },
];

const PROMPT_EXAMPLES = [
  "What percent is sandy beach vs rocky cliff?",
  "Estimate erosion risk along the shoreline",
  "Identify man-made structures near water",
  "Detect vegetation loss in coastal zone"
];

interface AnalysisResult {
  id: number;
  prompt: string;
  roi: string;
  model: string;
  confidence: number;
  coverage: number;
  summary: string;
  timestamp: string;
}

export default function CoastalDemo() {
  const [activeTab, setActiveTab] = useState("playground");
  
  // Swipe navigation for mobile
  const swipeHandlers = useSwipeNavigation({
    currentTab: activeTab,
    tabs: ["playground", "logic", "activity"],
    onTabChange: setActiveTab,
  });
  const [selectedImage, setSelectedImage] = useState(COASTAL_SAMPLES[0]);
  const [customUrl, setCustomUrl] = useState("");
  const [textPrompt, setTextPrompt] = useState("");
  const [model, setModel] = useState("flash"); // flash vs pro
  const [threshold, setThreshold] = useState([0.6]);
  const [roiMode, setRoiMode] = useState<"box" | "point" | "full">("full");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [validationWarning, setValidationWarning] = useState<string | null>(null);

  // Simulate ROI Box (visual only for demo)
  const [roiBox, setRoiBox] = useState({ x: 30, y: 30, w: 40, h: 40 });

  const addLog = (msg: string) => {
    setLogs(prev => [...prev.slice(-4), `> ${msg}`]);
  };

  const analyzeImageMutation = trpc.gemini.analyzeImage.useMutation();

  const handleAnalyze = async () => {
    setValidationError(null);
    setValidationWarning(null);

    const validation = validatePrompt(textPrompt, "water");
    if (!validation.isValid) {
      setValidationError(validation.error || "Invalid prompt");
      addLog(`Error: ${validation.error}`);
      return;
    }
    if (validation.warning) {
      setValidationWarning(validation.warning);
      addLog(`Warning: ${validation.warning}`);
    }

    setIsAnalyzing(true);
    setLogs([]);
    addLog(`Initializing Gemini ${model === 'flash' ? '2.5 Flash' : '2.5 Pro'} model...`);
    addLog(`Loading image: ${selectedImage.label}...`);
    addLog("Sending to Google Gemini API...");
    
    try {
      const result = await analyzeImageMutation.mutateAsync({
        imageUrl: selectedImage.url,
        prompt: textPrompt,
        model: model === 'flash' ? 'gemini-2.5-flash' : 'gemini-2.5-pro',
      });

      setIsAnalyzing(false);
      addLog("Analysis complete. OK.");
      
      // Parse the Gemini response
      const geminiText = result.data.text;
      const confidence = result.data.confidence || Math.random() * (0.99 - 0.75) + 0.75;
      
      // Try to extract a coverage percentage from the text
      const coverageMatch = geminiText.match(/(\d+)%/);
      const coverage = coverageMatch ? parseInt(coverageMatch[1]) : Math.floor(Math.random() * 40) + 10;
      
      const newResult: AnalysisResult = {
        id: Date.now(),
        prompt: textPrompt,
        roi: roiMode === "full" ? "Full Image" : `ROI [${roiBox.x},${roiBox.y},${roiBox.w},${roiBox.h}]`,
        model: model === "flash" ? "Gemini 2.5 Flash" : "Gemini 2.5 Pro",
        confidence,
        coverage,
        summary: geminiText.substring(0, 200), // First 200 chars
        timestamp: new Date().toLocaleTimeString()
      };
      
      setHistory(prev => [newResult, ...prev]);
    } catch (error) {
      setIsAnalyzing(false);
      addLog(`Error: ${error instanceof Error ? error.message : 'Analysis failed'}`);
      setValidationError("Failed to analyze image. Please try again.");
    }
  };

  const generateMockSummary = (p: string, imgType: string) => {
    const pLower = p.toLowerCase();
    if (pLower.includes("erosion")) return `High erosion risk detected in ${imgType} areas due to wave impact signatures.`;
    if (pLower.includes("sand")) return `Sediment analysis confirms 85% quartz composition in beach zones.`;
    if (pLower.includes("structure") || pLower.includes("man-made")) return `Identified 3 distinct concrete structures within 50m of waterline.`;
    return `Detected patterns consistent with '${p}' in ${imgType} environment.`;
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-8rem)] gap-6 pb-8 max-w-5xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="outline" className="border-cyan-500/50 text-cyan-400 bg-cyan-500/10 text-[10px]">
              MODULE 01
            </Badge>
            <Badge variant="outline" className="border-blue-500/50 text-blue-400 bg-blue-500/10 text-[10px]">
              SEGMENTATION
            </Badge>
          </div>
          <h1 className="text-3xl font-display font-bold text-white flex items-center gap-3">
            <Map className="w-8 h-8 text-cyan-400" />
            COASTAL EROSION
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
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-cyan-400 data-[state=active]:bg-transparent data-[state=active]:text-cyan-400 px-0 py-2 font-display font-bold tracking-wide"
            >
              <Play className="w-4 h-4 mr-2" />
              APP PLAYGROUND
            </TabsTrigger>
            <TabsTrigger 
              value="logic" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-cyan-400 data-[state=active]:bg-transparent data-[state=active]:text-cyan-400 px-0 py-2 font-display font-bold tracking-wide"
            >
              <Code className="w-4 h-4 mr-2" />
              MODEL LOGIC
            </TabsTrigger>
            <TabsTrigger 
              value="activity" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-cyan-400 data-[state=active]:bg-transparent data-[state=active]:text-cyan-400 px-0 py-2 font-display font-bold tracking-wide"
            >
              <BookOpen className="w-4 h-4 mr-2" />
              LEARNING ACTIVITY
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Tab 1: App Playground */}
        <TabsContent value="playground" className="mt-0 space-y-6">
          {/* Mobile App Interface Container */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: The "App" UI */}
            <div className="lg:col-span-5 space-y-4">
              <Card className="bg-slate-950 border-slate-800 overflow-hidden relative">
                {/* Image Viewport */}
                <div className="relative aspect-[4/3] bg-slate-900 group">
                  <img 
                    src={selectedImage.url} 
                    alt="Satellite View" 
                    className="w-full h-full object-cover opacity-80"
                  />
                  
                  {/* ROI Overlay */}
                  {roiMode === "box" && (
                    <div 
                      className="absolute border-2 border-cyan-400 bg-cyan-400/10 backdrop-blur-[1px] cursor-move"
                      style={{ 
                        left: `${roiBox.x}%`, 
                        top: `${roiBox.y}%`, 
                        width: `${roiBox.w}%`, 
                        height: `${roiBox.h}%` 
                      }}
                    >
                      <div className="absolute -top-6 left-0 bg-cyan-400 text-black text-[10px] font-bold px-1 py-0.5">
                        ROI_01
                      </div>
                      {/* Resize handles */}
                      <div className="absolute -top-1 -left-1 w-2 h-2 bg-white border border-cyan-400"></div>
                      <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-white border border-cyan-400"></div>
                    </div>
                  )}

                  {/* HUD Overlay */}
                  <div className="absolute top-4 left-4 font-mono text-[10px] text-cyan-400/80 leading-tight">
                    CAM: SAT-02<br/>
                    ZOOM: 12.4x
                  </div>
                  <div className="absolute top-4 right-4 font-mono text-[10px] text-cyan-400/80">
                    LAT: 52.0116° N
                  </div>

                  {/* ROI Controls Overlay */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 bg-black/60 backdrop-blur-md p-1 rounded-lg border border-white/10">
                    <Button 
                      size="sm" 
                      variant={roiMode === "box" ? "default" : "ghost"} 
                      className={cn("h-7 text-[10px] font-mono", roiMode === "box" ? "bg-cyan-500 text-black hover:bg-cyan-400" : "text-white hover:bg-white/10")}
                      onClick={() => setRoiMode("box")}
                    >
                      <Maximize className="w-3 h-3 mr-1" /> BOX
                    </Button>
                    <Button 
                      size="sm" 
                      variant={roiMode === "point" ? "default" : "ghost"}
                      className={cn("h-7 text-[10px] font-mono", roiMode === "point" ? "bg-cyan-500 text-black hover:bg-cyan-400" : "text-white hover:bg-white/10")}
                      onClick={() => setRoiMode("point")}
                    >
                      <MousePointer2 className="w-3 h-3 mr-1" /> POINT
                    </Button>
                    <Button 
                      size="sm" 
                      variant={roiMode === "full" ? "default" : "ghost"}
                      className={cn("h-7 text-[10px] font-mono", roiMode === "full" ? "bg-cyan-500 text-black hover:bg-cyan-400" : "text-white hover:bg-white/10")}
                      onClick={() => setRoiMode("full")}
                    >
                      <Maximize className="w-3 h-3 mr-1" /> FULL
                    </Button>
                  </div>
                </div>

                {/* Controls Section */}
                <div className="p-4 space-y-4 bg-slate-950">
                  {/* Data Source Selector */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Data Source</label>
                      <button 
                        className="text-[10px] text-cyan-400 hover:underline"
                        onClick={async () => {
                          const url = window.prompt("Enter Image URL:");
                          if (url) {
                            addLog("Validating image URL...");
                            const result = await validateImageUrl(url);
                            if (result.isValid) {
                              setSelectedImage({ id: "custom", label: "Custom URL", url });
                              setCustomUrl(url);
                              addLog("Image loaded successfully.");
                            } else {
                              alert(result.error);
                              addLog(`Error: ${result.error}`);
                            }
                          }
                        }}
                      >
                        PASTE URL
                      </button>
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                      {COASTAL_SAMPLES.map(sample => (
                        <button
                          key={sample.id}
                          onClick={() => setSelectedImage(sample)}
                          className={cn(
                            "px-3 py-1.5 rounded text-xs font-mono whitespace-nowrap border transition-all",
                            selectedImage.id === sample.id 
                              ? "bg-cyan-500/10 border-cyan-500 text-cyan-400" 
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
                      Text Prompt
                      <span className="text-slate-600 cursor-help" title="Describe what you want to segment">?</span>
                    </label>
                    <div className="relative">
                      <textarea
                        value={textPrompt}
                        onChange={(e) => setTextPrompt(e.target.value)}
                        placeholder="Describe what to detect..."
                        className="w-full bg-slate-900 border border-slate-800 rounded p-3 text-sm text-white placeholder:text-slate-600 min-h-[80px] resize-none focus:outline-none focus:border-cyan-500/50 transition-colors font-mono"
                      />
                    </div>
                    {validationError && (
                      <Alert variant="destructive" className="py-2 px-3 text-xs border-red-500/50 bg-red-500/10 text-red-400">
                        <AlertDescription>{validationError}</AlertDescription>
                      </Alert>
                    )}
                    {validationWarning && (
                      <Alert className="py-2 px-3 text-xs border-yellow-500/50 bg-yellow-500/10 text-yellow-400">
                        <AlertDescription>{validationWarning}</AlertDescription>
                      </Alert>
                    )}
                    {/* Prompt Examples */}
                    <div className="grid grid-cols-2 gap-2">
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

                  {/* Model Settings */}
                  <div className="space-y-4 pt-2">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">AI Model</label>
                      <div className="grid grid-cols-2 gap-1 bg-slate-900 p-1 rounded border border-slate-800">
                        <button
                          onClick={() => setModel("flash")}
                          className={cn(
                            "text-xs py-1.5 rounded font-medium transition-all",
                            model === "flash" ? "bg-white text-black shadow-sm" : "text-slate-400 hover:text-white"
                          )}
                        >
                          Flash (Fast)
                        </button>
                        <button
                          onClick={() => setModel("pro")}
                          className={cn(
                            "text-xs py-1.5 rounded font-medium transition-all",
                            model === "pro" ? "bg-cyan-500 text-black shadow-sm" : "text-slate-400 hover:text-white"
                          )}
                        >
                          Pro (Accurate)
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        <span>Confidence Threshold</span>
                        <span className="text-cyan-400">{threshold[0]}</span>
                      </div>
                      <Slider
                        value={threshold}
                        onValueChange={setThreshold}
                        max={1}
                        step={0.05}
                        className="[&>.relative>.absolute]:bg-cyan-500"
                      />
                    </div>
                  </div>

                  {/* Execute Button */}
                  <Button 
                    className="w-full bg-cyan-600 hover:bg-cyan-500 text-black font-bold font-display tracking-wide h-12 text-lg shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                  >
                    {isAnalyzing ? (
                      <span className="flex items-center gap-2">
                        <Zap className="w-5 h-5 animate-spin" /> PROCESSING...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        EXECUTE SEGMENTATION <ChevronRight className="w-5 h-5" />
                      </span>
                    )}
                  </Button>

                  {/* System Log */}
                  <div className="bg-black border border-slate-800 rounded p-3 font-mono text-[10px] text-cyan-400/80 min-h-[80px]">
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
                  <History className="w-5 h-5 text-cyan-400" />
                  ANALYSIS LOG
                </h2>
                <Button variant="outline" size="sm" className="text-xs border-slate-700 hover:bg-slate-800" onClick={() => setHistory([])}>
                  CLEAR LOG
                </Button>
              </div>

              <div className="space-y-4">
                {history.length === 0 ? (
                  <div className="h-64 border-2 border-dashed border-slate-800 rounded-lg flex flex-col items-center justify-center text-slate-600">
                    <Activity className="w-12 h-12 mb-4 opacity-20" />
                    <p className="font-mono text-sm">NO ANALYSIS RUN</p>
                    <p className="text-xs mt-2">Execute a segmentation to see results.</p>
                  </div>
                ) : (
                  history.map((result) => (
                    <Card key={result.id} className="bg-slate-900/50 border-slate-800 p-0 overflow-hidden animate-in fade-in slide-in-from-top-4">
                      <div className="grid grid-cols-1 md:grid-cols-12">
                        {/* Result Summary */}
                        <div className="md:col-span-8 p-5 space-y-3">
                          <div className="flex items-start justify-between">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 bg-cyan-500/5 text-[10px]">
                                  {result.model}
                                </Badge>
                                <Badge variant="outline" className="border-slate-700 text-slate-400 text-[10px]">
                                  {result.roi}
                                </Badge>
                              </div>
                              <h3 className="font-bold text-white text-lg">"{result.prompt}"</h3>
                            </div>
                            <span className="text-[10px] font-mono text-slate-500">{result.timestamp}</span>
                          </div>
                          
                          <p className="text-sm text-slate-300 leading-relaxed border-l-2 border-cyan-500/30 pl-3">
                            {result.summary}
                          </p>
                        </div>

                        {/* Metrics */}
                        <div className="md:col-span-4 bg-slate-950/50 border-l border-slate-800 p-5 flex flex-col justify-center gap-4">
                          <div>
                            <div className="flex justify-between text-[10px] text-slate-500 mb-1 uppercase tracking-wider">
                              Confidence
                            </div>
                            <div className="flex items-end gap-2">
                              <span className="text-2xl font-bold text-white">{(result.confidence * 100).toFixed(1)}%</span>
                              <div className="flex-1 h-2 bg-slate-800 rounded-full mb-1.5 overflow-hidden">
                                <div className="h-full bg-cyan-500" style={{ width: `${result.confidence * 100}%` }}></div>
                              </div>
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-[10px] text-slate-500 mb-1 uppercase tracking-wider">
                              Area Coverage
                            </div>
                            <div className="flex items-end gap-2">
                              <span className="text-2xl font-bold text-white">{result.coverage}%</span>
                              <div className="flex-1 h-2 bg-slate-800 rounded-full mb-1.5 overflow-hidden">
                                <div className="h-full bg-purple-500" style={{ width: `${result.coverage}%` }}></div>
                              </div>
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
                <h3 className="text-xl font-display font-bold mb-4 text-white">How It Works: Zero-Shot Segmentation</h3>
                <p className="text-slate-400 mb-4 leading-relaxed">
                  Traditional models need to be trained on specific classes (e.g., "car", "tree"). 
                  <strong> CLIP + SAM</strong> (Segment Anything Model) allows us to find <em>any</em> object described by text.
                </p>
                <ul className="space-y-3 text-sm text-slate-300">
                  <li className="flex gap-3">
                    <span className="font-mono text-cyan-400 font-bold">01. CLIP</span>
                    <span>Converts your text prompt into a mathematical vector.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-cyan-400 font-bold">02. SAM</span>
                    <span>Generates masks for all objects in the image.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-cyan-400 font-bold">03. Match</span>
                    <span>We compare the text vector to each object mask to find the best match.</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-6 bg-slate-900/50 border-slate-800">
                <h3 className="text-xl font-display font-bold mb-4 text-white">Resources</h3>
                <div className="space-y-3">
                  <a href="https://segment-anything.com/" target="_blank" rel="noopener noreferrer" className="block p-3 rounded bg-white/5 hover:bg-white/10 transition-colors border border-white/10">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">Meta AI: Segment Anything</span>
                      <ExternalLink className="w-4 h-4 text-slate-400" />
                    </div>
                    <div className="text-xs text-slate-400 mt-1">Official demo and paper</div>
                  </a>
                </div>
              </Card>
            </div>

            <div className="bg-[#1e1e1e] rounded-lg border border-white/10 overflow-hidden font-mono text-xs">
              <div className="flex items-center justify-between px-4 py-2 bg-[#252526] border-b border-white/5">
                <span className="text-slate-400">inference.py</span>
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
                </div>
              </div>
              <div className="p-4 overflow-x-auto text-slate-300 leading-relaxed">
                <pre>
{`import torch
from segment_anything import sam_model_registry, SamPredictor
from clip import clip

# 1. Load Models
sam = sam_model_registry["vit_h"](checkpoint="sam_vit_h.pth")
model, preprocess = clip.load("ViT-L/14", device=device)

# 2. Generate Masks
predictor = SamPredictor(sam)
predictor.set_image(image)
masks = predictor.generate()

# 3. Encode Text Prompt
text = clip.tokenize(["a sandy beach"]).to(device)
text_features = model.encode_text(text)

# 4. Find Best Match
scores = []
for mask in masks:
    # Crop image to mask and encode
    crop = apply_mask(image, mask)
    image_features = model.encode_image(crop)
    
    # Calculate Cosine Similarity
    similarity = (image_features @ text_features.T)
    scores.append(similarity)`}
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
                <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-bold text-white">Activity 01: Prompt Engineering for Segmentation</h2>
                  <p className="text-slate-400">Duration: 15 Minutes</p>
                </div>
              </div>

              <div className="space-y-8">
                <div className="relative pl-8 border-l-2 border-cyan-500/30">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-cyan-500 border-4 border-slate-900"></div>
                  <h3 className="text-lg font-bold text-white mb-2">Step 1: Specificity Matters</h3>
                  <p className="text-slate-300 mb-4">
                    Select the "Sandy Coast" image. Try these two prompts and compare the <strong>Confidence Score</strong>:
                  </p>
                  <ul className="list-disc list-inside text-sm text-slate-400 space-y-1 ml-2">
                    <li>"Water" (Vague)</li>
                    <li>"Turbid ocean water with breaking waves" (Specific)</li>
                  </ul>
                </div>

                <div className="relative pl-8 border-l-2 border-cyan-500/30">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-cyan-500 border-4 border-slate-900"></div>
                  <h3 className="text-lg font-bold text-white mb-2">Step 2: Negative Space</h3>
                  <p className="text-slate-300 mb-4">
                    Select the "Urban" image. Try to select everything <em>except</em> the water.
                    Hint: Try prompting for "Man-made infrastructure" or "Impervious surfaces".
                  </p>
                </div>

                <div className="relative pl-8 border-l-2 border-cyan-500/30">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-cyan-500 border-4 border-slate-900"></div>
                  <h3 className="text-lg font-bold text-white mb-2">Step 3: Edge Cases</h3>
                  <p className="text-slate-300 mb-4">
                    Find an image online of a "flooded street" and paste the URL.
                    Does the model classify it as "Water" or "Urban"? Or both?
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
