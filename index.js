// AleaSoft Chatbot - Web Server
// A working GenAI assistant powered by Ollama with web UI

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { query } from './lib/anthropicClient.js';
import { validateOllamaConnection } from './config/apiConfig.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint for queries
app.post('/api/query', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Invalid message' });
    }

    const response = await query(message);
    res.json({ response });
  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Start server
async function startServer() {
  try {
    // Validate Ollama connection before starting
    await validateOllamaConnection();

    app.listen(PORT, () => {
      console.log('═══════════════════════════════════════════════════════');
      console.log('  AleaSoft ChatBot - Web UI');
      console.log('  Powered by Ollama (Mistral 7B)');
      console.log('═══════════════════════════════════════════════════════\n');
      console.log(`✅ Server running at http://localhost:${PORT}`);
      console.log('   Open your browser and visit the link above');
      console.log('\nPress Ctrl+C to stop the server.\n');
    });
  } catch (error) {
    console.error(`\n❌ ${error.message}\n`);
    process.exit(1);
  }
}

startServer();
