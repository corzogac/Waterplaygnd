import { useEffect, useState } from "react";
import { Droplets } from "lucide-react";

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Hide splash screen after 2 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-sky-600 via-sky-700 to-sky-800 animate-fadeOut">
      <div className="text-center space-y-6 animate-pulse">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/30">
            <Droplets className="w-10 h-10 text-white" />
          </div>
        </div>
        
        {/* Title */}
        <div className="space-y-2">
          <h1 className="text-4xl font-display font-bold text-white tracking-wider">
            AI.WATER
          </h1>
          <p className="text-sm font-mono text-sky-100 uppercase tracking-widest">
            Pattern Recognition
          </p>
        </div>

        {/* Loading indicator */}
        <div className="flex justify-center gap-2 pt-4">
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
        </div>
      </div>
    </div>
  );
}
