# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Project Is

A **CLIP-style zero-shot classification playground** for water-related images (floods, coastal areas, crops). Users select images, provide semantic labels, and see how AI matches visual concepts to text descriptions. The goal is teaching AI vision concepts, not production analysis.

**Technical Note**: While the UI describes "CLIP" methodology, we use **Gemini Vision API** to simulate zero-shot classification behavior.

## Quick Start

```bash
pnpm install          # Install dependencies
pnpm dev              # Start dev server (port 3000)
pnpm check            # Type check
pnpm build            # Build for production
```

## Tech Stack

- **Frontend**: React + TypeScript + Vite
- **UI**: shadcn/ui components + Tailwind CSS v4
- **Routing**: Wouter
- **Backend**: Express (just serves static files)

## Project Structure

```
client/src/
  pages/           # Each demo (FloodDemo, CoastalDemo, etc.)
  components/      # Shared UI components
    ui/            # shadcn/ui components (auto-generated)
  hooks/           # Custom React hooks
server/
  index.ts         # Simple Express server
shared/
  const.ts         # Shared constants
```

## Current Status: Mock Data

Demos currently use **fake/simulated AI responses**:

```typescript
// Example from FloodDemo.tsx
const handleAnalyze = () => {
  setTimeout(() => {
    // Fake scores based on image label
    const mockScores = [
      { label: "flooded street", score: isFlooded ? 0.92 : 0.15 },
      { label: "dry street", score: isFlooded ? 0.08 : 0.85 },
    ];
    setScores(mockScores);
  }, 1500);
};
```

## Next Step: Connect Gemini API

### 1. Setup Environment Variables

Add to `.env` file:
```bash
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

### 2. Install Gemini SDK

```bash
pnpm add @google/generative-ai
```

### 3. Create API Helper

Create `client/src/lib/gemini.ts`:

```typescript
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export async function analyzeImage(
  imageUrl: string,
  labels: string[]
): Promise<{ label: string; score: number }[]> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Fetch and convert image to base64
    const response = await fetch(imageUrl);
    const blob = await response.blob();
    const base64 = await blobToBase64(blob);

    // Create prompt for zero-shot classification
    const prompt = `Analyze this image and rate how well it matches each concept on a scale of 0.0 to 1.0:
    ${labels.map((l, i) => `${i + 1}. ${l}`).join('\n')}

    Return ONLY a JSON array like: [{"label": "concept1", "score": 0.85}, ...]`;

    const result = await model.generateContent([
      prompt,
      { inlineData: { mimeType: blob.type, data: base64 } }
    ]);

    const text = result.response.text();
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini API error:", error);
    throw error;
  }
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      resolve(base64.split(',')[1]); // Remove data:image/...;base64, prefix
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
```

### 4. Update Demo to Use Real API

In `FloodDemo.tsx`, replace mock logic:

```typescript
import { analyzeImage } from "@/lib/gemini";

const handleAnalyze = async () => {
  setAnalyzing(true);
  setScores(null);

  try {
    const labels = [
      "flooded street",
      "dry street",
      "submerged vehicle",
      "clear passage"
    ];

    const results = await analyzeImage(selectedImage.url, labels);
    setScores(results.sort((a, b) => b.score - a.score));
  } catch (error) {
    console.error("Analysis failed:", error);
    // Show error to user
  } finally {
    setAnalyzing(false);
  }
};
```

## Demo Structure

Each demo has 3 tabs:

1. **Interactive Demo** - Select image → Click "Analyze" → See results
2. **Model Logic** - Explains how the AI works (educational content)
3. **Workshop Activity** - Hands-on exercises for users

## Path Aliases

- `@/*` maps to `client/src/*`
- `@shared/*` maps to `shared/*`

## Design Style

"Satellite HUD" aesthetic:
- Dark backgrounds (`#0f172a`)
- Red/pink alerts (`#ff003c` for `text-destructive`)
- Monospace fonts for technical text (`font-mono`)
- ALL CAPS titles with technical prefixes ("FLOOD SCOUT", "COASTAL MONITOR")

## Common Styling Patterns

```tsx
// Main title
<h1 className="text-3xl font-display font-bold text-destructive flex items-center gap-3">
  <Layers className="w-8 h-8" />
  FLOOD SCOUT
</h1>

// Status indicator
<div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />

// Alert box
<div className="p-4 bg-destructive/20 border border-destructive/50 rounded-sm">
  <AlertTriangle className="w-5 h-5 text-destructive" />
  <div className="text-destructive font-bold">CRITICAL ALERT</div>
</div>

// Progress bar
<div className="h-2 w-full bg-secondary rounded-full">
  <div className="h-full bg-destructive transition-all duration-1000"
       style={{ width: `${score * 100}%` }} />
</div>
```

## Key Files to Know

- `client/src/App.tsx` - All routes defined here
- `client/src/pages/FloodDemo.tsx` - Example demo implementation
- `vite.config.ts` - Build configuration, path aliases
- `server/index.ts` - Simple Express server (SPA fallback)

## Troubleshooting

**Port 3000 busy?** Vite auto-finds next available port

**Path imports not working?** Check `tsconfig.json` and `vite.config.ts` have matching aliases

**Tailwind not applying?** This uses Tailwind v4 - no `@apply` directives needed

## Implementation Status

1. ✅ Connect to Gemini API - COMPLETE
   - ✅ Environment variable setup (`.env`)
   - ✅ Gemini SDK installed (`@google/generative-ai`)
   - ✅ Helper functions created (`client/src/lib/gemini.ts`)
     - `analyzeImage()` - Zero-shot classification
     - `analyzeRegion()` - Region-based analysis
     - `semanticSearch()` - Semantic search for plots
2. ✅ Demos Updated with Real AI
   - ✅ **FloodDemo** - Zero-shot classification of flood scenes
   - ✅ **CoastalDemo** - Region-based coastal erosion analysis
   - ✅ **CropDemo** - Semantic search for crop health
   - ⬜ **MembraneDemo** - Pre-loaded samples (no API needed)
3. ✅ Error handling with fallback to mock data
4. ⬜ Handle CORS for external image URLs (might need proxy)
5. ⬜ Implement image upload (not just URLs)
6. ⬜ Add rate limiting / API key management
