# ESP32 Temperature API

## 1. Create the table

Run `supabase.sql` in Supabase SQL Editor.

## 2. Test locally

Copy `.env.example` to `.env`, set both real values, then run:

```bash
npm install
npm start
```

Test with:

```bash
curl -X POST http://localhost:3000/api/temp -H "Content-Type: application/json" -d "{\"temperature\":25.50}"
```

## 3. Deploy to Render

1. Put this folder in a private GitHub repository and push it.
2. In Render, select **New > Web Service**, then connect that repository.
3. Use Node, Build Command `npm install`, and Start Command `npm start`.
4. Add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` as Render environment variables.
5. Deploy. Render will assign an address like `https://YOUR-SERVICE.onrender.com`.
6. Verify `https://YOUR-SERVICE.onrender.com/health` returns `{\"ok\":true}`.

## 4. ESP32 setting

Use the URL Render assigns, including the route:

```cpp
const char* SERVER_URL = "https://YOUR-SERVICE.onrender.com/api/temp";
```

Never put the Supabase service-role key in ESP32 firmware or a frontend.
