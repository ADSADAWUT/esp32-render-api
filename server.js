require("dotenv").config();

const express = require("express");
const { createClient } = require("@supabase/supabase-js");

const required = ["SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY"];
for (const name of required) {
  if (!process.env[name]) {
    console.error(`Missing required environment variable: ${name}`);
    process.exit(1);
  }
}

const app = express();
app.use(express.json({ limit: "2kb" }));

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false } }
);

app.get("/health", (_req, res) => {
  res.status(200).json({ ok: true });
});

app.post("/api/temp", async (req, res) => {
  const { temperature } = req.body ?? {};

  if (typeof temperature !== "number" ||
      !Number.isFinite(temperature) ||
      temperature < -55 || temperature > 125) {
    return res.status(400).json({
      ok: false,
      error: "temperature must be a finite number between -55 and 125"
    });
  }

  const { data, error } = await supabase
    .from("sensor_logs")
    .insert({ temperature })
    .select("id, temperature, recorded_at")
    .single();

  if (error) {
    console.error("Supabase insert failed:", error);
    return res.status(500).json({ ok: false, error: "database_insert_failed" });
  }

  return res.status(201).json({ ok: true, data });
});

app.use((_req, res) => {
  res.status(404).json({ ok: false, error: "not_found" });
});

const port = Number(process.env.PORT) || 3000;
app.listen(port, "0.0.0.0", () => {
  console.log(`ESP32 API listening on port ${port}`);
});
