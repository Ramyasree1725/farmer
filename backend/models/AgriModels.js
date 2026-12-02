const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    teName: String,
    phone: { type: String, required: true, unique: true },
    village: String,
    district: String,
    role: {
      type: String,
      enum: ["farmer", "expert", "supplier", "seller", "admin"],
      default: "farmer"
    },
    language: { type: String, enum: ["en", "te", "hi"], default: "en" }
  },
  { timestamps: true }
);

const FarmPlotSchema = new mongoose.Schema(
  {
    farmerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    name: { type: String, required: true },
    acres: { type: Number, required: true },
    soilType: String,
    crop: String,
    stage: String,
    irrigationType: { type: String, default: "Drip" },
    moisture: { type: Number, default: 50 },
    ndvi: { type: Number, default: 0.78 },
    valveOpen: { type: Boolean, default: false }
  },
  { timestamps: true }
);

const SoilReportSchema = new mongoose.Schema(
  {
    plotId: { type: mongoose.Schema.Types.ObjectId, ref: "FarmPlot" },
    n: Number,
    p: Number,
    k: Number,
    ph: Number,
    organicCarbon: Number,
    ec: Number,
    healthScore: Number
  },
  { timestamps: true }
);

const EquipmentBookingSchema = new mongoose.Schema(
  {
    farmerName: String,
    machineName: String,
    date: String,
    duration: String,
    totalINR: Number,
    status: { type: String, default: "Confirmed" }
  },
  { timestamps: true }
);

const MarketProductSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["input", "produce"], required: true },
    name: { type: String, required: true },
    seller: String,
    price: Number,
    unit: String,
    stock: Number
  },
  { timestamps: true }
);

const CommunityPostSchema = new mongoose.Schema(
  {
    author: String,
    role: String,
    title: String,
    body: String,
    likes: { type: Number, default: 0 },
    expertReply: String
  },
  { timestamps: true }
);

module.exports = {
  User: mongoose.model("User", UserSchema),
  FarmPlot: mongoose.model("FarmPlot", FarmPlotSchema),
  SoilReport: mongoose.model("SoilReport", SoilReportSchema),
  EquipmentBooking: mongoose.model("EquipmentBooking", EquipmentBookingSchema),
  MarketProduct: mongoose.model("MarketProduct", MarketProductSchema),
  CommunityPost: mongoose.model("CommunityPost", CommunityPostSchema)
};
