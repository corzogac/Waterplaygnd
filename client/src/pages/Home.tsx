import { Link } from "wouter";
import { Activity, ArrowRight, Layers, Map, Satellite, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="flex flex-col gap-12">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10"></div>
          {/* Abstract satellite data visualization background */}
          <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-40"></div>
        </div>

        <div className="relative z-20 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-mono mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            SYSTEM ONLINE // IDWS 2025 WORKSHOP
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-6 text-white text-glow">
            FROM PATTERNS IN ML <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
              TO PATTERNS IN AI
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mb-8 leading-relaxed">
            Experience the transition from traditional machine learning to multimodal foundation models. 
            Deploy CLIP and LLMs to solve water sustainability challenges in real-time.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Link href="/demos/coastal">
              <button className="group relative px-6 py-3 bg-primary text-white font-bold font-display tracking-wide overflow-hidden rounded-sm shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
                <span className="relative z-10 flex items-center gap-2">
                  INITIALIZE DEMOS <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>
            </Link>
            <Link href="/resources">
              <button className="px-6 py-3 border border-primary/30 text-primary font-display tracking-wide hover:bg-primary/5 transition-colors rounded-sm bg-white/50 backdrop-blur-sm">
                ACCESS DOCUMENTATION
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Demo Modules Grid */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-display font-bold flex items-center gap-3">
            <Terminal className="w-6 h-6 text-primary" />
            ACTIVE MODULES
          </h2>
          <div className="h-px flex-1 bg-border ml-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-primary/50 w-1/3 animate-[shimmer_2s_infinite]"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Module 1: Coastal */}
          <Link href="/demos/coastal">
            <div className="group relative h-full orbital-border bg-card/50 hover:bg-card/80 transition-colors p-6 cursor-pointer overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                <Map className="w-12 h-12 text-primary" />
              </div>
              <div className="mb-4 text-xs font-mono text-primary/70">MODULE 01 // SEGMENTATION</div>
              <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-primary transition-colors">Coastal Erosion</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Text-prompted shoreline detection using CLIP-guided segmentation models.
              </p>
              <div className="mt-auto flex items-center text-xs font-mono text-muted-foreground group-hover:text-primary">
                STATUS: READY <span className="ml-auto">→</span>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-primary/0 group-hover:bg-primary/50 transition-colors"></div>
            </div>
          </Link>

          {/* Module 2: Flood */}
          <Link href="/demos/flood">
            <div className="group relative h-full orbital-border bg-card/50 hover:bg-card/80 transition-colors p-6 cursor-pointer overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                <Layers className="w-12 h-12 text-destructive" />
              </div>
              <div className="mb-4 text-xs font-mono text-destructive/70">MODULE 02 // CLASSIFICATION</div>
              <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-destructive transition-colors">Flood Scout</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Zero-shot flood recognition in urban environments using vision-language models.
              </p>
              <div className="mt-auto flex items-center text-xs font-mono text-muted-foreground group-hover:text-destructive">
                STATUS: READY <span className="ml-auto">→</span>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-destructive/0 group-hover:bg-destructive/50 transition-colors"></div>
            </div>
          </Link>

          {/* Module 3: Crops */}
          <Link href="/demos/crops">
            <div className="group relative h-full orbital-border bg-card/50 hover:bg-card/80 transition-colors p-6 cursor-pointer overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                <Satellite className="w-12 h-12 text-chart-3" />
              </div>
              <div className="mb-4 text-xs font-mono text-chart-3/70">MODULE 03 // RETRIEVAL</div>
              <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-chart-3 transition-colors">Crop Intelligence</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Semantic retrieval of water-stressed plots combining embeddings and vegetation indices.
              </p>
              <div className="mt-auto flex items-center text-xs font-mono text-muted-foreground group-hover:text-chart-3">
                STATUS: READY <span className="ml-auto">→</span>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-chart-3/0 group-hover:bg-chart-3/50 transition-colors"></div>
            </div>
          </Link>

          {/* Module 4: Membrane */}
          <Link href="/demos/membrane">
            <div className="group relative h-full orbital-border bg-card/50 hover:bg-card/80 transition-colors p-6 cursor-pointer overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                <Activity className="w-12 h-12 text-purple-400" />
              </div>
              <div className="mb-4 text-xs font-mono text-purple-400/70">MODULE 04 // DIAGNOSIS</div>
              <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-purple-400 transition-colors">Membrane Detective</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Vision-LLM diagnosis for fouling and scaling in desalination systems.
              </p>
              <div className="mt-auto flex items-center text-xs font-mono text-muted-foreground group-hover:text-purple-400">
                STATUS: READY <span className="ml-auto">→</span>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-purple-400/0 group-hover:bg-purple-400/50 transition-colors"></div>
            </div>
          </Link>
        </div>
      </section>

      {/* System Stats */}
      <section className="border-t border-border/50 pt-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="text-xs font-mono text-muted-foreground mb-1">MODEL ARCHITECTURE</div>
            <div className="text-xl font-display font-bold text-primary">CLIP ViT-L/14</div>
          </div>
          <div>
            <div className="text-xs font-mono text-muted-foreground mb-1">DATA SOURCES</div>
            <div className="text-xl font-display font-bold text-white">SENTINEL-2 / SOCIAL</div>
          </div>
          <div>
            <div className="text-xs font-mono text-muted-foreground mb-1">LATENCY</div>
            <div className="text-xl font-display font-bold text-chart-3">~45ms</div>
          </div>
          <div>
            <div className="text-xs font-mono text-muted-foreground mb-1">ACTIVE NODES</div>
            <div className="text-xl font-display font-bold text-white">4/4 ONLINE</div>
          </div>
        </div>
      </section>

      {/* About the Project */}
      <section className="border-t border-border/50 pt-12 pb-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-4 max-w-2xl">
            <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white">ABOUT THE PROJECT</h2>
            <p className="text-muted-foreground leading-relaxed">
              This workshop platform was developed to demonstrate the practical application of foundation models in the water sector. 
              It bridges the gap between academic research and operational utility management.
            </p>
            <div className="flex items-center gap-4 mt-2">
              <div className="flex flex-col">
                <span className="text-lg font-bold text-primary">Dr. Gerald Corzo</span>
                <span className="text-sm text-muted-foreground">Associate Professor, IHE Delft</span>
                <a 
                  href="https://www.linkedin.com/in/gcorzo/?originalSubdomain=nl" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-primary hover:underline mt-1 flex items-center gap-1"
                >
                  LINKEDIN PROFILE <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
          <div className="flex-shrink-0 bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
            <img 
              src="/images/ihe-logo.png" 
              alt="IHE Delft Institute for Water Education" 
              className="h-16 object-contain"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
