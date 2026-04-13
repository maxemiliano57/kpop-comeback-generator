# K‑Pop Comeback Concept Generator

I chose **Option A: AI‑Powered Feature**, and built a small web app that generates a full K‑pop comeback concept based on any group name the user types in. The app sends the group name to a local LLM running through **Ollama**, and the model returns a creative concept including the visual theme, color palette, storyline, title track vibe, choreography style, and album title ideas.

## How It Works
The project has a Node.js + Express backend that makes a POST request to Ollama at `http://localhost:11434/api/generate`. I used the `gemma:2b` model, which runs locally on my machine. The frontend sends the group name to my backend, and the backend sends a structured prompt to the model. The AI response is then displayed on the page.

## Technologies Used
- Node.js + Express (backend)
- HTML, CSS, JavaScript (frontend)
- **Ollama** (local LLM API)
- gemma:2b model

## How to Run the Project

### 1. Install Dependencies
You have to make sure you have Node.js installed.  
Then you open the project folder in VS Code and run:

npm install

### 2. Install and Run Ollama
Now you have to download Ollama from https://ollama.com  
Then pull the model:

ollama pull gemma:2b

Make sure Ollama is running in the background.

### 3. Start the Backend
In the project folder, run:

node server.js

You should see a message like:

Server running on http://localhost:3000

### 4. Open the Frontend
Finally, all you have to do is open `index.html` in your browser.  
Type in a K‑pop group name and click the button to generate a comeback concept.









