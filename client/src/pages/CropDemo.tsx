import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Satellite, Search, Leaf, Droplets } from "lucide-react";
import { cn } from "@/lib/utils";
import { semanticSearch } from "@/lib/gemini";

// Mock data for crop plots
const PLOTS = Array.from({ length: 12 }).map((_, i) => ({
  id: i,
  status: i % 3 === 0 ? "stressed" : i % 4 === 0 ? "disease" : "healthy",
  ndvi: 0.3 + Math.random() * 0.5,
  moisture: 20 + Math.random() * 60,
}));

export default function CropDemo() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<number[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async () => {
    if (!query) return;
    setIsSearching(true);

    try {
      const matches = await semanticSearch(query, PLOTS);
      setResults(matches);
    } catch (error) {
      console.error("Search failed:", error);
      // Fallback to mock search
      const q = query.toLowerCase();
      const mockMatches = PLOTS.filter(p => {
        if (q.includes("stress") || q.includes("drought") || q.includes("water")) return p.status === "stressed";
        if (q.includes("health") || q.includes("green")) return p.status === "healthy";
        if (q.includes("disease") || q.includes("yellow")) return p.status === "disease";
        return true;
      }).map(p => p.id);
      setResults(mockMatches);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-chart-3 flex items-center gap-3">
            <Satellite className="w-8 h-8" />
            CROP INTELLIGENCE
          </h1>
          <p className="text-muted-foreground font-mono text-sm mt-1">
            MODULE: RETRIEVAL // MODEL: CLIP EMBEDDINGS + NDVI
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-card border border-border rounded-sm">
          <div className="w-2 h-2 rounded-full bg-chart-3 animate-pulse"></div>
          <span className="text-xs font-mono text-muted-foreground">DATA FEED: LIVE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        {/* Search Panel */}
        <div className="lg:col-span-1 bg-card/50 border border-border p-6 flex flex-col gap-6">
          <div>
            <label className="text-xs font-mono text-chart-3 mb-2 block">SEMANTIC QUERY</label>
            <div className="relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                className="w-full bg-background border border-border px-4 py-3 pl-10 text-sm font-mono focus:border-chart-3 outline-none text-white"
                placeholder='e.g., "water stressed corn plots"'
              />
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {["water stress", "healthy vegetation", "yellowing leaves"].map((q) => (
                <button
                  key={q}
                  onClick={() => {
                    setQuery(q);
                    // Auto trigger search for better UX
                    setTimeout(() => document.getElementById("search-btn")?.click(), 0);
                  }}
                  className="text-xs px-2 py-1 border border-border hover:border-chart-3 hover:text-chart-3 transition-colors text-muted-foreground"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <Button
            id="search-btn"
            onClick={handleSearch}
            disabled={isSearching}
            className="w-full h-12 bg-chart-3 text-background font-display font-bold text-lg tracking-wide hover:bg-chart-3/90"
          >
            {isSearching ? "SEARCHING VECTOR DB..." : "RETRIEVE PLOTS"}
          </Button>

          <div className="mt-auto bg-background/50 p-4 border border-border">
            <h3 className="text-xs font-mono text-muted-foreground mb-3">FIELD METRICS</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-card border border-border">
                <div className="flex items-center gap-2 text-chart-3 mb-1">
                  <Leaf className="w-4 h-4" />
                  <span className="text-xs font-bold">AVG NDVI</span>
                </div>
                <div className="text-2xl font-mono text-white">0.68</div>
              </div>
              <div className="p-3 bg-card border border-border">
                <div className="flex items-center gap-2 text-blue-400 mb-1">
                  <Droplets className="w-4 h-4" />
                  <span className="text-xs font-bold">MOISTURE</span>
                </div>
                <div className="text-2xl font-mono text-white">42%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Grid View */}
        <div className="lg:col-span-2 bg-black/50 border border-border p-6 overflow-y-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {PLOTS.map((plot) => {
              const isMatch = results.includes(plot.id);
              const isDimmed = results.length > 0 && !isMatch;
              
              return (
                <div
                  key={plot.id}
                  className={cn(
                    "aspect-square relative group cursor-pointer transition-all duration-500",
                    isDimmed ? "opacity-20 grayscale" : "opacity-100",
                    isMatch ? "ring-2 ring-chart-3 scale-105 z-10" : "hover:ring-1 hover:ring-white/20"
                  )}
                >
                  {/* Placeholder for crop image - using colored blocks for demo */}
                  <div 
                    className={cn(
                      "w-full h-full",
                      plot.status === "healthy" ? "bg-green-900/40" : 
                      plot.status === "stressed" ? "bg-yellow-900/40" : "bg-red-900/40"
                    )}
                  >
                    {/* Simulated Satellite Texture */}
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-50"></div>
                    
                    {/* Status Indicator */}
                    <div className={cn(
                      "absolute top-2 right-2 w-2 h-2 rounded-full",
                      plot.status === "healthy" ? "bg-green-500" : 
                      plot.status === "stressed" ? "bg-yellow-500" : "bg-red-500"
                    )}></div>
                  </div>

                  {/* Data Overlay */}
                  <div className="absolute bottom-0 left-0 w-full p-2 bg-black/80 backdrop-blur-sm">
                    <div className="flex justify-between text-[10px] font-mono text-muted-foreground">
                      <span>ID: {plot.id.toString().padStart(3, '0')}</span>
                      <span>NDVI: {plot.ndvi.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
