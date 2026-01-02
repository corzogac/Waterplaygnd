import { BookOpen, FileText, Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const RESOURCES = [
  {
    category: "Foundation Models",
    items: [
      { title: "CLIP: Connecting Text and Images", author: "OpenAI", link: "https://openai.com/research/clip" },
      { title: "Segment Anything Model (SAM)", author: "Meta AI", link: "https://segment-anything.com/" },
      { title: "Prithvi: NASA's Geospatial Foundation Model", author: "NASA/IBM", link: "https://huggingface.co/ibm-nasa-geospatial/Prithvi-100M" },
    ]
  },
  {
    category: "Water Applications",
    items: [
      { title: "Zero-Shot Flood Forecasting Using VLMs", author: "ResearchGate (2025)", link: "#" },
      { title: "Extraction of Water Bodies using Visual Foundation Models", author: "MDPI (2024)", link: "#" },
      { title: "CoastSeg: Interactive Shoreline Mapping", author: "USGS", link: "https://github.com/kvos/CoastSat" },
    ]
  }
];

export default function Resources() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-12">
        <h1 className="text-3xl font-display font-bold text-white flex items-center gap-3 mb-4">
          <BookOpen className="w-8 h-8 text-primary" />
          DATA UPLINK
        </h1>
        <p className="text-muted-foreground font-mono text-sm">
          ACCESS RESTRICTED // AUTHORIZED PERSONNEL ONLY
        </p>
      </div>

      <div className="grid gap-12">
        {RESOURCES.map((section) => (
          <div key={section.category}>
            <h2 className="text-xl font-display font-bold text-primary mb-6 flex items-center gap-4">
              {section.category}
              <div className="h-px flex-1 bg-border"></div>
            </h2>
            
            <div className="grid gap-4">
              {section.items.map((item) => (
                <div 
                  key={item.title}
                  className="group bg-card/30 border border-border hover:border-primary/50 p-6 transition-all hover:bg-card/50"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-2 text-sm font-mono text-muted-foreground">
                        <FileText className="w-4 h-4" />
                        {item.author}
                      </div>
                    </div>
                    <a 
                      href={item.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-2 text-muted-foreground hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="bg-primary/5 border border-primary/20 p-8 text-center">
          <h3 className="text-2xl font-display font-bold text-white mb-4">
            Ready to Deploy?
          </h3>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Access the complete source code for these demos and start building your own water sustainability tools.
          </p>
          <Button className="bg-primary text-background font-bold font-display tracking-wide hover:bg-primary/90">
            <Github className="w-4 h-4 mr-2" />
            CLONE REPOSITORY
          </Button>
        </div>
      </div>
    </div>
  );
}
