export function buildPrompt({ product, audience, benefit, tone }) {
  return `Write a short advertisement.

Product: ${product}
Target audience: ${audience}
Main benefit: ${benefit}
Tone: ${tone}

Keep it under 80 words. Finish with one call to action.`;
}