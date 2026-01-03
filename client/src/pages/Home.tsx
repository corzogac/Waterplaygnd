import { Link } from "wouter";
import { Activity, ArrowRight, Layers, Map, Satellite, Terminal, Droplets, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import Footer from "@/components/Footer";

export default function Home() {
  const [language, setLanguage] = useState<"EN" | "ES">("EN");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Top Navigation Bar */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sky-600 rounded-lg flex items-center justify-center">
              <Droplets className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-display font-bold text-slate-900">AI.WATER</h1>
              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Pattern Recognition</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm font-mono">
              <button
                onClick={() => setLanguage("EN")}
                className={cn(
                  "px-3 py-1 rounded transition-colors",
                  language === "EN" ? "bg-sky-600 text-white" : "text-slate-600 hover:bg-slate-100"
                )}
              >
                EN
              </button>
              <span className="text-slate-300">|</span>
              <Link href="/es">
                <span className="px-3 py-1 rounded text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer inline-block">
                  ES
                </span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 container mx-auto px-4">
        {/* Hero Section */}
        <section className="relative py-12 md:py-20 overflow-hidden">
          <div className="relative z-20 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sky-200 bg-sky-50 text-sky-700 text-xs font-mono mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-600 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-600"></span>
              </span>
              SYSTEM ONLINE // DEMONSTRATION PLATFORM
            </div>
            
            <h1 className="text-4xl md:text-6xl font-display font-bold text-slate-900 mb-6 leading-tight">
              MULTIMODAL AI FOR WATER SUSTAINABILITY
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Experience the transition from traditional machine learning to multimodal foundation models. 
              Deploy CLIP and LLMs to solve water sustainability challenges in real-time.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link href="/demos/coastal">
                <div className="group relative px-6 py-3 bg-sky-600 text-white font-bold font-display tracking-wide overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all cursor-pointer">
                  <span className="relative z-10 flex items-center gap-2">
                    INITIALIZE DEMOS <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
              <Link href="/resources">
                <div className="px-6 py-3 border-2 border-sky-600 text-sky-600 font-display tracking-wide hover:bg-sky-50 transition-colors rounded-lg cursor-pointer">
                  ACCESS DOCUMENTATION
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Demo Modules Grid */}
        <section className="py-12">
          <div className="mb-8">
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-2">ACTIVE MODULES</h2>
            <p className="text-slate-600">Four demonstration modules showcasing AI-powered water analysis</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Module 1: Coastal */}
            <Link href="/demos/coastal">
              <div className="group relative h-full bg-white hover:bg-slate-50 transition-colors p-6 cursor-pointer overflow-hidden border-2 border-slate-200 hover:border-sky-600 rounded-xl">
                <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                  <Map className="w-12 h-12 text-sky-600" />
                </div>
                <div className="mb-4 text-xs font-mono text-sky-600 uppercase">Module 01 // Segmentation</div>
                <h3 className="text-2xl font-display font-bold mb-2 text-slate-900 group-hover:text-sky-600 transition-colors">Coastal Erosion</h3>
                <p className="text-slate-600 text-sm mb-6">
                  Text-prompted shoreline detection using CLIP-guided segmentation models.
                </p>
                <div className="mt-auto flex items-center text-xs font-mono text-slate-500 group-hover:text-sky-600">
                  STATUS: READY <span className="ml-auto">→</span>
                </div>
              </div>
            </Link>

            {/* Module 2: Flood */}
            <Link href="/demos/flood">
              <div className="group relative h-full bg-white hover:bg-slate-50 transition-colors p-6 cursor-pointer overflow-hidden border-2 border-slate-200 hover:border-red-500 rounded-xl">
                <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                  <Layers className="w-12 h-12 text-red-500" />
                </div>
                <div className="mb-4 text-xs font-mono text-red-500 uppercase">Module 02 // Classification</div>
                <h3 className="text-2xl font-display font-bold mb-2 text-slate-900 group-hover:text-red-500 transition-colors">Flood Scout</h3>
                <p className="text-slate-600 text-sm mb-6">
                  Zero-shot flood severity assessment through multimodal image analysis.
                </p>
                <div className="mt-auto flex items-center text-xs font-mono text-slate-500 group-hover:text-red-500">
                  STATUS: READY <span className="ml-auto">→</span>
                </div>
              </div>
            </Link>

            {/* Module 3: Crop */}
            <Link href="/demos/crops">
              <div className="group relative h-full bg-white hover:bg-slate-50 transition-colors p-6 cursor-pointer overflow-hidden border-2 border-slate-200 hover:border-green-600 rounded-xl">
                <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                  <Satellite className="w-12 h-12 text-green-600" />
                </div>
                <div className="mb-4 text-xs font-mono text-green-600 uppercase">Module 03 // Detection</div>
                <h3 className="text-2xl font-display font-bold mb-2 text-slate-900 group-hover:text-green-600 transition-colors">Crop Intelligence</h3>
                <p className="text-slate-600 text-sm mb-6">
                  Agricultural stress detection combining satellite imagery and foundation models.
                </p>
                <div className="mt-auto flex items-center text-xs font-mono text-slate-500 group-hover:text-green-600">
                  STATUS: READY <span className="ml-auto">→</span>
                </div>
              </div>
            </Link>

            {/* Module 4: Membrane */}
            <Link href="/demos/membrane">
              <div className="group relative h-full bg-white hover:bg-slate-50 transition-colors p-6 cursor-pointer overflow-hidden border-2 border-slate-200 hover:border-purple-600 rounded-xl">
                <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                  <Activity className="w-12 h-12 text-purple-600" />
                </div>
                <div className="mb-4 text-xs font-mono text-purple-600 uppercase">Module 04 // Diagnostics</div>
                <h3 className="text-2xl font-display font-bold mb-2 text-slate-900 group-hover:text-purple-600 transition-colors">Membrane Detective</h3>
                <p className="text-slate-600 text-sm mb-6">
                  Visual inspection and fouling diagnosis for water treatment membranes.
                </p>
                <div className="mt-auto flex items-center text-xs font-mono text-slate-500 group-hover:text-purple-600">
                  STATUS: READY <span className="ml-auto">→</span>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* About Section */}
        <section className="border-t border-slate-200 pt-12 pb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex flex-col gap-4 max-w-2xl">
              <h2 className="text-2xl font-display font-bold text-slate-900">ABOUT THE PROJECT</h2>
              <p className="text-slate-600 leading-relaxed">
                This demonstration platform showcases the practical application of foundation models in the water sector. 
                It bridges the gap between academic research and operational utility management.
              </p>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex flex-col">
                  <span className="text-lg font-bold text-sky-600">Dr. Gerald Corzo</span>
                  <span className="text-sm text-slate-600">Associate Professor, IHE Delft</span>
                  <a 
                    href="https://www.linkedin.com/in/gcorzo/?originalSubdomain=nl" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-sky-600 hover:underline mt-1 flex items-center gap-1"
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
      </main>

      <Footer />
    </div>
  );
}
