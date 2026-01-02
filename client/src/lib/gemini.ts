import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export type GeminiModel = "gemini-1.5-flash" | "gemini-1.5-pro";

// Zero-shot classification: Rate how well image matches each label
export async function analyzeImage(
  imageUrl: string,
  labels: string[],
  modelName: GeminiModel = "gemini-1.5-flash"
): Promise<{ label: string; score: number }[]> {
  try {
    console.log(`[Gemini] Using model: ${modelName}`);
    const model = genAI.getGenerativeModel({ model: modelName });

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
    console.log(`[Gemini] Raw response:`, text);
    const parsed = JSON.parse(text);
    console.log(`[Gemini] Parsed scores:`, parsed);
    return parsed;
  } catch (error) {
    console.error("Gemini API error:", error);
    throw error;
  }
}

// Region-based analysis: Analyze what's in a specific area
export async function analyzeRegion(
  imageUrl: string,
  prompt: string,
  region?: { x: number; y: number; w: number; h: number },
  modelName: GeminiModel = "gemini-1.5-flash"
): Promise<string> {
  try {
    console.log(`[Gemini] Region analysis using model: ${modelName}`);
    const model = genAI.getGenerativeModel({ model: modelName });

    const response = await fetch(imageUrl);
    const blob = await response.blob();
    const base64 = await blobToBase64(blob);

    const regionDesc = region
      ? `Focus on the region from (${region.x.toFixed(1)}%, ${region.y.toFixed(1)}%) with dimensions ${region.w.toFixed(1)}% x ${region.h.toFixed(1)}%.`
      : '';

    const fullPrompt = `Analyze this coastal/environmental image. ${regionDesc}

The user is looking for: "${prompt}"

Provide a brief analysis (2-3 sentences) that includes:
1. Whether the concept "${prompt}" is present
2. Confidence level (LOW/MODERATE/HIGH)
3. Any relevant environmental observations

Keep the response technical and concise.`;

    const result = await model.generateContent([
      fullPrompt,
      { inlineData: { mimeType: blob.type, data: base64 } }
    ]);

    const aiResponse = result.response.text();
    console.log(`[Gemini] Region analysis response:`, aiResponse);
    return aiResponse;
  } catch (error) {
    console.error("Gemini API error:", error);
    throw error;
  }
}

// Semantic search: Find plots matching a description
export async function semanticSearch(
  query: string,
  items: Array<{ id: number; status: string; ndvi: number; moisture: number }>,
  modelName: GeminiModel = "gemini-1.5-flash"
): Promise<number[]> {
  try {
    console.log(`[Gemini] Semantic search using model: ${modelName}`);
    const model = genAI.getGenerativeModel({ model: modelName });

    const prompt = `Given a crop field query "${query}" and the following plot data:
${items.map(p => `Plot ${p.id}: status=${p.status}, NDVI=${p.ndvi.toFixed(2)}, moisture=${p.moisture.toFixed(1)}%`).join('\n')}

Return ONLY a JSON array of plot IDs that match the query. Consider:
- "stress", "drought", "water" → stressed status
- "healthy", "green" → healthy status
- "disease", "yellow", "sick" → disease status
- NDVI values (lower = more stressed)
- Moisture levels

Format: [0, 3, 7] (just the numbers)`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    console.log(`[Gemini] Search response:`, text);
    const parsed = JSON.parse(text);
    console.log(`[Gemini] Matching plots:`, parsed);
    return parsed;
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