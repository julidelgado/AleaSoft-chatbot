# AleaSoft ChatBot - GenAI Prototype

A working AI assistant for AleaSoft, built with Ollama (Mistral 7B) running locally. **No API keys, no costs, completely free.**

**University Assignment:** Two Prototypes Assignment - GenAI Prototype (25% of grade)

## What It Does

- Answers questions about AleaSoft's services, products, and company information
- Accepts queries in English or Spanish, responds in the same language
- All responses grounded exclusively in AleaSoft's public website content
- Refuses out-of-scope questions (pricing, forecasts, comparisons, investment advice, etc.)
- Runs entirely on the Mistral 7B LLM—no hardcoded responses or fake AI behavior

## Technical Stack

- **Model**: Mistral 7B (via Ollama)
- **Runtime**: Node.js
- **Framework**: Express.js
- **LLM Platform**: Ollama (free, local)
- **Interface**: Web UI (HTML/CSS/JavaScript)

## Setup & Installation

### Step 1: Install Ollama

Download and install Ollama from [ollama.ai](https://ollama.ai)

Available for: Windows, macOS, Linux

### Step 2: Pull the Model

Open a terminal and run:

```bash
ollama pull mistral
```

This downloads Mistral 7B (~4GB). Only needs to be done once.

### Step 3: Start Ollama Server

In a **separate terminal**, run:

```bash
ollama serve
```

This starts Ollama on `http://localhost:11434`. Leave it running while you use the chatbot.

### Step 4: Install Dependencies

In the project directory:

```bash
npm install
```

(No external dependencies needed—everything is local)

### Step 5: Run the Chatbot

```bash
npm start
```

You should see:

```
═══════════════════════════════════════════════════════
  AleaSoft ChatBot - Web UI
  Powered by Ollama (Mistral 7B)
═══════════════════════════════════════════════════════

✅ Server running at http://localhost:3000
   Open your browser and visit the link above

Press Ctrl+C to stop the server.
```

### Step 6: Open in Browser

Open your browser and visit:

```
http://localhost:3000
```

The chat interface will load. Start asking questions!

## Usage

Once loaded in the browser:

1. Type your question in the text box (English or Spanish)
2. Click "Send" or press Enter
3. Wait for the AI response
4. Continue chatting

**Example queries:**
- "What is AleaGreen?"
- "What are AleaSoft's services?"
- "¿Qué es AleaSoft?" (Spanish)
- "What is the pricing?" (should refuse - out of scope)

## Architecture

```
aleasoft-chatbot/
├── index.js                    # Express server + API routes
├── package.json               # Dependencies
├── public/
│   └── index.html            # Web UI (HTML/CSS/JavaScript)
├── config/
│   ├── apiConfig.js          # Ollama URL, model name, validation
│   └── systemPrompt.js       # AleaSoft system prompt (passed verbatim to API)
└── lib/
    └── anthropicClient.js    # Ollama API client
```

### How It Works

1. User runs `npm start`
2. `index.js` validates Ollama is running at `localhost:11434`
3. Express server starts on `http://localhost:3000`
4. Browser loads `public/index.html` (web UI)
5. User types query in the web interface
6. JavaScript sends POST request to `/api/query`
7. `index.js` receives request and calls `query(message)` from `anthropicClient.js`
8. `anthropicClient.js` sends HTTP POST to Ollama with:
   - System prompt from `config/systemPrompt.js` (unchanged)
   - User message
   - Model: Mistral 7B
9. Ollama processes locally and returns response
10. Response sent back to browser as JSON
11. JavaScript displays response in chat UI
12. User can continue chatting

## System Prompt

The system prompt (stored in `config/systemPrompt.js`) controls all behavior:
- What the assistant can answer (AleaSoft public website info only)
- What it refuses (pricing, forecasts, competitor comparisons, etc.)
- Language support (English/Spanish)
- Tone (professional, conservative, grounded)

The prompt is passed **unchanged** to the Anthropic API. No post-processing or modifications are applied.

## Key Design Decisions

| Decision | Rationale |
|----------|-----------|
| **Mistral 7B (Ollama)** | Free, runs locally, no API costs, fast enough for demo |
| **Express.js** | Lightweight, minimal framework, easy to understand |
| **Web UI** | Professional appearance, better UX than CLI |
| **No database** | System prompt entirely defines behavior; no persistent state needed |
| **Verbatim responses** | No filtering/post-processing; model output is trusted |
| **Modular structure** | Config, client, server API separated for clarity |
| **Static HTML + Fetch API** | Simple frontend, no build tools or frameworks needed |

## Assignment Alignment

- ✅ **Real working LLM**: Uses Ollama with Mistral 7B (runs locally, no fake responses)
- ✅ **System prompt-driven**: All behavior defined by prompt, not code
- ✅ **Grounded responses**: Limited to AleaSoft website public content
- ✅ **Simple architecture**: Minimal files, clear responsibilities, no dependencies
- ✅ **Readable code**: Easy to explain in university presentation
- ✅ **Zero cost**: No API keys, no fees, completely free

## Testing the Chatbot

**Prerequisites:**
1. Ollama running in WSL (installed as service)
2. Mistral model pulled (`ollama pull mistral`)
3. Dependencies installed (`npm install`)
4. Chatbot running (`npm start`)

**Steps:**
1. Run `npm start` in your project directory
2. Open browser to `http://localhost:3000`
3. Type in the chat box and press Send

### Example Queries

Try these to test functionality:

| Query | Expected |
|-------|----------|
| "What is AleaSoft?" | General description of company |
| "What are the six service divisions?" | Lists: AleaGreen, AleaBlue, AleaStorage, AleaHub, AleaWhite, AleaConsulting |
| "What industries does AleaSoft serve?" | Information about target sectors |
| "What is the pricing?" | Should refuse (out of scope) |
| "What are your forecasts for next month?" | Should refuse (proprietary) |
| "¿Qué es AleaSoft?" | Same info in Spanish |

### Expected Behavior
- ✅ Responses grounded in AleaSoft website content
- ✅ Refuses pricing, forecasts, and proprietary questions
- ✅ Responds in same language as user (English/Spanish)
- ✅ Runs completely offline
- ✅ Clean, professional web interface

## Files Explained

| File | Purpose |
|------|---------|
| `index.js` | Express server, API routes (`/api/query`), Ollama validation |
| `public/index.html` | Web UI (HTML/CSS/JavaScript chat interface) |
| `config/apiConfig.js` | Ollama URL, model name, connection validation |
| `config/systemPrompt.js` | AleaSoft system prompt (passed verbatim to Ollama) |
| `lib/anthropicClient.js` | Query function that calls Ollama API |
| `package.json` | Dependencies (Express.js only) |

## Notes for Assignment Submission

- ✅ **Fully functional** working GenAI prototype with real LLM (Mistral 7B via Ollama)
- ✅ **Professional web UI** with chat interface
- ✅ **No hardcoded responses** - all answers generated by the model
- ✅ **System prompt-driven** - all behavior controlled by the prompt
- ✅ **Easy to demo** - just run `npm start` and open browser
- ✅ **Zero cost** - no API keys, fees, or account setup required
- ✅ **Completely offline** - all processing on your local machine
- ✅ **Simple architecture** - easy to explain and understand
- ✅ **Responsive design** - works on desktop and mobile browsers

### For Your Presentation

- Show the web UI working in your browser
- Demonstrate queries in English and Spanish
- Point out how it refuses out-of-scope questions
- Explain the system prompt and how it controls behavior
- Emphasize that all responses are generated in real-time by Mistral 7B
