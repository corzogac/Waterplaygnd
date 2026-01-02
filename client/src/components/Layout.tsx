import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Activity, Layers, Map, BookOpen, Menu, X, Satellite, Droplets, Home } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const mainNav = [
    { path: "/", label: "Mission Control", icon: Home },
  ];

  const demoNav = [
    { path: "/demos/coastal", label: "Coastal Erosion", icon: Map },
    { path: "/demos/flood", label: "Flood Scout", icon: Layers },
    { path: "/demos/crops", label: "Crop Intelligence", icon: Satellite },
    { path: "/demos/membrane", label: "Membrane Detective", icon: Droplets },
  ];

  const resourceNav = [
    { path: "/resources", label: "Resources", icon: BookOpen },
  ];

  const NavItem = ({ item, mobile = false }: { item: any, mobile?: boolean }) => {
    const isActive = location === item.path;
    return (
      <Link href={item.path}>
        <div
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-all duration-200 cursor-pointer group",
            isActive
              ? "bg-primary/10 text-primary border border-primary/20 shadow-sm"
              : "text-muted-foreground hover:text-foreground hover:bg-primary/5 border border-transparent",
            mobile && "py-4 text-base px-4"
          )}
          onClick={() => mobile && setIsMobileMenuOpen(false)}
        >
          <item.icon className={cn("w-4 h-4 transition-colors", isActive ? "text-primary" : "text-muted-foreground group-hover:text-primary")} />
          <span className="font-display tracking-wide">{item.label}</span>
          {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />}
        </div>
      </Link>
    );
  };

  return (
    <div className="min-h-screen flex bg-background text-foreground font-sans selection:bg-primary/30">
      {/* Sidebar Navigation (Desktop) */}
      <aside className="hidden md:flex flex-col w-64 border-r border-border/40 bg-background/95 backdrop-blur-md fixed h-full z-50">
        <div className="h-20 flex items-center justify-between px-6 border-b border-border/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 border border-primary flex items-center justify-center rounded-sm">
              <Satellite className="w-6 h-6 text-primary" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl tracking-widest uppercase leading-none text-slate-900 dark:text-white">AI.Water</span>
              <span className="text-[10px] font-mono text-muted-foreground tracking-wider">PATTERN RECOGNITION</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/">
              <button className={cn("text-xs font-bold px-2 py-1 rounded hover:bg-primary/10 transition-colors", location === "/" ? "text-primary" : "text-muted-foreground")}>EN</button>
            </Link>
            <span className="text-muted-foreground/30">|</span>
            <Link href="/es">
              <button className={cn("text-xs font-bold px-2 py-1 rounded hover:bg-primary/10 transition-colors", location === "/es" ? "text-primary" : "text-muted-foreground")}>ES</button>
            </Link>
          </div>
        </div>

        <nav className="flex-1 py-6 px-4 space-y-6 overflow-y-auto">
          {/* Main Section */}
          <div className="space-y-1">
            {mainNav.map((item) => <NavItem key={item.path} item={item} />)}
          </div>

          {/* Demos Section */}
          <div className="space-y-1">
            <div className="px-3 text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-2">
              Active Modules
            </div>
            {demoNav.map((item) => <NavItem key={item.path} item={item} />)}
          </div>

          {/* Resources Section */}
          <div className="space-y-1">
            <div className="px-3 text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-2">
              Knowledge Base
            </div>
            {resourceNav.map((item) => <NavItem key={item.path} item={item} />)}
          </div>
        </nav>

        <div className="p-4 border-t border-border/40">
          <div className="bg-card/50 rounded-lg p-4 border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-xs font-mono text-muted-foreground">SYSTEM STATUS: ONLINE</span>
            </div>
            <div className="text-[10px] text-muted-foreground font-mono">
              LAT: 52.0116° N <br />
              LON: 4.3571° E
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-md h-16 flex items-center px-4 gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary/10 border border-primary flex items-center justify-center rounded-sm">
            <Satellite className="w-5 h-5 text-primary" />
          </div>
          <span className="font-display font-bold text-lg tracking-widest uppercase text-slate-900 dark:text-white">AI.Water</span>
        </div>
        <div className="flex items-center gap-2 ml-auto mr-2">
            <Link href="/">
              <button className={cn("text-xs font-bold px-2 py-1 rounded hover:bg-primary/10 transition-colors", location === "/" ? "text-primary" : "text-muted-foreground")}>EN</button>
            </Link>
            <span className="text-muted-foreground/30">|</span>
            <Link href="/es">
              <button className={cn("text-xs font-bold px-2 py-1 rounded hover:bg-primary/10 transition-colors", location === "/es" ? "text-primary" : "text-muted-foreground")}>ES</button>
            </Link>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-background/95 backdrop-blur-xl pt-20 px-4 overflow-y-auto pb-10">
          <nav className="flex flex-col gap-6">
            <div className="space-y-1">
              {mainNav.map((item) => <NavItem key={item.path} item={item} mobile />)}
            </div>
            
            <div className="space-y-1">
              <div className="px-4 text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2">
                Modules
              </div>
              {demoNav.map((item) => <NavItem key={item.path} item={item} mobile />)}
            </div>

            <div className="space-y-1">
              <div className="px-4 text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2">
                Knowledge
              </div>
              {resourceNav.map((item) => <NavItem key={item.path} item={item} mobile />)}
            </div>
          </nav>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-screen md:pl-64 relative transition-all duration-300">
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20 z-0">
          <div className="absolute top-0 left-8 w-px h-full bg-border"></div>
          <div className="absolute top-0 right-8 w-px h-full bg-border"></div>
          <div className="absolute top-8 left-0 w-full h-px bg-border"></div>
          <div className="absolute bottom-8 left-0 w-full h-px bg-border"></div>
        </div>
        
        <div className="relative z-10 flex-1 p-4 md:p-8 lg:p-12 max-w-7xl mx-auto w-full">
          {children}
        </div>

        {/* Footer (Mobile Only) */}
        <footer className="md:hidden border-t border-border/40 bg-background/50 py-6 px-4 text-center text-xs text-muted-foreground font-mono">
          SYS.VER.2.0.4 | IHE DELFT
        </footer>
      </main>
    </div>
  );
}
