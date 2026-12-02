# AgriSmart AI — Intelligent Farming & Agriculture Ecosystem

A humanized, farmer-friendly **AI + MERN + Machine Learning** agriculture platform designed around real Indian farming workflows in **English, తెలుగు (Telugu), and हिन्दी (Hindi)**.

## Instant Start (Zero Build Required)

1. Open `index.html` directly in Chrome, Edge, or Firefox (double-click the file).
2. Everything works immediately with interactive charts, local persistence (`localStorage`), voice assistant (`Web Speech API`), leaf image disease scanner, and printable/downloadable farm reports.

## All 15 Implemented Modules

1. **Farmer Registration & Profile** — Edit farmer details, location, and switch across all **5 roles** (`Farmer`, `Agriculture Expert`, `Equipment Supplier`, `Product Seller`, `Admin`).
2. **Farm & Satellite NDVI Management** — Manage plots, soil types, acreage, and satellite vegetation health scores.
3. **AI Crop Recommendation** — Interactive N-P-K, pH, temperature, humidity, and rainfall suitability scoring with projected net profit.
4. **Soil Analysis** — Soil Health Score (`/100`), nutrient status bars, and pH/organic carbon amendments.
5. **Weather Forecast & Spray Advisory** — Hyperlocal weather across hubs (`Guntur`, `Warangal`, `Kurnool`, `Vijayawada`) with spray timing guidance and 7-day forecast.
6. **AI Plant Disease Detection** — Upload any leaf image or click 4 built-in sample leaves to inspect chlorophyll/lesion metrics, organic + chemical cures, and escalate to an Agri Expert.
7. **Fertilizer Recommendation** — Calculates exact 45kg Urea, 50kg DAP, and 50kg MOP bags plus cost estimate adjusted to soil NPK and growth stage.
8. **Smart Irrigation Management** — Toggle plot drip/sprinkler valves, track water saved, and view moisture thresholds.
9. **Crop Yield Prediction** — Simulate harvest quintals/acre, gross revenue, and net profit under drip vs flood irrigation.
10. **Market Price Prediction (Mandi Intelligence)** — Spot prices, 6-month historical curve, and 30-day AI price forecast with Hold/Sell advice.
11. **Government Schemes** — Eligibility, required documents, and application tracking for PM-KISAN, Annadata Sukhibhava / Rythu Bharosa, PMFBY, PM-KUSUM, PMKSY Drip, and KCC.
12. **Equipment Rental** — Book tractors, spray drones, combine harvesters, or publish new machinery as an Equipment Supplier.
13. **Farmer Marketplace (Buy & Sell)** — Buy certified inputs with a live cart drawer, or post your own farm harvest lots directly.
14. **AI Farming Assistant & Community** — Trilingual chatbot with **Voice Input & Read-Aloud**, plus a Farmer-to-Farmer community feed.
15. **Admin & Expert Desk** — Platform KPIs, Agriculture Expert leaf-scan verification queue, and demo reset/report export.

## Optional Full-Stack Backend + Python ML Services

### 1. Python ML Microservice (`ml-service/`)
```bash
cd ml-service
pip install -r requirements.txt
python app.py
```
Runs at `http://localhost:5001` with `/predict-crop`, `/predict-yield`, and `/detect-disease`.

### 2. Node.js + Express + MongoDB + Socket.IO (`backend/`)
```bash
cd backend
npm install
npm start
```
Serves the web app + REST APIs + Socket.IO real-time farm alerts at `http://localhost:5000`.
Optional environment variables in `backend/.env`:
- `MONGO_URI=mongodb://127.0.0.1:27017/agrismart_ai`
- `USE_MONGO=true`
- `OPENWEATHER_API_KEY=your_key_here`
- `ML_SERVICE_URL=http://127.0.0.1:5001`
