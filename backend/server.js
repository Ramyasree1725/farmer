require("dotenv").config();
const path = require("path");
const http = require("http");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const axios = require("axios");
const multer = require("multer");
const { Server } = require("socket.io");
const {
  User,
  FarmPlot,
  SoilReport,
  EquipmentBooking,
  MarketProduct,
  CommunityPost
} = require("./models/AgriModels");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });
const upload = multer({ storage: multer.memoryStorage() });

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..")));

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || "http://127.0.0.1:5001";
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/agrismart_ai";

if (process.env.MONGO_URI || process.env.USE_MONGO === "true") {
  mongoose
    .connect(MONGO_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.warn("MongoDB unavailable, running stateless fallback:", err.message));
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "AgriSmart AI MERN API", timestamp: new Date().toISOString() });
});

// Farmer Registration & Profile
app.post("/api/farmers", async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const user = await User.findOneAndUpdate(
        { phone: req.body.phone },
        req.body,
        { new: true, upsert: true }
      );
      return res.json(user);
    }
    res.json({ ...req.body, mode: "memory" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Farm Plots CRUD
app.get("/api/farms", async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const plots = await FarmPlot.find().sort({ createdAt: -1 });
    return res.json(plots);
  }
  res.json([]);
});

app.post("/api/farms", async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const plot = await FarmPlot.create(req.body);
      io.emit("farm:alert", { title: "New Plot Registered", text: `${plot.name} (${plot.acres} ac)` });
      return res.status(201).json(plot);
    }
    res.status(201).json(req.body);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Weather proxy (OpenWeather API)
app.get("/api/weather", async (req, res) => {
  const city = req.query.city || "Guntur";
  const key = process.env.OPENWEATHER_API_KEY;
  if (!key) {
    return res.json({ city, source: "fallback", temp: 29, humidity: 66, rain48hMm: 14 });
  }
  try {
    const r = await axios.get("https://api.openweathermap.org/data/2.5/weather", {
      params: { q: `${city},IN`, units: "metric", appid: key }
    });
    res.json({
      city,
      source: "openweather",
      temp: Math.round(r.data.main.temp),
      humidity: r.data.main.humidity,
      windKmh: Math.round(r.data.wind.speed * 3.6),
      description: r.data.weather?.[0]?.description || ""
    });
  } catch (err) {
    res.status(502).json({ error: "Weather provider error", detail: err.message });
  }
});

// ML Bridges (Python Scikit-learn & TensorFlow microservice)
app.post("/api/ai/recommend-crop", async (req, res) => {
  try {
    const r = await axios.post(`${ML_SERVICE_URL}/predict-crop`, req.body);
    res.json(r.data);
  } catch (err) {
    res.status(503).json({ error: "Python ML service offline", detail: err.message });
  }
});

app.post("/api/ai/predict-yield", async (req, res) => {
  try {
    const r = await axios.post(`${ML_SERVICE_URL}/predict-yield`, req.body);
    res.json(r.data);
  } catch (err) {
    res.status(503).json({ error: "Python ML service offline", detail: err.message });
  }
});

app.post("/api/ai/detect-disease", upload.single("leaf"), async (req, res) => {
  try {
    const payload = req.file
      ? { filename: req.file.originalname, imageBase64: req.file.buffer.toString("base64") }
      : req.body;
    const r = await axios.post(`${ML_SERVICE_URL}/detect-disease`, payload);
    io.emit("farm:alert", { title: "AI Leaf Scan Complete", text: r.data.disease || "Completed" });
    res.json(r.data);
  } catch (err) {
    res.status(503).json({ error: "Python Vision ML service offline", detail: err.message });
  }
});

// Equipment & Marketplace
app.post("/api/rentals", async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const booking = await EquipmentBooking.create(req.body);
    return res.status(201).json(booking);
  }
  res.status(201).json(req.body);
});

app.post("/api/marketplace", async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const item = await MarketProduct.create(req.body);
    return res.status(201).json(item);
  }
  res.status(201).json(req.body);
});

app.post("/api/community", async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const post = await CommunityPost.create(req.body);
    return res.status(201).json(post);
  }
  res.status(201).json(req.body);
});

app.post("/api/soil", async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const report = await SoilReport.create(req.body);
    return res.status(201).json(report);
  }
  res.status(201).json(req.body);
});

io.on("connection", (socket) => {
  socket.emit("farm:alert", {
    title: "AgriSmart Live Telemetry Connected",
    text: "Soil moisture, weather, and mandi updates are active."
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`AgriSmart AI server running at http://localhost:${PORT}`);
});
