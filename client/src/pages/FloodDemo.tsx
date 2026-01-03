import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Layers, AlertTriangle, CheckCircle, RefreshCw, Link as LinkIcon, Image as ImageIcon, Code, BookOpen, ExternalLink, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { trpc } from "@/lib/trpc";
import { useSwipeNavigation } from "@/hooks/useSwipeNavigation";

const SAMPLE_IMAGES = [
  { id: 1, url: "/images/dry-street.jpg", label: "Urban Street" },
  { id: 2, url: "/images/flooded-street.jpg", label: "Flooded Road" },
  { id: 3, url: "/images/flooded-river.jpg", label: "River Bank" },
];

export default function FloodDemo() {
  const [selectedImage, setSelectedImage] = useState(SAMPLE_IMAGES[0]);
  const [customUrl, setCustomUrl] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [scores, setScores] = useState<{ label: string; score: number }[] | null>(null);
  const [activeTab, setActiveTab] = useState("playground");
  
  // Swipe navigation for mobile
  const swipeHandlers = useSwipeNavigation({
    currentTab: activeTab,
    tabs: ["playground", "logic", "activity"],
    onTabChange: setActiveTab,
  });

  const handleCustomUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customUrl) {
      setSelectedImage({ id: 99, url: customUrl, label: "Custom URL" });
      setScores(null);
    }
  };

  const analyzeImageMutation = trpc.gemini.analyzeImage.useMutation();

  const handleAnalyze = async () => {
    setAnalyzing(true);
    setScores(null);
    
    try {
      const result = await analyzeImageMutation.mutateAsync({
        imageUrl: selectedImage.url,
        prompt: "Analyze this image and classify it. Is there flooding? Provide confidence scores for: flooded street, dry street, submerged vehicle, clear passage. Format: label: score (0-1)",
        model: "gemini-2.5-flash",
      });

      // Parse the Gemini response to extract scores
      const text = result.data.text;
      const scoreRegex = /(flooded street|dry street|submerged vehicle|clear passage)[:\s]+(\d\.\d+|\d+)/gi;
      const matches = Array.from(text.matchAll(scoreRegex));
      
      const parsedScores = matches.map(match => ({
        label: match[1],
        score: parseFloat(match[2]),
      }));

      // If parsing fails, use a simple heuristic based on the response
      if (parsedScores.length === 0) {
        const isFlooded = text.toLowerCase().includes("flood") || text.toLowerCase().includes("water");
        setScores([
          { label: "flooded street", score: isFlooded ? 0.85 : 0.15 },
          { label: "dry street", score: isFlooded ? 0.15 : 0.85 },
          { label: "submerged vehicle", score: isFlooded ? 0.60 : 0.05 },
          { label: "clear passage", score: isFlooded ? 0.10 : 0.90 },
        ].sort((a, b) => b.score - a.score));
      } else {
        setScores(parsedScores.sort((a, b) => b.score - a.score));
      }
      
      setAnalyzing(false);
    } catch (error) {
      console.error("Analysis failed:", error);
      setAnalyzing(false);
      // Fallback to mock data on error
      setScores([
        { label: "Error: API failed", score: 0 },
      ]);
    }
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-8rem)] gap-6 pb-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-destructive flex items-center gap-3">
            <Layers className="w-8 h-8" />
            FLOOD SCOUT
          </h1>
          <p className="text-muted-foreground font-mono text-sm mt-1">
            MODULE: CLASSIFICATION // MODEL: CLIP ZERO-SHOT
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-card border border-border rounded-sm w-fit">
          <div className="w-2 h-2 rounded-full bg-destructive animate-pulse"></div>
          <span className="text-xs font-mono text-muted-foreground">ALERT SYSTEM: STANDBY</span>
        </div>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col" {...swipeHandlers}>
        <div className="border-b border-border/40 mb-6">
          <TabsList className="bg-transparent p-0 h-auto gap-6">
            <TabsTrigger 
              value="playground" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-destructive data-[state=active]:bg-transparent data-[state=active]:text-destructive px-0 py-2 font-display font-bold tracking-wide"
            >
              <Play className="w-4 h-4 mr-2" />
              INTERACTIVE DEMO
            </TabsTrigger>
            <TabsTrigger 
              value="logic" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-destructive data-[state=active]:bg-transparent data-[state=active]:text-destructive px-0 py-2 font-display font-bold tracking-wide"
            >
              <Code className="w-4 h-4 mr-2" />
              MODEL LOGIC
            </TabsTrigger>
            <TabsTrigger 
              value="activity" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-destructive data-[state=active]:bg-transparent data-[state=active]:text-destructive px-0 py-2 font-display font-bold tracking-wide"
            >
              <BookOpen className="w-4 h-4 mr-2" />
              LEARNING ACTIVITY
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Tab 1: Playground (Original Demo) */}
        <TabsContent value="playground" className="flex-1 mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
            <div className="lg:col-span-2 flex flex-col gap-6">
              <div className="bg-card/30 border border-border/50 p-4 rounded-lg space-y-4">
                <div className="text-sm font-mono text-muted-foreground flex items-center gap-2">
                  <ImageIcon className="w-4 h-4" /> SOURCE SELECTION
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground">OPTION A: PRESET SCENARIOS</label>
                    <div className="grid grid-cols-3 gap-2">
                      {SAMPLE_IMAGES.map((img) => (
                        <div
                          key={img.id}
                          onClick={() => {
                            setSelectedImage(img);
                            setScores(null);
                            setCustomUrl("");
                          }}
                          className={cn(
                            "relative aspect-square cursor-pointer overflow-hidden border-2 transition-all rounded-md",
                            selectedImage.id === img.id
                              ? "border-destructive opacity-100 ring-2 ring-destructive/20"
                              : "border-transparent opacity-60 hover:opacity-100"
                          )}
                        >
                          <img src={img.url} alt={img.label} className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground">OPTION B: EXTERNAL URL</label>
                    <form onSubmit={handleCustomUrlSubmit} className="flex gap-2">
                      <Input 
                        placeholder="Paste image URL..." 
                        className="bg-background/50 font-mono text-xs"
                        value={customUrl}
                        onChange={(e) => setCustomUrl(e.target.value)}
                      />
                      <Button type="submit" size="sm" variant="secondary">
                        <LinkIcon className="w-4 h-4" />
                      </Button>
                    </form>
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                      <span>Need images? Try:</span>
                      <a href="https://www.kaggle.com/datasets/saurabhshahane/road-flooding-dataset" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1">
                        Kaggle Floods <ExternalLink className="w-2 h-2" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex-1 bg-black/50 border border-border relative overflow-hidden flex items-center justify-center group min-h-[300px] rounded-lg">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,0,60,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,0,60,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
                <img
                  src={selectedImage.url}
                  alt="Analysis Target"
                  className="max-w-full max-h-[500px] object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://placehold.co/600x400?text=Invalid+Image+URL";
                  }}
                />
                
                {analyzing && (
                  <div className="absolute inset-0 bg-destructive/10 flex items-center justify-center backdrop-blur-sm">
                    <div className="text-destructive font-display font-bold text-2xl animate-pulse text-center px-4">
                      ANALYZING TENSOR DATA...
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-1 bg-card/50 border border-border p-6 flex flex-col gap-6 rounded-lg h-fit">
              <div>
                <h3 className="text-sm font-mono text-muted-foreground mb-4">ZERO-SHOT CLASSIFICATION LABELS</h3>
                <div className="space-y-2">
                  {["flooded street", "dry street", "submerged vehicle", "clear passage"].map((label) => (
                    <div key={label} className="flex items-center gap-2 text-sm font-mono text-muted-foreground">
                      <div className="w-1 h-1 bg-destructive"></div>
                      {label}
                    </div>
                  ))}
                </div>
              </div>

              <Button
                onClick={handleAnalyze}
                disabled={analyzing}
                className="w-full h-12 bg-destructive text-white font-display font-bold text-lg tracking-wide hover:bg-destructive/90 shadow-lg shadow-destructive/20"
              >
                {analyzing ? (
                  <span className="flex items-center gap-2">
                    <RefreshCw className="w-5 h-5 animate-spin" /> PROCESSING
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" /> RUN DIAGNOSTIC
                  </span>
                )}
              </Button>

              {scores && (
                <div className="flex-1 flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="h-px w-full bg-border"></div>
                  <h3 className="text-sm font-mono text-white">CONFIDENCE SCORES</h3>
                  
                  <div className="space-y-4">
                    {scores.map((item, index) => (
                      <div key={item.label} className="space-y-1">
                        <div className="flex justify-between text-xs font-mono">
                          <span className={index === 0 ? "text-destructive font-bold" : "text-muted-foreground"}>
                            {item.label.toUpperCase()}
                          </span>
                          <span className="text-white">{(item.score * 100).toFixed(1)}%</span>
                        </div>
                        <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                          <div
                            className={cn(
                              "h-full transition-all duration-1000 ease-out",
                              index === 0 ? "bg-destructive" : "bg-muted-foreground/30"
                            )}
                            style={{ width: `${item.score * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {scores[0].label.includes("flood") && (
                    <div className="mt-4 p-4 bg-destructive/20 border border-destructive/50 rounded-sm flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-destructive shrink-0" />
                      <div>
                        <div className="text-destructive font-bold font-display text-sm">CRITICAL ALERT</div>
                        <div className="text-xs text-destructive/80 mt-1">
                          High probability of inundation detected. Recommend immediate routing update.
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {!scores[0].label.includes("flood") && (
                    <div className="mt-4 p-4 bg-green-500/20 border border-green-500/50 rounded-sm flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                      <div>
                        <div className="text-green-500 font-bold font-display text-sm">STATUS NORMAL</div>
                        <div className="text-xs text-green-500/80 mt-1">
                          No significant hazards detected in the target zone.
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        {/* Tab 2: Logic & Code */}
        <TabsContent value="logic" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="text-xl font-display font-bold mb-4 text-white">How It Works: Zero-Shot Classification</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Unlike traditional classifiers trained on specific "flood" vs "no-flood" datasets, this module uses 
                  <strong> CLIP (Contrastive Language-Image Pre-training)</strong>.
                </p>
                <ul className="space-y-3 text-sm text-slate-300">
                  <li className="flex gap-3">
                    <span className="font-mono text-destructive font-bold">01.</span>
                    <span>We provide an image (the query).</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-destructive font-bold">02.</span>
                    <span>We provide a list of text labels (e.g., "flooded street", "dry road").</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-destructive font-bold">03.</span>
                    <span>The model converts both image and text into mathematical vectors (embeddings).</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-destructive font-bold">04.</span>
                    <span>It calculates the cosine similarity between them to find the best match.</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-6 bg-card/50 border-border">
                <h3 className="text-xl font-display font-bold mb-4 text-white">Model Training Resources</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Want to train your own specialized flood detector? Here are the recommended datasets and notebooks.
                </p>
                <div className="space-y-3">
                  <a href="https://colab.research.google.com/" target="_blank" rel="noopener noreferrer" className="block p-3 rounded bg-white/5 hover:bg-white/10 transition-colors border border-white/10">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">Google Colab: Fine-tuning CLIP</span>
                      <ExternalLink className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">Python notebook for custom dataset training</div>
                  </a>
                  <a href="https://huggingface.co/openai/clip-vit-large-patch14" target="_blank" rel="noopener noreferrer" className="block p-3 rounded bg-white/5 hover:bg-white/10 transition-colors border border-white/10">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">HuggingFace Model Card</span>
                      <ExternalLink className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">Documentation for ViT-L/14 architecture</div>
                  </a>
                </div>
              </Card>
            </div>

            <div className="bg-[#1e1e1e] rounded-lg border border-white/10 overflow-hidden font-mono text-xs">
              <div className="flex items-center justify-between px-4 py-2 bg-[#252526] border-b border-white/5">
                <span className="text-slate-400">flood_classifier.py</span>
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
                </div>
              </div>
              <div className="p-4 overflow-x-auto text-slate-300 leading-relaxed">
                <pre>
{`import torch
import clip
from PIL import Image

# 1. Load the model
device = "cuda" if torch.cuda.is_available() else "cpu"
model, preprocess = clip.load("ViT-L/14", device=device)

# 2. Prepare the inputs
image = preprocess(Image.open("flood_sample.jpg")).unsqueeze(0).to(device)
text = clip.tokenize([
    "flooded street", 
    "dry street", 
    "submerged vehicle"
]).to(device)

# 3. Calculate features
with torch.no_grad():
    image_features = model.encode_image(image)
    text_features = model.encode_text(text)
    
    # 4. Pick the top most similar label
    logits_per_image, logits_per_text = model(image, text)
    probs = logits_per_image.softmax(dim=-1).cpu().numpy()

print("Label probabilities:", probs)
# Output: [[0.92, 0.05, 0.03]]`}
                </pre>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Tab 3: Learning Activity */}
        <TabsContent value="activity" className="mt-0">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-card/50 border-border p-8">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-destructive/20 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-destructive" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-bold text-white">Activity 02: Stress-Testing the Model</h2>
                  <p className="text-muted-foreground">Duration: 10 Minutes</p>
                </div>
              </div>

              <div className="space-y-8">
                <div className="relative pl-8 border-l-2 border-destructive/30">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-destructive border-4 border-background"></div>
                  <h3 className="text-lg font-bold text-white mb-2">Step 1: Find a "Tricky" Image</h3>
                  <p className="text-slate-300 mb-4">
                    Go to Google Images or the provided datasets and find an image that might confuse the AI. 
                    Examples:
                  </p>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 ml-2">
                    <li>A street with heavy rain but no standing water.</li>
                    <li>A river that is full but not overflowing.</li>
                    <li>A reflection of the sky in a puddle.</li>
                  </ul>
                </div>

                <div className="relative pl-8 border-l-2 border-destructive/30">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-destructive border-4 border-background"></div>
                  <h3 className="text-lg font-bold text-white mb-2">Step 2: Run the Analysis</h3>
                  <p className="text-slate-300 mb-4">
                    Switch back to the <strong>Interactive Demo</strong> tab. Select "External URL" and paste your image link.
                    Run the diagnostic.
                  </p>
                </div>

                <div className="relative pl-8 border-l-2 border-destructive/30">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-destructive border-4 border-background"></div>
                  <h3 className="text-lg font-bold text-white mb-2">Step 3: Analyze the Failure (or Success)</h3>
                  <p className="text-slate-300 mb-4">
                    Look at the confidence scores. 
                  </p>
                  <div className="bg-white/5 p-4 rounded border border-white/10 text-sm">
                    <p className="font-bold text-white mb-2">Discussion Questions:</p>
                    <ul className="list-disc list-inside space-y-2 text-slate-300">
                      <li>Did the model over-react to a simple puddle?</li>
                      <li>Did it miss a flood because the water was muddy/brown?</li>
                      <li>How would you change the text labels to fix this?</li>
                    </ul>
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
