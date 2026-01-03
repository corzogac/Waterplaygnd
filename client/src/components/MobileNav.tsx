import { useLocation, Link } from "wouter";
import { Home, Waves, Umbrella, Sprout, Microscope, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

export default function MobileNav() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/demos/coastal", icon: Waves, label: "Coastal" },
    { path: "/demos/flood", icon: Umbrella, label: "Flood" },
    { path: "/demos/crops", icon: Sprout, label: "Crop" },
    { path: "/demos/membrane", icon: Microscope, label: "Membrane" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-950 border-t border-slate-800 z-50 md:hidden pb-safe">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = location === item.path;
          return (
            <Link key={item.path} href={item.path}>
              <a className={cn(
                "flex flex-col items-center justify-center w-full h-full gap-1 transition-colors",
                isActive ? "text-cyan-400" : "text-slate-500 hover:text-slate-300"
              )}>
                <item.icon className={cn("w-5 h-5", isActive && "fill-current/20")} />
                <span className="text-[10px] font-medium">{item.label}</span>
              </a>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
