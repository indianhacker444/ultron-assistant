# ULTRON // Personal AI Command Core

Next.js (App Router, TypeScript) + Tailwind CSS + PWA personal voice assistant powered by **Gemini 2.5 Flash**, **ElevenLabs streaming TTS**, **Google Calendar**, **YouTube Data API v3**, and **Google Search Grounding**.

## 1. Local Setup

```bash
npm install
cp .env.example .env.local
```

Fill in `.env.local`:
- `GEMINI_API_KEY`: From Google AI Studio.
- `ELEVENLABS_API_KEY` & `ELEVENLABS_VOICE_ID`: From ElevenLabs.
- `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET`: From Google Cloud Console (OAuth 2.0 Web Application).
- `NEXT_PUBLIC_APP_URL`: `http://localhost:3000`
- `AUTH_SECRET`: Run `openssl rand -hex 32`

Run locally:
```bash
npm run dev
```
Open `http://localhost:3000` in Chrome or Edge (for Web Speech API support).

## 2. Google Cloud OAuth Setup

1. Enable **Google Calendar API** and **YouTube Data API v3** in Google Cloud Console.
2. Under **APIs & Services → Credentials → OAuth 2.0 Client IDs**, add Authorized redirect URIs:
   - Local: `http://localhost:3000/api/auth/google/callback`
   - Production (Vercel): `https://YOUR_VERCEL_DOMAIN.vercel.app/api/auth/google/callback`
3. Under **OAuth consent screen**, add your Google account as a **Test User** while in testing mode.

## 3. Deploy to Vercel

1. Push this folder to a GitHub repository (`.env.local` is ignored by `.gitignore`).
2. Import the repo in **Vercel**.
3. Add all variables from `.env.example` under **Project Settings → Environment Variables** (set `NEXT_PUBLIC_APP_URL` to `https://YOUR_VERCEL_DOMAIN.vercel.app`).
4. Deploy, then add the Vercel callback URL to Google Cloud Console.
5. Open on your phone's browser and tap **Add to Home Screen** to install as a PWA.
