import React, { useState } from "react";
import axios from "axios";

function App() {
  const [prompt, setPrompt] = useState("");
  const [tone, setTone] = useState("Professional");
  const [result, setResult] = useState(null);

  const generateAd = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/ad/generate",
        { prompt, tone }
      );
      setResult(response.data);
    } catch (error) {
      alert("Error generating ad");
    }
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>AdVantage Gen</h1>

      <input
        type="text"
        placeholder="Enter ad idea..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        style={{ padding: "10px", width: "300px" }}
      />

      <br /><br />

      <select 
        value={tone} 
        onChange={(e) => setTone(e.target.value)}
        style={{ padding: "10px" }}
      >
        <option>Professional</option>
        <option>Witty</option>
        <option>Urgent</option>
        <option>Inspirational</option>
      </select>

      <br /><br />

      <button 
        onClick={generateAd}
        style={{ padding: "10px 20px", cursor: "pointer" }}
      >
        Generate Ad
      </button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <img src={result.imageUrl} alt="Ad" width="300" />
          <p><strong>Caption:</strong> {result.caption}</p>
          <p><strong>Hashtags:</strong> {result.hashtags}</p>
        </div>
      )}
    </div>
  );
}

export default App;