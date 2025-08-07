import React, { useState } from "react";

function Veo3Remake() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    // Example API endpoint, replace with actual if known
    const apiUrl = "https://api.veo3.example.com/generate";
    const apiKey = process.env.REACT_APP_VEO3_API_KEY;

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({ prompt: input })
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      setResult({ error: "API call failed: " + error.message });
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: 32 }}>
      <h1>Veo 3 Remake</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Type your prompt here..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ width: 300, marginRight: 8 }}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Processing..." : "Submit"}
        </button>
      </form>
      {result && (
        <pre style={{ marginTop: 20, color: result.error ? "red" : "black" }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}

export default Veo3Remake;