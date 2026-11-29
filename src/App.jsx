import "./App.css";
import { buildPrompt } from "./buildPrompt";
import { askAI } from "./ai";
import AdForm, { fields, tones } from "./AdForm";
import Loading from "./Loading";
import ErrorBox from "./ErrorBox";
import TestPicker from "./TestPicker";



import { useState } from "react";

export default function App() {
  // The form answers, remembered between key presses
  const [values, setValues] = useState({
    product: "",
    audience: "",
    benefit: "",
    tone: "Friendly",
  });

  // The finished ad, or nothing yet
  const [result, setResult] = useState("");

  // The problem, if one happened
  const [error, setError] = useState(null);

  // True while the AI is thinking
  const [isBusy, setIsBusy] = useState(false);

  // Called by AdForm every time someone types or picks a tone
  function handleChange(id, newValue) {
    setValues((previous) => ({ ...previous, [id]: newValue }));
  }

    // Runs when the user presses "Write my ad"
  async function handleSubmit() {
    setIsBusy(true);
    setError(null);
    setResult("");

    try {
      const prompt = buildPrompt(values);
      const answer = await askAI(prompt);
      setResult(answer);
    } catch (err) {
      setError(err);
    } finally {
      setIsBusy(false);
    }
  }

  // Runs when the user presses "Try again"
  function handleRetry() {
    handleSubmit();
  }

  return (
    <main className="app">
      <h1>Ad Writer</h1>

      <TestPicker />

      <AdForm
        values={values}
        onChange={handleChange}
        onSubmit={handleSubmit}
        isBusy={isBusy}
      />

      {isBusy && <Loading />}

      {error && <ErrorBox error={error} onRetry={handleRetry} />}

      {result && (
        <section className="result">
          <h2>Your ad</h2>
          <p>{result}</p>
        </section>
      )}
    </main>
  );
}