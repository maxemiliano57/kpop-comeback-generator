const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // serves index.html from the project folder

// POST /api/comeback
// Expects: { "group": "Stray Kids" }
// Returns: { "concept": "..." }
app.post("/api/comeback", async (req, res) => {
  const { group } = req.body;

  if (!group) {
    return res.status(400).json({ error: "Please provide a group name." });
  }

  const prompt = `You are a visionary K-pop creative director with experience crafting iconic comebacks. \
Design a full, detailed comeback concept for the group "${group}". \
Be imaginative, specific, and inspiring. Format your response exactly as shown below:

🎨 VISUAL THEME
Describe the overall aesthetic and visual world of this comeback. What does it look, feel, and smell like? Reference art movements, film genres, or cultural touchstones if helpful.

🎨 COLOR PALETTE
List 4–5 specific colors (give them evocative names, not just "blue") and explain how each one contributes to the mood.

📖 STORYLINE
Write a short narrative (3–5 sentences) that ties the concept together. This is the emotional story behind the music — what journey is the group taking the listener on?

🎵 TITLE TRACK VIBE
Describe the sound, tempo, and feel of the main song. Mention genre influences, production style, and the emotional peak moment of the track.

💃 CHOREOGRAPHY STYLE
Describe the dance style and key choreographic ideas. What makes it visually striking? Is there a signature move or formation concept?

💿 ALBUM TITLE IDEAS
Suggest 3 possible album titles. For each one, give the title and one sentence explaining its meaning or connection to the concept.`;


  try {
    const ollamaResponse = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gemma:2b", // Change this to whichever model you have pulled in Ollama
        prompt: prompt,
        stream: false,     // Get the full response at once instead of streaming
      }),
    });

    if (!ollamaResponse.ok) {
      throw new Error(`Ollama returned status ${ollamaResponse.status}`);
    }

    const data = await ollamaResponse.json();

    res.json({ concept: data.response });
  } catch (error) {
    console.error("Error calling Ollama:", error.message);
    res.status(500).json({
      error: "Failed to get a response from Ollama. Make sure it is running locally.",
    });
  }
});

// Silences a 404 Chrome DevTools automatically requests from every local server
app.get("/.well-known/appspecific/com.chrome.devtools.json", (_req, res) => {
  res.json({});
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
