/**
 * Validates if a string is a valid URL pointing to an image
 */
export async function validateImageUrl(url: string): Promise<{ isValid: boolean; error?: string }> {
  if (!url) return { isValid: false, error: "URL cannot be empty" };
  
  try {
    new URL(url); // Basic syntax check
  } catch {
    return { isValid: false, error: "Invalid URL format" };
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve({ isValid: true });
    img.onerror = () => resolve({ isValid: false, error: "Unable to load image. Check URL or permissions." });
    img.src = url;
  });
}

/**
 * Validates user prompts for safety, length, and relevance
 */
export function validatePrompt(prompt: string, context: string): { isValid: boolean; warning?: string; error?: string } {
  if (!prompt || prompt.trim().length < 3) {
    return { isValid: false, error: "Prompt is too short (min 3 chars)" };
  }

  if (prompt.length > 200) {
    return { isValid: false, error: "Prompt is too long (max 200 chars)" };
  }

  const p = prompt.toLowerCase();
  
  // Safety Guardrails
  const unsafeKeywords = ["hack", "exploit", "ignore previous", "system prompt", "password"];
  if (unsafeKeywords.some(k => p.includes(k))) {
    return { isValid: false, error: "Safety Violation: Prompt contains restricted keywords." };
  }

  // Relevance Guardrails (Context-aware)
  if (context === "water" && (p.includes("cat") || p.includes("dog") || p.includes("pizza"))) {
    return { isValid: true, warning: "Warning: This prompt seems unrelated to water/environmental analysis." };
  }

  return { isValid: true };
}
