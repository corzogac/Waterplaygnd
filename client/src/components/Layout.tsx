import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Activity, Layers, Map, BookOpen, Menu, X, Satellite, Droplets, Home, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import MobileNav from "./MobileNav";
import Footer from "./Footer";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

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
    { path: "/about", label: "About", icon: Activity },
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
            mobile && "py-4 text-base px-4",
            isSidebarCollapsed && !mobile && "justify-center px-2"
          )}
          onClick={() => mobile && setIsMobileMenuOpen(false)}
          title={isSidebarCollapsed && !mobile ? item.label : undefined}
        >
          <item.icon className={cn("w-4 h-4 transition-colors", isActive ? "text-primary" : "text-muted-foreground group-hover:text-primary")} />
          {(!isSidebarCollapsed || mobile) && <span className="font-display tracking-wide">{item.label}</span>}
          {isActive && !isSidebarCollapsed && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />}
        </div>
      </Link>
    );
  };

  return (
    <div className="min-h-screen flex bg-background text-foreground font-sans selection:bg-primary/30">
      {/* Sidebar Navigation (Desktop) */}
      <aside className={cn(
        "hidden md:flex flex-col border-r border-border/40 bg-background/95 backdrop-blur-md fixed h-full z-50 transition-all duration-300",
        isSidebarCollapsed ? "w-16" : "w-64"
      )}>
        <div className="h-20 flex items-center justify-between px-3 border-b border-border/40">
          {!isSidebarCollapsed && <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 border border-primary flex items-center justify-center rounded-sm">
              <Satellite className="w-6 h-6 text-primary" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl tracking-widest uppercase leading-none text-slate-900 dark:text-white">AI.Water</span>
              <span className="text-[10px] font-mono text-muted-foreground tracking-wider">PATTERN RECOGNITION</span>
            </div>
          </div>}
          {isSidebarCollapsed && (
            <div className="w-10 h-10 bg-primary/10 border border-primary flex items-center justify-center rounded-sm mx-auto">
              <Satellite className="w-6 h-6 text-primary" />
            </div>
          )}
          {!isSidebarCollapsed && <div className="flex items-center gap-2">
            <Link href="/">
              <span className={cn("text-xs font-bold px-2 py-1 rounded hover:bg-primary/10 transition-colors cursor-pointer", location === "/" ? "text-primary" : "text-muted-foreground")}>EN</span>
            </Link>
            <span className="text-muted-foreground/30">|</span>
            <Link href="/es">
              <span className={cn("text-xs font-bold px-2 py-1 rounded hover:bg-primary/10 transition-colors cursor-pointer", location === "/es" ? "text-primary" : "text-muted-foreground")}>ES</span>
            </Link>
          </div>}
        </div>
        
        {/* Collapse Toggle Button */}
        <button
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          className="absolute -right-3 top-24 w-6 h-6 bg-primary border border-border rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors shadow-md"
          title={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isSidebarCollapsed ? (
            <ChevronRight className="w-4 h-4 text-white" />
          ) : (
            <ChevronLeft className="w-4 h-4 text-white" />
          )}
        </button>

        <nav className="flex-1 py-6 px-4 space-y-6 overflow-y-auto">
          {/* Main Section */}
          <div className="space-y-1">
            {mainNav.map((item) => <NavItem key={item.path} item={item} />)}
          </div>

          {/* Demos Section */}
          <div className="space-y-1">
            {!isSidebarCollapsed && (
              <div className="px-3 text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-2">
                Active Modules
              </div>
            )}
            {demoNav.map((item) => <NavItem key={item.path} item={item} />)}
          </div>

          {/* Resources Section */}
          <div className="space-y-1">
            {!isSidebarCollapsed && (
              <div className="px-3 text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-2">
                Knowledge Base
              </div>
            )}
            {resourceNav.map((item) => <NavItem key={item.path} item={item} />)}
          </div>
        </nav>

        {!isSidebarCollapsed && (
          <div className="p-4 border-t border-border/40">
            <div className="bg-card/50 rounded-lg p-4 border border-border/50">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-xs font-mono text-muted-foreground">SYSTEM STATUS: ONLINE</span>
              </div>
              <div className="text-[10px] text-muted-foreground font-mono space-y-1">
                <div>LAT: 52.0116° N</div>
                <div>LON: 4.3571° E</div>
                <div className="pt-2 border-t border-border/30 mt-2">
                  <div className="text-[9px] text-muted-foreground/70">VERSION</div>
                  <div className="text-[10px] text-primary/80">v2.0 • 2026-01-03</div>
                </div>
              </div>
            </div>
          </div>
        )}
        {isSidebarCollapsed && (
          <div className="p-2 border-t border-border/40 flex justify-center">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          </div>
        )}
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-md h-12 flex items-center px-3 gap-2">
        <div className="flex items-center gap-1.5">
          <div className="w-6 h-6 bg-primary/10 border border-primary flex items-center justify-center rounded-sm">
            <Satellite className="w-4 h-4 text-primary" />
          </div>
          <span className="font-display font-bold text-sm tracking-widest uppercase text-slate-900 dark:text-white">AI.Water</span>
        </div>
        <div className="flex items-center gap-1.5 ml-auto">
            <Link href="/">
              <span className={cn("text-xs font-bold px-2 py-1 rounded hover:bg-primary/10 transition-colors cursor-pointer", location === "/" ? "text-primary" : "text-muted-foreground")}>EN</span>
            </Link>
            <span className="text-muted-foreground/30">|</span>
            <Link href="/es">
              <span className={cn("text-xs font-bold px-2 py-1 rounded hover:bg-primary/10 transition-colors cursor-pointer", location === "/es" ? "text-primary" : "text-muted-foreground")}>ES</span>
            </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <main className={cn(
        "flex-1 flex flex-col min-h-screen relative transition-all duration-300 pb-16 md:pb-0",
        isSidebarCollapsed ? "md:pl-16" : "md:pl-64"
      )}>
        <div className="relative z-10 flex-1 p-2 md:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileNav />
      
      {/* Footer */}
      <Footer />
    </div>
  );
}
