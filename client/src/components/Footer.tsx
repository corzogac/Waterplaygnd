import { Linkedin, Github } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background/95 backdrop-blur-sm mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Left: Platform Info */}
          <div className="space-y-2">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-foreground">
              AI.WATER Platform
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Demonstrating multimodal AI applications for water resource management and sustainability challenges.
            </p>
          </div>

          {/* Center: Quick Links */}
          <div className="space-y-2">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-foreground">
              Resources
            </h3>
            <div className="flex flex-col gap-1 text-xs">
              <Link href="/about">
                <span className="text-muted-foreground hover:text-primary cursor-pointer transition-colors">
                  About the Project
                </span>
              </Link>
              <Link href="/resources">
                <span className="text-muted-foreground hover:text-primary cursor-pointer transition-colors">
                  Documentation
                </span>
              </Link>
              <a
                href="https://github.com/corzogac/Waterplaygnd"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
              >
                GitHub Repository
                <Github className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Right: Credits */}
          <div className="space-y-2">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-foreground">
              Developed By
            </h3>
            <div className="space-y-1">
              <a
                href="https://www.linkedin.com/in/gcorzo?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-1.5"
              >
                Dr. Gerald Corzo
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <p className="text-xs text-muted-foreground">
                Associate Professor, IHE Delft
              </p>
              <p className="text-xs text-muted-foreground">
                Hydroinformatics & Machine Learning
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} AI.WATER Platform • IHE Delft Institute for Water Education
          </p>
          <div className="flex items-center gap-4">
            <span className="text-amber-600/80">
              Educational & Research Use
            </span>
            <Link href="/about">
              <span className="hover:text-primary underline cursor-pointer transition-colors">
                View Disclaimer
              </span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
