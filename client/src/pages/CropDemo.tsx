import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { 
  Sprout, 
  Play, 
  Code, 
  BookOpen, 
  Terminal, 
  Zap, 
  Activity,
  History,
  ChevronRight,
  ExternalLink,
  Droplets,
  Sun,
  CloudRain
} from "lucide-react";
import { cn } from "@/lib/utils";
import { trpc } from "@/lib/trpc";
import { useSwipeNavigation } from "@/hooks/useSwipeNavigation";

// Mock data for crop images
const CROP_SAMPLES = [
  { id: "healthy", label: "Healthy Field", url: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1000&auto=format&fit=crop" },
  { id: "stressed", label: "Water Stressed", url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000&auto=format&fit=crop" },
  { id: "irrigation", label: "Irrigation Pivot", url: "https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=1000&auto=format&fit=crop" }, // Replaced broken link
];

const PROMPT_EXAMPLES = [
  "Calculate NDVI for the center pivot field",
  "Detect areas of high moisture stress",
  "Identify crop rows vs bare soil",
  "Estimate evapotranspiration rate"
];

interface AnalysisResult {
  id: number;
  prompt: string;
  ndvi: number;
  stressLevel: "Low" | "Moderate" | "High";
  waterNeed: string;
  summary: string;
  timestamp: string;
}

export default function CropDemo() {
  const [activeTab, setActiveTab] = useState("playground");
  
  // Swipe navigation for mobile
  const swipeHandlers = useSwipeNavigation({
    currentTab: activeTab,
    tabs: ["playground", "logic", "activity"],
    onTabChange: setActiveTab,
  });
  const [selectedImage, setSelectedImage] = useState(CROP_SAMPLES[0]);
  const [customUrl, setCustomUrl] = useState("");
  const [textPrompt, setTextPrompt] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  const [sensitivity, setSensitivity] = useState([0.5]);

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
    addLog(`Loading satellite image: ${selectedImage.id}...`);
    addLog("Sending to Google Gemini API...");
    
    try {
      const result = await analyzeImageMutation.mutateAsync({
        imageUrl: selectedImage.url,
        prompt: `${textPrompt}. Analyze this agricultural/satellite image. Provide: stress_level (None/Low/Moderate/High), confidence (0-1), affected_area_percent (number), and recommendations (array of strings).`,
        model: "gemini-2.5-flash",
      });

      setIsAnalyzing(false);
      addLog("Analysis complete. Data received.");
      
      // Parse the Gemini response
      const text = result.data.text;
      let parsedResult;
      
      try {
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsedResult = JSON.parse(jsonMatch[0]);
        }
      } catch {
        // Fallback heuristics
        parsedResult = {
          stress_level: text.toLowerCase().includes("high") ? "High" : 
                       text.toLowerCase().includes("moderate") ? "Moderate" :
                       text.toLowerCase().includes("low") ? "Low" : "None",
          confidence: result.data.confidence || 0.80,
          affected_area_percent: parseInt(text.match(/(\d+)%/)?.[1] || "0"),
          recommendations: [text.substring(0, 120)]
        };
      }
      
      const analysisResult: AnalysisResult = {
        id: Date.now(),
        prompt: textPrompt,
        timestamp: new Date().toLocaleTimeString(),
        ndvi: parsedResult.confidence || 0.75,
        stressLevel: parsedResult.stress_level === "High" ? "High" : 
                     parsedResult.stress_level === "Moderate" ? "Moderate" : "Low",
        waterNeed: parsedResult.affected_area_percent ? `${parsedResult.affected_area_percent}% of area` : "Normal",
        summary: Array.isArray(parsedResult.recommendations) ? parsedResult.recommendations.join(" ") : text.substring(0, 150)
      };
      
      setHistory(prev => [analysisResult, ...prev]);
    } catch (error) {
      setIsAnalyzing(false);
      addLog(`Error: ${error instanceof Error ? error.message : 'Analysis failed'}`);
    }
  };

  const generateMockResponse = (prompt: string, imageId: string): AnalysisResult => {
    const isHealthy = imageId === "healthy";
    const isStressed = imageId === "stressed";
    
    let ndvi = isHealthy ? 0.75 : 0.35;
    let stressLevel: "Low" | "Moderate" | "High" = isHealthy ? "Low" : "High";
    let waterNeed = isHealthy ? "0 mm/day" : "8.5 mm/day";
    let summary = "Analysis complete.";

    // Add some randomness based on prompt
    if (prompt.toLowerCase().includes("moisture")) {
      summary = isStressed 
        ? "CRITICAL: Soil moisture depletion detected in 65% of field area." 
        : "OPTIMAL: Soil moisture levels adequate for current growth stage.";
    } else if (prompt.toLowerCase().includes("ndvi")) {
      summary = `Vegetation Index (NDVI) average: ${ndvi.toFixed(2)}. Biomass density is ${isHealthy ? "high" : "low"}.`;
    } else {
      summary = `Field status: ${isHealthy ? "Healthy Growth" : "Crop Stress Detected"}. Recommendation: ${isHealthy ? "Monitor" : "Irrigate"}.`;
    }

    return {
      id: Date.now(),
      prompt: prompt,
      ndvi,
      stressLevel,
      waterNeed,
      summary,
      timestamp: new Date().toLocaleTimeString()
    };
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-8rem)] gap-6 pb-8 max-w-5xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="outline" className="border-green-500/50 text-green-400 bg-green-500/10 text-[10px]">
              MODULE 03
            </Badge>
            <Badge variant="outline" className="border-blue-500/50 text-blue-400 bg-blue-500/10 text-[10px]">
              AGRICULTURE
            </Badge>
          </div>
          <h1 className="text-3xl font-display font-bold text-white flex items-center gap-3">
            <Sprout className="w-8 h-8 text-green-400" />
            CROP INTELLIGENCE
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
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-green-400 data-[state=active]:bg-transparent data-[state=active]:text-green-400 px-0 py-2 font-display font-bold tracking-wide"
            >
              <Play className="w-4 h-4 mr-2" />
              APP PLAYGROUND
            </TabsTrigger>
            <TabsTrigger 
              value="logic" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-green-400 data-[state=active]:bg-transparent data-[state=active]:text-green-400 px-0 py-2 font-display font-bold tracking-wide"
            >
              <Code className="w-4 h-4 mr-2" />
              MODEL LOGIC
            </TabsTrigger>
            <TabsTrigger 
              value="activity" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-green-400 data-[state=active]:bg-transparent data-[state=active]:text-green-400 px-0 py-2 font-display font-bold tracking-wide"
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
                <div className="relative aspect-[4/3] bg-slate-900 group">
                  <img 
                    src={selectedImage.url} 
                    alt="Field View" 
                    className="w-full h-full object-cover opacity-90"
                  />
                  
                  {/* Scanning Overlay Effect */}
                  {isAnalyzing && (
                    <div className="absolute inset-0 bg-green-500/10 z-10">
                      <div className="absolute top-0 left-0 w-full h-1 bg-green-500 shadow-[0_0_20px_rgba(34,197,94,1)] animate-[scan_2s_ease-in-out_infinite]"></div>
                    </div>
                  )}

                  {/* HUD Overlay */}
                  <div className="absolute top-4 left-4 font-mono text-[10px] text-green-400/80 leading-tight">
                    SAT: SENTINEL-2<br/>
                    BAND: NIR/RED
                  </div>
                </div>

                {/* Controls Section */}
                <div className="p-4 space-y-4 bg-slate-950">
                  {/* Data Source Selector */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Field Source</label>
                      <button 
                        className="text-[10px] text-green-400 hover:underline"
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
                      {CROP_SAMPLES.map(sample => (
                        <button
                          key={sample.id}
                          onClick={() => setSelectedImage(sample)}
                          className={cn(
                            "px-3 py-1.5 rounded text-xs font-mono whitespace-nowrap border transition-all",
                            selectedImage.id === sample.id 
                              ? "bg-green-500/10 border-green-500 text-green-400" 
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
                      Analysis Prompt
                      <span className="text-slate-600 cursor-help" title="What do you want to measure?">?</span>
                    </label>
                    <div className="relative">
                      <textarea
                        value={textPrompt}
                        onChange={(e) => setTextPrompt(e.target.value)}
                        placeholder="e.g., Calculate water stress index..."
                        className="w-full bg-slate-900 border border-slate-800 rounded p-3 text-sm text-white placeholder:text-slate-600 min-h-[80px] resize-none focus:outline-none focus:border-green-500/50 transition-colors font-mono"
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

                  {/* Sensitivity Slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      <span>Stress Sensitivity</span>
                      <span className="text-green-400">{sensitivity[0]}</span>
                    </div>
                    <Slider
                      value={sensitivity}
                      onValueChange={setSensitivity}
                      max={1}
                      step={0.1}
                      className="[&>.relative>.absolute]:bg-green-500"
                    />
                  </div>

                  {/* Execute Button */}
                  <Button 
                    className="w-full bg-green-600 hover:bg-green-500 text-white font-bold font-display tracking-wide h-12 text-lg shadow-[0_0_20px_rgba(34,197,94,0.3)]"
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                  >
                    {isAnalyzing ? (
                      <span className="flex items-center gap-2">
                        <Zap className="w-5 h-5 animate-spin" /> CALCULATING...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        RUN ANALYSIS <ChevronRight className="w-5 h-5" />
                      </span>
                    )}
                  </Button>

                  {/* System Log */}
                  <div className="bg-black border border-slate-800 rounded p-3 font-mono text-[10px] text-green-400/80 min-h-[80px]">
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
                  <History className="w-5 h-5 text-green-400" />
                  FIELD REPORT LOG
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
                    <p className="text-xs mt-2">Run an analysis to generate a report.</p>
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
                                <Badge variant="outline" className="border-green-500/30 text-green-400 bg-green-500/5 text-[10px]">
                                  SENTINEL-2
                                </Badge>
                                <Badge 
                                  variant="outline" 
                                  className={cn(
                                    "text-[10px] border-opacity-50",
                                    result.stressLevel === "High" ? "border-red-500 text-red-400 bg-red-500/10" :
                                    result.stressLevel === "Moderate" ? "border-yellow-500 text-yellow-400 bg-yellow-500/10" :
                                    "border-green-500 text-green-400 bg-green-500/10"
                                  )}
                                >
                                  STRESS: {result.stressLevel.toUpperCase()}
                                </Badge>
                              </div>
                              <h3 className="font-bold text-white text-lg">"{result.prompt}"</h3>
                            </div>
                            <span className="text-[10px] font-mono text-slate-500">{result.timestamp}</span>
                          </div>
                          
                          <p className="text-sm text-slate-300 leading-relaxed border-l-2 border-green-500/30 pl-3">
                            {result.summary}
                          </p>
                        </div>

                        {/* Metrics */}
                        <div className="md:col-span-4 bg-slate-950/50 border-l border-slate-800 p-5 flex flex-col justify-center gap-4">
                          <div>
                            <div className="flex justify-between text-[10px] text-slate-500 mb-1 uppercase tracking-wider">
                              NDVI Score
                            </div>
                            <div className="flex items-end gap-2">
                              <span className="text-2xl font-bold text-white">{result.ndvi.toFixed(2)}</span>
                              <div className="flex-1 h-2 bg-slate-800 rounded-full mb-1.5 overflow-hidden">
                                <div className="h-full bg-green-500" style={{ width: `${result.ndvi * 100}%` }}></div>
                              </div>
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-[10px] text-slate-500 mb-1 uppercase tracking-wider">
                              Water Need
                            </div>
                            <div className="flex items-center gap-2 text-blue-400 font-mono font-bold">
                              <Droplets className="w-4 h-4" />
                              {result.waterNeed}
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
                <h3 className="text-xl font-display font-bold mb-4 text-white">How It Works: Multispectral Fusion</h3>
                <p className="text-slate-400 mb-4 leading-relaxed">
                  We combine traditional satellite indices (like NDVI) with AI pattern recognition.
                </p>
                <ul className="space-y-3 text-sm text-slate-300">
                  <li className="flex gap-3">
                    <span className="font-mono text-green-400 font-bold">01. NDVI</span>
                    <span>(NIR - Red) / (NIR + Red). Measures plant health.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-green-400 font-bold">02. CNN</span>
                    <span>Convolutional Neural Network detects irrigation patterns (circles, rows).</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-6 bg-slate-900/50 border-slate-800">
                <h3 className="text-xl font-display font-bold mb-4 text-white">Resources</h3>
                <div className="space-y-3">
                  <a href="https://sentinels.copernicus.eu/web/sentinel/missions/sentinel-2" target="_blank" rel="noopener noreferrer" className="block p-3 rounded bg-white/5 hover:bg-white/10 transition-colors border border-white/10">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">Copernicus Sentinel-2</span>
                      <ExternalLink className="w-4 h-4 text-slate-400" />
                    </div>
                    <div className="text-xs text-slate-400 mt-1">Open satellite data access</div>
                  </a>
                </div>
              </Card>
            </div>

            <div className="bg-[#1e1e1e] rounded-lg border border-white/10 overflow-hidden font-mono text-xs">
              <div className="flex items-center justify-between px-4 py-2 bg-[#252526] border-b border-white/5">
                <span className="text-slate-400">crop_analysis.py</span>
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
                </div>
              </div>
              <div className="p-4 overflow-x-auto text-slate-300 leading-relaxed">
                <pre>
{`import rasterio
import numpy as np

# 1. Load Bands
with rasterio.open('B04.jp2') as red:
    red_band = red.read(1)
with rasterio.open('B08.jp2') as nir:
    nir_band = nir.read(1)

# 2. Calculate NDVI
ndvi = (nir_band - red_band) / (nir_band + red_band)

# 3. Thresholding
stressed_pixels = np.where(ndvi < 0.4, 1, 0)
stress_percentage = np.mean(stressed_pixels) * 100

# 4. AI Classification
field_type = model.predict(rgb_image) # "Pivot" vs "Rainfed"`}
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
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-bold text-white">Activity 03: Precision Agriculture</h2>
                  <p className="text-slate-400">Duration: 15 Minutes</p>
                </div>
              </div>

              <div className="space-y-8">
                <div className="relative pl-8 border-l-2 border-green-500/30">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-green-500 border-4 border-slate-900"></div>
                  <h3 className="text-lg font-bold text-white mb-2">Step 1: The Invisible Stress</h3>
                  <p className="text-slate-300 mb-4">
                    Select the "Water Stressed" image. It might look green to the naked eye.
                    Run the prompt "Calculate NDVI".
                  </p>
                  <p className="text-slate-300">
                    Note the score. NDVI can detect stress 2 weeks before it's visible to humans.
                  </p>
                </div>

                <div className="relative pl-8 border-l-2 border-green-500/30">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-green-500 border-4 border-slate-900"></div>
                  <h3 className="text-lg font-bold text-white mb-2">Step 2: Irrigation Efficiency</h3>
                  <p className="text-slate-300 mb-4">
                    Select the "Irrigation Pivot" image. Prompt for "uniformity".
                  </p>
                  <p className="text-slate-300">
                    In a perfect system, the whole circle is uniform. If you see "rings" of different colors, the nozzles are clogged.
                  </p>
                </div>

                <div className="relative pl-8 border-l-2 border-green-500/30">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-green-500 border-4 border-slate-900"></div>
                  <h3 className="text-lg font-bold text-white mb-2">Step 3: Variable Rate Prescription</h3>
                  <p className="text-slate-300 mb-4">
                    Based on the "Water Need" output (e.g., 8.5 mm/day), calculate how much water to save if you only water the stressed zones (35% of field) instead of 100%.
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
