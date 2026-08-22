# Base44 development notes

- The app runs without Supabase credentials and falls back to local browser state for focus sessions.
- Start it with `docker compose -f docker-compose.base44.yml up -d`; Vite is exposed on host port 3000 with polling enabled for bind-mounted source.
- Verify both locally and through a proxy-style host header: `curl -fsS http://localhost:3000/` and `curl -fsS -H 'Host: external-preview.example.com' http://localhost:3000/`.
- Optional hosted features use `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. The Gemini key belongs in deployed Supabase Edge Function secrets, not the frontend environment.
- Run the production check inside the web container with `docker compose -f docker-compose.base44.yml exec -T web npm run build`.
