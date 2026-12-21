require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const { createClient } = require("@supabase/supabase-js");

const app = express();
const port = Number(process.env.PORT || 4000);
const allowedOrigins = (process.env.FRONTEND_ORIGIN || "").split(",").map(x => x.trim()).filter(Boolean);
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Origin is not allowed by CORS"));
  },
  methods: ["GET", "POST", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json({ limit: "200kb" }));
app.use("/api", rateLimit({ windowMs: 60 * 1000, limit: 120, standardHeaders: "draft-7", legacyHeaders: false }));

function requireSupabase(req, res, next) {
  if (!supabase) return res.status(503).json({ error: "Backend is not configured. Add Supabase environment variables." });
  next();
}
async function requireUser(req, res, next) {
  try {
    const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
    if (!token) return res.status(401).json({ error: "Sign in is required." });
    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data.user) return res.status(401).json({ error: "Session is invalid or expired." });
    req.user = data.user;
    next();
  } catch {
    return res.status(401).json({ error: "Could not verify session." });
  }
}
async function requireAdmin(req, res, next) {
  const { data, error } = await supabase.from("profiles").select("role,active").eq("id", req.user.id).maybeSingle();
  if (error) return res.status(500).json({ error: "Could not verify admin permissions." });
  if (!data || data.role !== "admin" || data.active !== true) return res.status(403).json({ error: "Admin access only." });
  next();
}
function handleDb(res, error, data) {
  if (error) return res.status(400).json({ error: error.message });
  return res.json({ data });
}

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "Karma Brothers API" }));

app.get("/api/products", requireSupabase, async (req, res) => {
  let query = supabase.from("products").select("id,name,brand,category,model,description,unit,low_stock_threshold,is_active").eq("is_active", true).order("name");
  if (req.query.category) query = query.eq("category", String(req.query.category).slice(0, 80));
  if (req.query.brand) query = query.eq("brand", String(req.query.brand).slice(0, 80));
  const { data, error } = await query;
  handleDb(res, error, data);
});

app.get("/api/inventory", requireSupabase, requireUser, requireAdmin, async (_req, res) => {
  const { data, error } = await supabase.from("inventory_summary").select("*").order("product_name");
  handleDb(res, error, data);
});

app.post("/api/products", requireSupabase, requireUser, requireAdmin, async (req, res) => {
  const { name, brand, category, model, description, unit, low_stock_threshold } = req.body || {};
  if (!name || !category) return res.status(400).json({ error: "Product name and category are required." });
  const { data, error } = await supabase.from("products").insert({
    name: String(name).trim(), brand: brand ? String(brand).trim() : null,
    category: String(category).trim(), model: model ? String(model).trim() : null,
    description: description ? String(description).trim() : null,
    unit: unit ? String(unit).trim() : "pcs",
    low_stock_threshold: Math.max(0, Number(low_stock_threshold || 0))
  }).select().single();
  handleDb(res, error, data);
});

app.post("/api/stock/movements", requireSupabase, requireUser, requireAdmin, async (req, res) => {
  const { product_id, movement_type, quantity, note, location } = req.body || {};
  const qty = Number(quantity);
  if (!product_id || !["IN", "OUT", "ADJUST"].includes(movement_type) || !Number.isFinite(qty) || qty <= 0) {
    return res.status(400).json({ error: "Provide product_id, movement_type (IN/OUT/ADJUST), and a positive quantity." });
  }
  const { data, error } = await supabase.rpc("record_stock_movement", {
    p_product_id: product_id, p_movement_type: movement_type, p_quantity: qty,
    p_note: note ? String(note).slice(0, 500) : null,
    p_location: location ? String(location).slice(0, 120) : null,
    p_actor_id: req.user.id
  });
  handleDb(res, error, data);
});

app.get("/api/customers", requireSupabase, requireUser, requireAdmin, async (_req, res) => {
  const { data, error } = await supabase.from("customers").select("*").order("created_at", { ascending: false }).limit(500);
  handleDb(res, error, data);
});

app.post("/api/customers", requireSupabase, requireUser, requireAdmin, async (req, res) => {
  const { name, phone, email, address, city } = req.body || {};
  if (!name) return res.status(400).json({ error: "Customer name is required." });
  const { data, error } = await supabase.from("customers").insert({
    name: String(name).trim(), phone: phone || null, email: email || null,
    address: address || null, city: city || null
  }).select().single();
  handleDb(res, error, data);
});

app.get("/api/alerts/low-stock", requireSupabase, requireUser, requireAdmin, async (_req, res) => {
  const { data, error } = await supabase.from("inventory_summary").select("*").filter("is_low_stock", "eq", true).order("product_name");
  handleDb(res, error, data);
});

app.use((err, _req, res, _next) => {
  const status = err.message === "Origin is not allowed by CORS" ? 403 : 500;
  res.status(status).json({ error: status === 403 ? err.message : "Unexpected server error." });
});
app.listen(port, () => console.log(`Karma Brothers API listening on port ${port}`));
