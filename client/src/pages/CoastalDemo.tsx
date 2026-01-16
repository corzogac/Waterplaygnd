import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Map, Scan, Terminal, AlertTriangle, Info, HelpCircle } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export default function CoastalDemo() {
  const [prompt, setPrompt] = useState("sandy beach");
  const [threshold, setThreshold] = useState([0.6]);
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<"none" | "scanning" | "complete">("none");
  const [box, setBox] = useState({ x: 50, y: 50, w: 20, h: 20 });
  const [point, setPoint] = useState({ x: 50, y: 50 });
  const [mode, setMode] = useState<"box" | "point">("box");
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleScan = () => {
    setIsScanning(true);
    setResult("scanning");
    setTimeout(() => {
      setIsScanning(false);
      setResult("complete");
    }, 2000);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (result !== "none") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    if (mode === "point") {
      setPoint({ x, y });
    } else {
      setIsDragging(true);
      setDragStart({ x, y });
      setBox({ x, y, w: 0, h: 0 });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || mode !== "box") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const currentX = ((e.clientX - rect.left) / rect.width) * 100;
    const currentY = ((e.clientY - rect.top) / rect.height) * 100;
    
    setBox({
      x: Math.min(dragStart.x, currentX),
      y: Math.min(dragStart.y, currentY),
      w: Math.abs(currentX - dragStart.x),
      h: Math.abs(currentY - dragStart.y)
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const getAIResponse = () => {
    if (prompt.includes("beach") || prompt.includes("sand")) {
      return "Detected sandy shoreline with high confidence. Erosion risk: MODERATE.";
    } else if (prompt.includes("rock") || prompt.includes("cliff")) {
      return "Identified stable rocky formations. Erosion risk: LOW.";
    } else if (prompt.includes("veg")) {
      return "Vegetation cover analysis complete. Density: HIGH.";
    } else if (prompt.includes("water")) {
      return "Water body segmentation complete. Turbidity: LOW.";
    }
    return `Custom object "${prompt}" segmented successfully.`;
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-primary flex items-center gap-3">
            <Map className="w-8 h-8" />
            COASTAL EROSION DETECTION
          </h1>
          <p className="text-muted-foreground font-mono text-sm mt-1">
            MODULE: SEGMENTATION // MODEL: CLIP-SEG
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-card border border-border rounded-sm">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-xs font-mono text-muted-foreground">SATELLITE LINK: ACTIVE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        {/* Control Panel */}
        <div className="lg:col-span-1 bg-card/50 border border-border p-6 flex flex-col gap-8 overflow-y-auto">
          <div>
            <label className="text-xs font-mono text-primary mb-2 block">TEXT PROMPT</label>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {["sandy beach", "rocky cliff", "vegetation", "water"].map((p) => (
                <button
                  key={p}
                  onClick={() => setPrompt(p)}
                  className={cn(
                    "px-3 py-2 text-sm font-mono border transition-colors text-left",
                    prompt === p
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border hover:border-primary/50 text-muted-foreground"
                  )}
                >
                  {p}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full bg-background border border-border px-3 py-2 text-sm font-mono focus:border-primary outline-none text-white"
              placeholder="Custom prompt..."
            />
          </div>

          <div>
            <div className="flex justify-between mb-2 items-center">
              <div className="flex items-center gap-2">
                <label className="text-xs font-mono text-primary">CONFIDENCE THRESHOLD</label>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="w-3 h-3 text-muted-foreground hover:text-primary transition-colors" />
                    </TooltipTrigger>
                    <TooltipContent className="max-w-xs bg-slate-900 border-slate-800 text-xs">
                      <p>Controls how certain the AI must be to classify a pixel. Higher values reduce false positives but may miss subtle features.</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <span className="text-xs font-mono text-white">{threshold[0]}</span>
            </div>
            <Slider
              value={threshold}
              onValueChange={setThreshold}
              max={1}
              step={0.05}
              className="py-4"
            />
          </div>

          <div className="mt-auto">
            <Button
              onClick={handleScan}
              disabled={isScanning}
              className="w-full h-12 bg-primary text-background font-display font-bold text-lg tracking-wide hover:bg-primary/90"
            >
              {isScanning ? (
                <span className="flex items-center gap-2">
                  <Scan className="w-5 h-5 animate-spin" /> SCANNING...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Terminal className="w-5 h-5" /> EXECUTE SEGMENTATION
                </span>
              )}
            </Button>
          </div>

          <div className="bg-background/50 p-4 border border-border text-xs font-mono text-muted-foreground">
            <div className="flex items-center gap-2 mb-2 text-white">
              <AlertTriangle className="w-4 h-4 text-yellow-500" />
              <span>SYSTEM LOG</span>
            </div>
            <div className="space-y-1">
              <div>&gt; Initializing CLIP encoder... OK</div>
              <div>&gt; Loading Sentinel-2 tile... OK</div>
              {result === "complete" && (
                <>
                  <div className="text-primary">&gt; Prompt: "{prompt}"</div>
                  <div className="text-primary">&gt; Mode: {mode.toUpperCase()} SEGMENTATION</div>
                  <div className="text-primary">&gt; {getAIResponse()}</div>
                  <div className="text-muted-foreground">&gt; Confidence: {(threshold[0] * 100).toFixed(1)}%</div>
                </>
              )}
            </div>
          </div>

          <div className="bg-background/60 border border-border p-4 text-xs font-mono text-muted-foreground space-y-3">
            <div className="text-white font-display text-sm">Coastal Erosion Playground</div>
            <p>
              A short, visual guide to how AI interprets coastal imagery. This is a perception
              tool, not a physical model.
            </p>
            <div className="text-white font-display text-sm">Workflow</div>
            <ol className="space-y-1 list-decimal list-inside">
              <li>Select a region of interest.</li>
              <li>Describe the concept (sand, water, vegetation).</li>
              <li>Review the similarity overlay and confidence.</li>
            </ol>
            <div className="text-white font-display text-sm">Confidence</div>
            <p>
              Indicates semantic similarity between the region and your concept, not ground truth.
            </p>
            <div className="text-white font-display text-sm">Not Intended For</div>
            <ul className="space-y-1 list-disc list-inside">
              <li>Shoreline detection or erosion simulation.</li>
              <li>Validated scientific measurement.</li>
              <li>Coastal-specific model training.</li>
            </ul>
          </div>
        </div>

          {/* Viewport */}
        <div 
          className="lg:col-span-2 bg-black/50 border border-border relative overflow-hidden group cursor-crosshair select-none"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {/* Grid Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
          
          {/* Image */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <img 
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop" 
              alt="Coastline" 
              className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-500"
            />
          </div>

          {/* Interactive Elements */}
          {mode === "box" && (
            <div 
              className="absolute border-2 border-primary bg-primary/10 pointer-events-none"
              style={{
                left: `${box.x}%`,
                top: `${box.y}%`,
                width: `${box.w}%`,
                height: `${box.h}%`
              }}
            >
              <div className="absolute -top-6 left-0 bg-primary text-black text-xs font-mono px-1">
                ROI_01
              </div>
            </div>
          )}

          {mode === "point" && (
            <div 
              className="absolute w-4 h-4 bg-primary rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none shadow-[0_0_10px_rgba(0,240,255,0.8)]"
              style={{
                left: `${point.x}%`,
                top: `${point.y}%`
              }}
            >
              <div className="absolute top-4 left-4 bg-primary text-black text-xs font-mono px-1 whitespace-nowrap">
                PT_01: {point.x.toFixed(1)}, {point.y.toFixed(1)}
              </div>
            </div>
          )}

          {/* Scanning Effect */}
          {isScanning && (
            <div className="absolute inset-0 bg-primary/10 z-10 animate-pulse pointer-events-none">
              <div className="absolute top-0 left-0 w-full h-1 bg-primary shadow-[0_0_20px_rgba(0,240,255,1)] animate-[scan_2s_ease-in-out_infinite]"></div>
            </div>
          )}

          {/* Result Overlay */}
          {result === "complete" && (
            <div className="absolute inset-0 z-20 mix-blend-screen pointer-events-none">
              {/* Dynamic Mask based on interaction */}
              {mode === "box" ? (
                <div 
                  className="absolute bg-primary/30 blur-md transition-all duration-1000"
                  style={{
                    left: `${box.x}%`,
                    top: `${box.y}%`,
                    width: `${box.w}%`,
                    height: `${box.h}%`
                  }}
                ></div>
              ) : (
                <div 
                  className="absolute bg-primary/40 blur-xl rounded-full transition-all duration-1000"
                  style={{
                    left: `${point.x - 10}%`,
                    top: `${point.y - 10}%`,
                    width: '20%',
                    height: '20%'
                  }}
                ></div>
              )}
            </div>
          )}

          {/* HUD Elements */}
          <div className="absolute top-4 left-4 text-xs font-mono text-primary/70 pointer-events-none">
            CAM: SAT-V2 <br />
            ZOOM: 12.4x
          </div>
          <div className="absolute bottom-4 right-4 text-xs font-mono text-primary/70 text-right pointer-events-none">
            <span className="block">TGT: {prompt.toUpperCase()}</span>
            <span className="block">CONF: {(threshold[0] * 100).toFixed(0)}%</span>
          </div>
          
          {/* Mode Switcher Overlay */}
          <div className="absolute top-4 right-4 flex flex-col items-end gap-2">
            <div className="flex gap-2">
              <button 
                onClick={() => setMode("box")}
                className={cn(
                  "px-2 py-1 text-xs font-mono border transition-colors",
                  mode === "box" ? "bg-primary text-black border-primary" : "bg-black/50 text-primary border-primary/50"
                )}
              >
                [BOX]
              </button>
              <button 
                onClick={() => setMode("point")}
                className={cn(
                  "px-2 py-1 text-xs font-mono border transition-colors",
                  mode === "point" ? "bg-primary text-black border-primary" : "bg-black/50 text-primary border-primary/50"
                )}
              >
                [POINT]
              </button>
            </div>
            
            <div className="bg-black/70 border border-primary/30 p-2 rounded text-[10px] font-mono text-primary/80 max-w-[200px]">
              <div className="flex items-start gap-2">
                <HelpCircle className="w-3 h-3 mt-0.5 shrink-0" />
                <span>
                  {mode === "box" 
                    ? "Click & Drag to define a Region of Interest (ROI). The AI will analyze patterns within this box."
                    : "Click anywhere to place a seed point. The AI will segment connected regions similar to this point."}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
