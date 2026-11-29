// A light switch: true = pretend AI, false = real AI
export const USE_PRETEND_AI = true;

// Our own kind of error, so we can name it and recognise it later
export class AIError extends Error {
  constructor(message) {
    super(message);
    this.name = "AIError";
  }
}

export async function callRealAI(prompt) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": import.meta.env.VITE_AI_KEY,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-haiku-5-5",
      max_tokens: 300,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  // Check 1: did the letter get delivered properly?
  if (!response.ok) {
    throw new AIError(`The AI said no (error ${response.status}). Check your key.`);
  }

  const data = await response.json();

  // Check 2: did the AI send any words back?
  const text = data.content?.find((part) => part.type === "text")?.text;
  if (!text) {
    throw new AIError("The AI replied, but the answer was empty.");
  }

  return text;
}

// The pretend helper's "fail switch". TestPicker.jsx will turn it on for practice.
let pretendShouldFail = false;

export function setPretendFail(value) {
  pretendShouldFail = value;
}

// The pretend AI: it waits a little, then gives a made-up answer
function callPretendAI(prompt) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (pretendShouldFail) {
        reject(new AIError("The pretend AI failed on purpose. This is practice."));
        return;
      }
      resolve("Fresh, tasty, and made just for you. Try it today!");
    }, 1500);
  });
}

// The one door the app uses. It picks the pretend helper or the real one.
export function askAI(prompt) {
  return USE_PRETEND_AI ? callPretendAI(prompt) : callRealAI(prompt);
}