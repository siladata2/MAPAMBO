import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const ttsCache = new Map<string, string>();

const DATA_DIR = path.resolve(__dirname, 'data');
const PESA_CONFIG_FILE = path.join(DATA_DIR, 'pesa-config.json');

const DEFAULT_PESA_CONFIG = {
  startBalance: 4211550,
  chatPerMinute: 3500,
  videoReward: 3000,
  aiReward: 0,
  balanceAdjust: 0,
  adminPin: 'sila',
};

function readPesaConfig(): Record<string, unknown> {
  try {
    if (fs.existsSync(PESA_CONFIG_FILE)) {
      const raw = JSON.parse(fs.readFileSync(PESA_CONFIG_FILE, 'utf8'));
      return { ...DEFAULT_PESA_CONFIG, ...raw };
    }
  } catch (err) {
    console.error('pesa-config read error:', err);
  }
  return { ...DEFAULT_PESA_CONFIG };
}

function writePesaConfig(cfg: Record<string, unknown>): void {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(PESA_CONFIG_FILE, JSON.stringify(cfg, null, 2), 'utf8');
}
const MAX_CACHE_ENTRIES = 120;

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProduction = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '16kb' }));

  app.get('/api/pesa-config', (_req, res) => {
    const cfg = readPesaConfig();
    res.json({
      startBalance: Math.max(0, Math.round(Number(cfg.startBalance) || 0)),
      chatPerMinute: Math.max(0, Math.round(Number(cfg.chatPerMinute) || 0)),
      videoReward: Math.max(0, Math.round(Number(cfg.videoReward) || 0)),
      aiReward: Math.max(0, Math.round(Number(cfg.aiReward) || 0)),
      balanceAdjust: Math.round(Number(cfg.balanceAdjust) || 0),
    });
  });

  app.post('/api/pesa-config', (req, res) => {
    const cfg = readPesaConfig();
    const body = (req.body ?? {}) as Record<string, unknown>;
    const pin = typeof body.pin === 'string' ? body.pin.trim() : '';
    if (!pin || pin !== String(cfg.adminPin ?? DEFAULT_PESA_CONFIG.adminPin)) {
      res.status(401).json({ error: 'BAD_PIN', message: 'PIN si sahihi.' });
      return;
    }
    const num = (v: unknown, fb: number, max: number) => {
      const n = Math.round(Number(v));
      return Number.isFinite(n) && n >= 0 && n <= max ? n : fb;
    };
    const next = {
      ...cfg,
      startBalance: num(body.startBalance, Number(cfg.startBalance) || 0, 1_000_000_000),
      chatPerMinute: num(body.chatPerMinute, Number(cfg.chatPerMinute) || 0, 10_000_000),
      videoReward: num(body.videoReward, Number(cfg.videoReward) || 0, 10_000_000),
      aiReward: num(body.aiReward, Number(cfg.aiReward) || 0, 10_000_000),
      balanceAdjust: (() => { const n = Math.round(Number(body.balanceAdjust)); return Number.isFinite(n) && n >= -1_000_000_000 && n <= 1_000_000_000 ? n : Math.round(Number(cfg.balanceAdjust) || 0); })(),
    };
    writePesaConfig(next);
    res.json({
      ok: true,
      startBalance: next.startBalance,
      chatPerMinute: next.chatPerMinute,
      videoReward: next.videoReward,
      aiReward: next.aiReward,
      balanceAdjust: next.balanceAdjust,
    });
  });

  app.get('/sw.js', (_req, res, next) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    next();
  });

  app.post('/api/tts', async (req, res) => {
    const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    if (!rawText) {
      res.status(400).json({ error: 'Maandishi ya kusoma yanahitajika.' });
      return;
    }

    const text = rawText.slice(0, 1500);

    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({ error: 'Huduma ya sauti haijawashwa kwenye seva.' });
      return;
    }

    const cached = ttsCache.get(text);
    if (cached) {
      res.json({ audioBase64: cached, mimeType: 'audio/wav' });
      return;
    }

    try {
      const interaction = await audioAi.interactions.create({
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text,
            annotations: [
              {
                type: 'speech_metadata',
                style:
                  'Warm, gentle, natural Tanzanian female teacher speaking fluent Kiswahili clearly, calmly, and softly',
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [
            {
              voice: 'Kore',
            },
          ],
        },
        store: false,
      });

      const audio = interaction.output_audio;
      if (!audio?.data) {
        res.status(502).json({ error: 'Seva haikurejesha sauti.' });
        return;
      }

      if (ttsCache.size >= MAX_CACHE_ENTRIES) {
        const oldestKey = ttsCache.keys().next().value;
        if (oldestKey) ttsCache.delete(oldestKey);
      }
      ttsCache.set(text, audio.data);

      res.json({ audioBase64: audio.data, mimeType: 'audio/wav' });
    } catch (err) {
      console.error('Gemini TTS error:', err);
      res.status(502).json({ error: 'Imeshindwa kutengeneza sauti ya Kiswahili.' });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Not found');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`NOXERATECH server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
