import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Microscope, Activity, Zap, AlertTriangle, CheckCircle2, Search, Info, Link as LinkIcon, Play, Code, BookOpen, ExternalLink } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// Mock data for membrane images and analysis results
const MEMBRANE_SAMPLES = [
  {
    id: "sample-001",
    name: "RO Vessel A-12 (Inlet)",
    image: "https://images.unsplash.com/photo-1530982011887-3cc11cc85693?q=80&w=1000&auto=format&fit=crop", // Biofouling texture
    type: "Biofouling",
    severity: "High",
    confidence: 94,
    description: "Thick, slimy layer observed on feed spacer and membrane surface. Indicative of organic matter accumulation and bacterial growth.",
    recommendation: "Immediate CIP (Clean-In-Place) with high-pH cleaner followed by biocide shock.",
    energyImpact: "+12% Energy Consumption",
    pressureImpact: "+1.5 bar dP"
  },
  {
    id: "sample-002",
    name: "RO Vessel B-04 (Tail)",
    image: "https://images.unsplash.com/photo-1618331835717-801e976710b2?q=80&w=1000&auto=format&fit=crop", // Scaling texture
    type: "Mineral Scaling",
    severity: "Medium",
    confidence: 88,
    description: "Hard, crystalline deposits visible on membrane surface. Likely calcium carbonate or sulfate precipitation.",
    recommendation: "Acid cleaning (low pH) required. Check antiscalant dosing pump calibration.",
    energyImpact: "+8% Energy Consumption",
    pressureImpact: "+0.8 bar dP"
  },
  {
    id: "sample-003",
    name: "UF Module C-01",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=1000&auto=format&fit=crop", // Clean texture
    type: "Clean / Normal",
    severity: "None",
    confidence: 98,
    description: "Membrane surface appears uniform with no visible deposits or discoloration.",
    recommendation: "Continue standard operating procedures. Next inspection in 30 days.",
    energyImpact: "Normal",
    pressureImpact: "Normal"
  }
];

export default function MembraneDemo() {
  const [selectedSample, setSelectedSample] = useState(MEMBRANE_SAMPLES[0]);
  const [customUrl, setCustomUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [activeTab, setActiveTab] = useState("visual");
  const [mainTab, setMainTab] = useState("playground");

  const handleCustomUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customUrl) {
      setSelectedSample({
        id: "custom",
        name: "Custom Upload",
        image: customUrl,
        type: "Unknown Analysis",
        severity: "Pending",
        confidence: 0,
        description: "Custom image uploaded for analysis.",
        recommendation: "Pending analysis...",
        energyImpact: "Calculating...",
        pressureImpact: "Calculating..."
      });
      setAnalysisComplete(false);
    }
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setAnalysisComplete(false);
    
    // Simulate AI processing delay
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisComplete(true);
      
      // If it was a custom upload, generate a random result for demo purposes
      if (selectedSample.id === "custom") {
        const randomType = Math.random() > 0.5 ? "Biofouling" : "Mineral Scaling";
        setSelectedSample(prev => ({
          ...prev,
          type: randomType,
          severity: "Medium",
          confidence: 85,
          description: `AI analysis detected patterns consistent with ${randomType.toLowerCase()}.`,
          recommendation: "Recommended verification via physical autopsy.",
          energyImpact: "+5% Energy Consumption",
          pressureImpact: "+0.5 bar dP"
        }));
      }
    }, 2000);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="border-cyan-500/50 text-cyan-400 bg-cyan-500/10">
              MODULE 04
            </Badge>
            <Badge variant="outline" className="border-purple-500/50 text-purple-400 bg-purple-500/10">
              VISION-LLM
            </Badge>
          </div>
          <h1 className="text-4xl font-bold font-rajdhani text-white mb-2">
            MEMBRANE <span className="text-cyan-400">DETECTIVE</span>
          </h1>
          <p className="text-slate-400 max-w-2xl">
            Upload membrane photos to detect fouling types (Biofouling, Scaling) and predict operational impact using Vision-Language Models.
          </p>
        </div>
        
        <div className="flex gap-3">
          <div className="bg-slate-900/50 border border-slate-800 p-3 rounded-lg flex items-center gap-3">
            <div className="p-2 bg-cyan-500/20 rounded-full">
              <Microscope className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <div className="text-xs text-slate-500 font-mono">ANALYSIS MODE</div>
              <div className="text-sm font-bold text-white">MACRO_VISION</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Workshop Tabs */}
      <Tabs value={mainTab} onValueChange={setMainTab} className="flex-1 flex flex-col">
        <div className="border-b border-border/40 mb-6">
          <TabsList className="bg-transparent p-0 h-auto gap-6">
            <TabsTrigger 
              value="playground" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-cyan-400 data-[state=active]:bg-transparent data-[state=active]:text-cyan-400 px-0 py-2 font-display font-bold tracking-wide"
            >
              <Play className="w-4 h-4 mr-2" />
              INTERACTIVE DEMO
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
              WORKSHOP ACTIVITY
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Tab 1: Playground */}
        <TabsContent value="playground" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Panel: Input & Controls */}
            <div className="lg:col-span-4 space-y-6">
              <Card className="bg-slate-900/50 border-slate-800 p-6">
                <h3 className="text-lg font-rajdhani font-bold text-white mb-4 flex items-center gap-2">
                  <Search className="w-5 h-5 text-cyan-400" />
                  SAMPLE SELECTION
                </h3>
                
                <div className="space-y-6">
                  {/* Input Method Tabs */}
                  <Tabs defaultValue="preset" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 bg-slate-950 border border-slate-800 mb-4">
                      <TabsTrigger value="preset" className="text-xs font-mono">PRESET</TabsTrigger>
                      <TabsTrigger value="url" className="text-xs font-mono">URL INPUT</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="preset" className="space-y-2">
                      <div className="flex items-center gap-2 mb-2">
                        <label className="text-xs font-mono text-slate-500">SELECT_SOURCE_IMAGE</label>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <Info className="w-3 h-3 text-slate-600 hover:text-cyan-400 transition-colors" />
                            </TooltipTrigger>
                            <TooltipContent className="max-w-xs bg-slate-900 border-slate-800 text-xs">
                              <p>Select a membrane autopsy image to analyze. The AI compares texture patterns against a database of known fouling types.</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                      <Select 
                        value={selectedSample.id === "custom" ? "" : selectedSample.id} 
                        onValueChange={(val) => {
                          const sample = MEMBRANE_SAMPLES.find(s => s.id === val);
                          if (sample) {
                            setSelectedSample(sample);
                            setAnalysisComplete(false);
                            setCustomUrl("");
                          }
                        }}
                      >
                        <SelectTrigger className="bg-slate-950 border-slate-800 text-white font-mono">
                          <SelectValue placeholder="Select sample" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-950 border-slate-800 text-white">
                          {MEMBRANE_SAMPLES.map((sample) => (
                            <SelectItem key={sample.id} value={sample.id} className="font-mono focus:bg-slate-900 focus:text-cyan-400">
                              {sample.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TabsContent>

                    <TabsContent value="url" className="space-y-2">
                      <label className="text-xs font-mono text-slate-500">PASTE_IMAGE_URL</label>
                      <form onSubmit={handleCustomUrlSubmit} className="flex gap-2">
                        <Input 
                          placeholder="https://..." 
                          className="bg-slate-950 border-slate-800 font-mono text-xs text-white"
                          value={customUrl}
                          onChange={(e) => setCustomUrl(e.target.value)}
                        />
                        <Button type="submit" size="icon" variant="secondary" className="shrink-0">
                          <LinkIcon className="w-4 h-4" />
                        </Button>
                      </form>
                      <div className="flex items-center gap-2 text-[10px] text-muted-foreground mt-2">
                        <span>Source:</span>
                        <a href="https://www.desalination-journal.com/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline flex items-center gap-1">
                          Desalination Journal <ExternalLink className="w-2 h-2" />
                        </a>
                      </div>
                    </TabsContent>
                  </Tabs>

                  <div className="p-4 bg-slate-950 rounded-lg border border-slate-800">
                    <div className="aspect-square w-full bg-slate-900 rounded-md mb-3 relative overflow-hidden group">
                      <img 
                        src={selectedSample.image} 
                        alt={selectedSample.name}
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "https://placehold.co/600x600?text=Invalid+Image";
                        }}
                      />
                      
                      {/* Scanning overlay effect */}
                      {isAnalyzing && (
                        <div className="absolute inset-0 bg-cyan-500/10 animate-pulse z-10">
                          <div className="absolute top-0 left-0 w-full h-1 bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)] animate-[scan_2s_ease-in-out_infinite]"></div>
                        </div>
                      )}
                    </div>
                    <div className="flex justify-between text-xs font-mono text-slate-500">
                      <span>RES: 4096x4096</span>
                      <span>FMT: RAW</span>
                    </div>
                  </div>

                  <Button 
                    className={`w-full font-rajdhani font-bold text-lg h-12 ${
                      isAnalyzing ? 'bg-cyan-500/50 cursor-wait' : 'bg-cyan-500 hover:bg-cyan-400'
                    } text-black transition-all duration-300`}
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                  >
                    {isAnalyzing ? (
                      <span className="flex items-center gap-2">
                        <Activity className="w-5 h-5 animate-spin" />
                        ANALYZING...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Microscope className="w-5 h-5" />
                        RUN DIAGNOSTICS
                      </span>
                    )}
                  </Button>
                </div>
              </Card>

              {/* System Status */}
              <Card className="bg-slate-900/50 border-slate-800 p-6">
                <h3 className="text-sm font-mono text-slate-500 mb-4">SYSTEM_METRICS</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1 text-slate-400">
                      <span>MODEL_LOAD</span>
                      <span>CLIP-ViT-L/14</span>
                    </div>
                    <Progress value={100} className="h-1 bg-slate-800 [&>div]:bg-purple-500" />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1 text-slate-400">
                      <span>INFERENCE_TIME</span>
                      <span>45ms</span>
                    </div>
                    <Progress value={15} className="h-1 bg-slate-800 [&>div]:bg-cyan-500" />
                  </div>
                </div>
              </Card>
            </div>

            {/* Right Panel: Analysis Results */}
            <div className="lg:col-span-8">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="bg-slate-900/50 border border-slate-800 p-1 mb-6 w-full md:w-auto flex">
                  <TabsTrigger value="visual" className="flex-1 md:flex-none font-mono text-xs data-[state=active]:bg-cyan-500 data-[state=active]:text-black">
                    VISUAL_ANALYSIS
                  </TabsTrigger>
                  <TabsTrigger value="operational" className="flex-1 md:flex-none font-mono text-xs data-[state=active]:bg-cyan-500 data-[state=active]:text-black">
                    OPERATIONAL_IMPACT
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="visual" className="space-y-6">
                  {analysisComplete ? (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                      {/* Classification Result */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <Card className="bg-slate-900/50 border-slate-800 p-6 relative overflow-hidden">
                          <div className="absolute top-0 right-0 p-4 opacity-10">
                            <Activity className="w-24 h-24 text-cyan-400" />
                          </div>
                          <div className="text-xs font-mono text-slate-500 mb-2">DETECTED_FOULING_TYPE</div>
                          <div className="text-3xl font-bold text-white mb-2">{selectedSample.type}</div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className={`
                              ${selectedSample.severity === 'High' ? 'border-red-500 text-red-500 bg-red-500/10' : 
                                selectedSample.severity === 'Medium' ? 'border-yellow-500 text-yellow-500 bg-yellow-500/10' : 
                                'border-green-500 text-green-500 bg-green-500/10'}
                            `}>
                              SEVERITY: {selectedSample.severity.toUpperCase()}
                            </Badge>
                            <span className="text-xs font-mono text-cyan-400">CONFIDENCE: {selectedSample.confidence}%</span>
                          </div>
                        </Card>

                        <Card className="bg-slate-900/50 border-slate-800 p-6">
                          <div className="text-xs font-mono text-slate-500 mb-2">AI_INTERPRETATION</div>
                          <p className="text-slate-300 text-sm leading-relaxed">
                            {selectedSample.description}
                          </p>
                        </Card>
                      </div>

                      {/* Recommendation */}
                      <Card className="bg-slate-900/50 border-slate-800 p-6 border-l-4 border-l-purple-500">
                        <h4 className="text-sm font-bold text-purple-400 mb-2 flex items-center gap-2">
                          <Zap className="w-4 h-4" /> RECOMMENDED ACTION
                        </h4>
                        <p className="text-white text-lg">
                          {selectedSample.recommendation}
                        </p>
                      </Card>
                    </div>
                  ) : (
                    <div className="h-64 flex flex-col items-center justify-center text-slate-600 border-2 border-dashed border-slate-800 rounded-lg">
                      <Microscope className="w-12 h-12 mb-4 opacity-50" />
                      <p className="font-mono text-sm">WAITING FOR SAMPLE ANALYSIS...</p>
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="operational" className="space-y-6">
                  {analysisComplete ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <Card className="bg-slate-900/50 border-slate-800 p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="p-2 bg-yellow-500/20 rounded-lg">
                            <Zap className="w-6 h-6 text-yellow-500" />
                          </div>
                          <div>
                            <div className="text-xs font-mono text-slate-500">ENERGY_PENALTY</div>
                            <div className="text-xl font-bold text-white">{selectedSample.energyImpact}</div>
                          </div>
                        </div>
                        <Progress value={selectedSample.severity === 'High' ? 85 : selectedSample.severity === 'Medium' ? 45 : 5} className="h-2 bg-slate-800 [&>div]:bg-yellow-500" />
                      </Card>

                      <Card className="bg-slate-900/50 border-slate-800 p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="p-2 bg-red-500/20 rounded-lg">
                            <Activity className="w-6 h-6 text-red-500" />
                          </div>
                          <div>
                            <div className="text-xs font-mono text-slate-500">PRESSURE_DROP (dP)</div>
                            <div className="text-xl font-bold text-white">{selectedSample.pressureImpact}</div>
                          </div>
                        </div>
                        <Progress value={selectedSample.severity === 'High' ? 90 : selectedSample.severity === 'Medium' ? 50 : 10} className="h-2 bg-slate-800 [&>div]:bg-red-500" />
                      </Card>
                    </div>
                  ) : (
                    <div className="h-64 flex flex-col items-center justify-center text-slate-600 border-2 border-dashed border-slate-800 rounded-lg">
                      <Activity className="w-12 h-12 mb-4 opacity-50" />
                      <p className="font-mono text-sm">NO OPERATIONAL DATA AVAILABLE</p>
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </TabsContent>

        {/* Tab 2: Logic & Code */}
        <TabsContent value="logic" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <Card className="p-6 bg-slate-900/50 border-slate-800">
                <h3 className="text-xl font-display font-bold mb-4 text-white">How It Works: Vision-LLM Diagnosis</h3>
                <p className="text-slate-400 mb-4 leading-relaxed">
                  This module uses a <strong>Multimodal Large Language Model (MLLM)</strong> like GPT-4o or LLaVA. 
                  It doesn't just "classify" images; it "reads" them.
                </p>
                <ul className="space-y-3 text-sm text-slate-300">
                  <li className="flex gap-3">
                    <span className="font-mono text-cyan-400 font-bold">01.</span>
                    <span>The image is encoded into visual tokens.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-cyan-400 font-bold">02.</span>
                    <span>We provide a system prompt: "You are a desalination expert..."</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-cyan-400 font-bold">03.</span>
                    <span>The model generates a text description of the fouling type.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-cyan-400 font-bold">04.</span>
                    <span>It reasons about the operational impact based on its training data.</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-6 bg-slate-900/50 border-slate-800">
                <h3 className="text-xl font-display font-bold mb-4 text-white">Resources</h3>
                <div className="space-y-3">
                  <a href="https://llava-vl.github.io/" target="_blank" rel="noopener noreferrer" className="block p-3 rounded bg-white/5 hover:bg-white/10 transition-colors border border-white/10">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">LLaVA: Large Language-and-Vision Assistant</span>
                      <ExternalLink className="w-4 h-4 text-slate-400" />
                    </div>
                    <div className="text-xs text-slate-400 mt-1">Open-source alternative to GPT-4 Vision</div>
                  </a>
                </div>
              </Card>
            </div>

            <div className="bg-[#1e1e1e] rounded-lg border border-white/10 overflow-hidden font-mono text-xs">
              <div className="flex items-center justify-between px-4 py-2 bg-[#252526] border-b border-white/5">
                <span className="text-slate-400">membrane_diagnosis.py</span>
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
                </div>
              </div>
              <div className="p-4 overflow-x-auto text-slate-300 leading-relaxed">
                <pre>
{`from openai import OpenAI

client = OpenAI()

response = client.chat.completions.create(
  model="gpt-4-vision-preview",
  messages=[
    {
      "role": "system",
      "content": "You are a water treatment engineer. Analyze this membrane autopsy image."
    },
    {
      "role": "user",
      "content": [
        {"type": "text", "text": "Identify the fouling type and suggest cleaning."},
        {
          "type": "image_url",
          "image_url": {
            "url": "https://example.com/membrane_sample.jpg",
          },
        },
      ],
    }
  ],
  max_tokens=300,
)

print(response.choices[0].message.content)`}
                </pre>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Tab 3: Workshop Activity */}
        <TabsContent value="activity" className="mt-0">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-slate-900/50 border-slate-800 p-8">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-bold text-white">Activity 04: The "AI Expert" Test</h2>
                  <p className="text-slate-400">Duration: 15 Minutes</p>
                </div>
              </div>

              <div className="space-y-8">
                <div className="relative pl-8 border-l-2 border-cyan-500/30">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-cyan-500 border-4 border-slate-900"></div>
                  <h3 className="text-lg font-bold text-white mb-2">Step 1: Find a Texture</h3>
                  <p className="text-slate-300 mb-4">
                    Find an image of a texture that looks like fouling but isn't. 
                    Examples:
                  </p>
                  <ul className="list-disc list-inside text-sm text-slate-400 space-y-1 ml-2">
                    <li>A close-up of a rock surface.</li>
                    <li>A satellite image of algae bloom (macro vs micro scale confusion).</li>
                    <li>A dirty kitchen sponge.</li>
                  </ul>
                </div>

                <div className="relative pl-8 border-l-2 border-cyan-500/30">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-cyan-500 border-4 border-slate-900"></div>
                  <h3 className="text-lg font-bold text-white mb-2">Step 2: Trick the Expert</h3>
                  <p className="text-slate-300 mb-4">
                    Upload it to the <strong>Interactive Demo</strong>. See if the AI "hallucinates" a diagnosis.
                    Does it confidently claim your kitchen sponge is a "Biofouled RO Membrane"?
                  </p>
                </div>

                <div className="relative pl-8 border-l-2 border-cyan-500/30">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-cyan-500 border-4 border-slate-900"></div>
                  <h3 className="text-lg font-bold text-white mb-2">Step 3: Discussion</h3>
                  <div className="bg-white/5 p-4 rounded border border-white/10 text-sm">
                    <p className="font-bold text-white mb-2">Why this matters:</p>
                    <p className="text-slate-300">
                      Vision-LLMs are eager to please. If you ask them "What type of fouling is this?", they assume there IS fouling. 
                      How do we design systems that can say "I don't know" or "This is not a membrane"?
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
