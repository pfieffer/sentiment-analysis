"use client";

import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const analyzeSentiment = async () => {
    if (!text.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();
      setResult(data.sentiment);
    } catch (err) {
      console.error(err);
      setResult("Error connecting to API");
    }

    setLoading(false);
  };

  const getColor = () => {
    if (result === "positive") return "text-green-600";
    if (result === "negative") return "text-red-600";
    if (result === "neutral") return "text-yellow-600";
    return "";
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-6">Sentiment Analyzer</h1>

      <textarea
        className="w-full max-w-xl p-3 border rounded mb-4"
        rows={4}
        placeholder="Enter text..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        onClick={analyzeSentiment}
        className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        disabled={loading}
      >
        {loading ? "Analyzing..." : "Analyze"}
      </button>

      {result && (
        <p className={`mt-6 text-xl font-semibold ${getColor()}`}>
          Sentiment: {result}
        </p>
      )}
    </main>
  );
}