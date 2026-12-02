window.AGRI_DATA = {
  roles: {
    farmer: {
      id: "farmer",
      name: "Ramu Naidu",
      teName: "రాము నాయుడు",
      village: "Pedakakani, Guntur",
      phone: "+91 98480 44129",
      experience: "14 Years",
      badge: "Verified Farmer · KYC Done"
    },
    expert: {
      id: "expert",
      name: "Dr. Lakshmi Narayana",
      teName: "డా. లక్ష్మీ నారాయణ",
      village: "ANGRAU Agri Research, Lam",
      phone: "+91 94401 77812",
      experience: "19 Years · Plant Pathology",
      badge: "Senior Agri Scientist"
    },
    supplier: {
      id: "supplier",
      name: "Srinivas Agri Rentals",
      teName: "శ్రీనివాస్ ట్రాక్టర్ & డ్రోన్",
      village: "Tenali Highway Hub",
      phone: "+91 99890 11204",
      experience: "8 Machines Active",
      badge: "Verified Equipment Partner"
    },
    seller: {
      id: "seller",
      name: "Kisan Seva Kendra",
      teName: "కిసాన్ సేవా కేంద్రం",
      village: "Guntur Market Yard Rd",
      phone: "+91 90005 33890",
      experience: "Authorized Input Dealer",
      badge: "Licensed Agri Seller"
    },
    admin: {
      id: "admin",
      name: "Kavya Reddy (State Ops)",
      teName: "కావ్య రెడ్డి (అడ్మిన్)",
      village: "AgriSmart Command Center",
      phone: "+91 91210 55001",
      experience: "Platform Governance",
      badge: "Super Admin"
    }
  },

  initialPlots: [
    {
      id: "P1",
      name: "East Canal Plot",
      teName: "తూర్పు కాలువ పొలం",
      acres: 3.5,
      soilType: "Black Cotton (Regur)",
      crop: "Guntur Teja Chilli",
      stage: "Flowering & Fruiting",
      sownDate: "2026-08-18",
      irrigationType: "Drip",
      moisture: 34,
      ndvi: 0.78,
      valveOpen: false,
      lastWatered: "2 days ago"
    },
    {
      id: "P2",
      name: "Tank Bund Field",
      teName: "చెరువు కట్ట పొలం",
      acres: 2.0,
      soilType: "Alluvial Clay Loam",
      crop: "BPT-5204 Samba Masuri Paddy",
      stage: "Panicle Initiation",
      sownDate: "2026-07-24",
      irrigationType: "Canal + AWD",
      moisture: 68,
      ndvi: 0.84,
      valveOpen: true,
      lastWatered: "Active today"
    },
    {
      id: "P3",
      name: "Red Loam Upland",
      teName: "ఎర్ర నేల మెట్ట పొలం",
      acres: 1.5,
      soilType: "Red Sandy Loam",
      crop: "Groundnut (Kadiri-6)",
      stage: "Pod Filling",
      sownDate: "2026-09-02",
      irrigationType: "Sprinkler",
      moisture: 47,
      ndvi: 0.71,
      valveOpen: false,
      lastWatered: "Yesterday 6:15 AM"
    }
  ],

  weatherCities: {
    Guntur: {
      temp: 29,
      feelsLike: 31,
      humidity: 66,
      windKmh: 11,
      rain48hMm: 14,
      uv: "Moderate (5)",
      sprayWindow: "Best Window: 6:00 AM – 9:00 AM",
      advisory: "Light cloud cover tomorrow afternoon. Finish foliar micronutrients before 9 AM; avoid urea top-dressing Thursday afternoon.",
      forecast: [
        { day: "Today", icon: "🌤️", max: 30, min: 22, rain: 10 },
        { day: "Thu", icon: "🌦️", max: 28, min: 21, rain: 65 },
        { day: "Fri", icon: "⛅", max: 29, min: 21, rain: 20 },
        { day: "Sat", icon: "☀️", max: 31, min: 22, rain: 5 },
        { day: "Sun", icon: "☀️", max: 32, min: 23, rain: 5 },
        { day: "Mon", icon: "🌤️", max: 30, min: 22, rain: 15 },
        { day: "Tue", icon: "🌧️", max: 27, min: 20, rain: 75 }
      ]
    },
    Warangal: {
      temp: 27,
      feelsLike: 28,
      humidity: 61,
      windKmh: 9,
      rain48hMm: 6,
      uv: "High (7)",
      sprayWindow: "Best Window: 6:00 AM – 9:30 AM",
      advisory: "Dry sunny stretch for the next 4 days — ideal for cotton picking and turmeric curing.",
      forecast: [
        { day: "Today", icon: "☀️", max: 29, min: 19, rain: 5 },
        { day: "Thu", icon: "🌤️", max: 30, min: 20, rain: 10 },
        { day: "Fri", icon: "☀️", max: 31, min: 20, rain: 5 },
        { day: "Sat", icon: "☀️", max: 31, min: 21, rain: 5 },
        { day: "Sun", icon: "⛅", max: 29, min: 20, rain: 25 },
        { day: "Mon", icon: "🌦️", max: 27, min: 19, rain: 55 },
        { day: "Tue", icon: "🌤️", max: 28, min: 19, rain: 15 }
      ]
    },
    Kurnool: {
      temp: 31,
      feelsLike: 33,
      humidity: 52,
      windKmh: 15,
      rain48hMm: 2,
      uv: "High (8)",
      sprayWindow: "Caution: Wind > 14 km/h after 10 AM",
      advisory: "Low humidity and warm breeze. Run drip irrigation for groundnut and chilli in early morning hours to cut evaporation.",
      forecast: [
        { day: "Today", icon: "☀️", max: 32, min: 21, rain: 0 },
        { day: "Thu", icon: "☀️", max: 33, min: 22, rain: 5 },
        { day: "Fri", icon: "🌤️", max: 32, min: 21, rain: 10 },
        { day: "Sat", icon: "☀️", max: 33, min: 22, rain: 5 },
        { day: "Sun", icon: "⛅", max: 31, min: 21, rain: 20 },
        { day: "Mon", icon: "🌦️", max: 29, min: 20, rain: 45 },
        { day: "Tue", icon: "🌤️", max: 30, min: 20, rain: 15 }
      ]
    },
    Vijayawada: {
      temp: 28,
      feelsLike: 31,
      humidity: 72,
      windKmh: 10,
      rain48hMm: 18,
      uv: "Moderate (5)",
      sprayWindow: "Good: 6:30 AM – 8:45 AM",
      advisory: "Coastal moisture favors paddy blast if dense canopy stays wet. Keep field bunds clean and drain excess water before Friday.",
      forecast: [
        { day: "Today", icon: "⛅", max: 29, min: 23, rain: 30 },
        { day: "Thu", icon: "🌧️", max: 27, min: 22, rain: 80 },
        { day: "Fri", icon: "🌦️", max: 28, min: 22, rain: 45 },
        { day: "Sat", icon: "🌤️", max: 30, min: 23, rain: 15 },
        { day: "Sun", icon: "☀️", max: 31, min: 23, rain: 10 },
        { day: "Mon", icon: "🌤️", max: 30, min: 22, rain: 20 },
        { day: "Tue", icon: "🌦️", max: 28, min: 22, rain: 55 }
      ]
    }
  },

  cropsDB: [
    {
      name: "Paddy (BPT-5204)",
      teName: "వరి (సాంబ మసూరి)",
      hiName: "धान (सांबा मसूरी)",
      ideal: { n: 90, p: 45, k: 45, ph: 6.4, temp: 27, hum: 78, rain: 160 },
      durationDays: 135,
      waterNeed: "High",
      avgYieldQtlPerAcre: 26,
      avgPricePerQtl: 2380,
      costPerAcre: 24500
    },
    {
      name: "Chilli (Guntur Teja)",
      teName: "మిరప (గుంటూరు తేజ)",
      hiName: "मिर्च (गुंटूर तेजा)",
      ideal: { n: 85, p: 45, k: 55, ph: 6.6, temp: 29, hum: 62, rain: 85 },
      durationDays: 160,
      waterNeed: "Moderate (Drip Ideal)",
      avgYieldQtlPerAcre: 22,
      avgPricePerQtl: 16800,
      costPerAcre: 68000
    },
    {
      name: "Cotton (Bt Hybrid)",
      teName: "పత్తి (బీటీ హైబ్రిడ్)",
      hiName: "कपास (बीटी हाइब्रिड)",
      ideal: { n: 75, p: 40, k: 45, ph: 7.1, temp: 30, hum: 58, rain: 75 },
      durationDays: 165,
      waterNeed: "Moderate",
      avgYieldQtlPerAcre: 12,
      avgPricePerQtl: 7350,
      costPerAcre: 31000
    },
    {
      name: "Groundnut (Kadiri-6)",
      teName: "వేరుశనగ (కదిరి-6)",
      hiName: "मूंगफली (कदिरी-6)",
      ideal: { n: 35, p: 50, k: 40, ph: 6.5, temp: 28, hum: 55, rain: 65 },
      durationDays: 110,
      waterNeed: "Low–Moderate",
      avgYieldQtlPerAcre: 11,
      avgPricePerQtl: 6450,
      costPerAcre: 21000
    },
    {
      name: "Maize (Hybrid)",
      teName: "మొక్కజొన్న",
      hiName: "मक्का (हाइब्रिड)",
      ideal: { n: 95, p: 48, k: 42, ph: 6.5, temp: 26, hum: 65, rain: 95 },
      durationDays: 105,
      waterNeed: "Moderate",
      avgYieldQtlPerAcre: 30,
      avgPricePerQtl: 2240,
      costPerAcre: 19500
    },
    {
      name: "Turmeric (Salem/Duggirala)",
      teName: "పసుపు (దుగ్గిరాల)",
      hiName: "हल्दी",
      ideal: { n: 80, p: 50, k: 70, ph: 6.2, temp: 26, hum: 74, rain: 130 },
      durationDays: 230,
      waterNeed: "Moderate–High",
      avgYieldQtlPerAcre: 24,
      avgPricePerQtl: 13400,
      costPerAcre: 72000
    },
    {
      name: "Black Gram (Minumu)",
      teName: "మినుము",
      hiName: "उड़द",
      ideal: { n: 25, p: 45, k: 30, ph: 6.8, temp: 27, hum: 60, rain: 55 },
      durationDays: 75,
      waterNeed: "Low (Residual Moisture)",
      avgYieldQtlPerAcre: 6.5,
      avgPricePerQtl: 7600,
      costPerAcre: 11500
    }
  ],

  mandiPrices: [
    {
      crop: "Guntur Teja Chilli",
      mandi: "Guntur Mirchi Yard",
      current: 16800,
      prevMonth: 15600,
      forecast30d: 17450,
      signal: "Hold 10–14 days",
      trend: [14200, 14900, 15100, 15600, 16250, 16800, 17450]
    },
    {
      crop: "Paddy (Samba Masuri)",
      mandi: "Tenali / Vijayawada",
      current: 2380,
      prevMonth: 2300,
      forecast30d: 2440,
      signal: "Steady · MSP Protected",
      trend: [2180, 2220, 2260, 2300, 2340, 2380, 2440]
    },
    {
      crop: "Cotton (Long Staple)",
      mandi: "Warangal Enamul",
      current: 7350,
      prevMonth: 7480,
      forecast30d: 7600,
      signal: "Gradual Recovery",
      trend: [7650, 7550, 7500, 7480, 7390, 7350, 7600]
    },
    {
      crop: "Turmeric (Finger)",
      mandi: "Duggirala / Nizamabad",
      current: 13400,
      prevMonth: 12500,
      forecast30d: 14100,
      signal: "Strong Export Demand",
      trend: [11200, 11800, 12100, 12500, 13000, 13400, 14100]
    },
    {
      crop: "Groundnut Pods",
      mandi: "Kurnool Adoni Mandi",
      current: 6450,
      prevMonth: 6320,
      forecast30d: 6580,
      signal: "Good Time to Sell",
      trend: [6050, 6150, 6220, 6320, 6400, 6450, 6580]
    }
  ],

  schemes: [
    {
      id: "SCH1",
      name: "PM-KISAN Samman Nidhi",
      category: "Direct Income Support",
      benefit: "₹6,000 / year in 3 installments",
      eligibility: "All landholding farmer families with valid Aadhaar & e-KYC.",
      docs: ["Aadhaar Card", "Land Passbook (ROR-1B)", "Bank Passbook (DBT Linked)"],
      status: "Eligible · Active"
    },
    {
      id: "SCH2",
      name: "Annadata Sukhibhava / Rythu Bharosa",
      category: "State Crop Investment",
      benefit: "₹13,500 – ₹20,000 / year (incl. PM-KISAN)",
      eligibility: "Registered landowners & tenant farmers (CCRC card holders).",
      docs: ["Aadhaar", "Pattadar Passbook or CCRC", "e-Crop Registration"],
      status: "Apply / Verify e-Crop"
    },
    {
      id: "SCH3",
      name: "PMFBY Crop Insurance",
      category: "Weather & Yield Insurance",
      benefit: "Full crop loss cover (Farmer pays only 1.5%–2% premium)",
      eligibility: "Kharif & Rabi notified crops before cutoff date.",
      docs: ["Sowing Certificate", "Land Record", "Bank Account"],
      status: "Open for Rabi"
    },
    {
      id: "SCH4",
      name: "PM-KUSUM Solar Pump Subsidy",
      category: "Irrigation & Clean Energy",
      benefit: "Up to 60% subsidy on 3HP–7.5HP solar water pumps",
      eligibility: "Farmers with borewell / open well & agricultural land.",
      docs: ["Aadhaar", "Land Survey No.", "Water Source Certificate"],
      status: "Accepting Applications"
    },
    {
      id: "SCH5",
      name: "Micro Irrigation Drip Subsidy (PMKSY)",
      category: "Water Conservation",
      benefit: "55% to 90% subsidy on Drip & Sprinkler kits",
      eligibility: "Small & marginal farmers up to 5 hectares.",
      docs: ["Aadhaar", "1B Adangal", "Quotation from empaneled vendor"],
      status: "Eligible · Priority"
    },
    {
      id: "SCH6",
      name: "Kisan Credit Card (KCC)",
      category: "Low-Interest Crop Loan",
      benefit: "Up to ₹3 Lakh @ 4% effective interest on timely repayment",
      eligibility: "Owner cultivators, tenant farmers, oral lessees.",
      docs: ["KYC ID", "Land / Cultivation Proof", "2 Passport Photos"],
      status: "Pre-Qualified"
    }
  ],

  equipment: [
    {
      id: "EQ1",
      name: "John Deere 5310 (55 HP) + Rotavator",
      owner: "Srinivas Agri Rentals",
      location: "Pedakakani (4 km away)",
      ratePerHour: 950,
      ratePerDay: 6200,
      driverIncluded: true,
      rating: 4.9,
      available: true
    },
    {
      id: "EQ2",
      name: "Agri Spray Drone (10L Tank, 1 Acre / 8 min)",
      owner: "Vyoma Precision Drone Hub",
      location: "Guntur Bypass (7 km away)",
      ratePerHour: 1200,
      ratePerDay: 5500,
      driverIncluded: true,
      rating: 4.8,
      available: true
    },
    {
      id: "EQ3",
      name: "Kubota Harvester DC-68G (Paddy Special)",
      owner: "Lakshmi Narasimha Machinery",
      location: "Tenali (11 km away)",
      ratePerHour: 2200,
      ratePerDay: 14500,
      driverIncluded: true,
      rating: 4.7,
      available: true
    },
    {
      id: "EQ4",
      name: "Tractor-Mounted Pneumatic Seed Drill",
      owner: "Rythu Mithra Custom Hiring",
      location: "Mangalagiri (9 km away)",
      ratePerHour: 700,
      ratePerDay: 4400,
      driverIncluded: false,
      rating: 4.6,
      available: true
    }
  ],

  marketplaceProducts: [
    {
      id: "MK1",
      type: "input",
      name: "Neem-Coated Trichoderma Viride (Bio-Fungicide)",
      seller: "Kisan Seva Kendra, Guntur",
      price: 380,
      unit: "1 kg pack",
      stock: 42,
      badge: "Organic Certified"
    },
    {
      id: "MK2",
      type: "input",
      name: "19:19:19 Water Soluble NPK + Boron",
      seller: "Kisan Seva Kendra, Guntur",
      price: 165,
      unit: "1 kg pouch",
      stock: 85,
      badge: "Drip & Foliar"
    },
    {
      id: "MK3",
      type: "input",
      name: "16mm Inline Drip Lateral Kit (1 Acre Pack)",
      seller: "Godavari Micro Irrigation",
      price: 9800,
      unit: "1 Acre Bundle",
      stock: 12,
      badge: "ISI Certified"
    },
    {
      id: "MK4",
      type: "input",
      name: "Yellow & Blue Sticky Pest Traps (Pack of 25)",
      seller: "Kisan Seva Kendra, Guntur",
      price: 290,
      unit: "25 Sheets",
      stock: 60,
      badge: "Sucking Pest Control"
    },
    {
      id: "MK5",
      type: "produce",
      name: "Sun-Dried Guntur Teja Chilli (Grade-A)",
      seller: "Ramu Naidu (Pedakakani)",
      price: 16600,
      unit: "per Quintal",
      stock: 18,
      badge: "Farm Direct"
    },
    {
      id: "MK6",
      type: "produce",
      name: "BPT-5204 Aged Paddy Grain (Moisture 13%)",
      seller: "Venkateswara Rao (Tenali)",
      price: 2420,
      unit: "per Quintal",
      stock: 45,
      badge: "Clean Lot"
    }
  ],

  communityPosts: [
    {
      id: "C1",
      author: "Subba Rao · Chilakaluripet",
      role: "Farmer",
      time: "2 hours ago",
      title: "Yellow sticky traps + Neem oil 1500 ppm saved my chilli plot from thrips!",
      body: "Instead of spraying harsh chemicals every 5 days, I placed 15 sticky traps/acre and sprayed neem oil at 6:30 AM. Saved ₹2,800 this month and flowers look healthy.",
      likes: 28,
      reply: "Dr. Lakshmi Narayana (Expert): Great integrated pest management! Keep checking undersides of top leaves every 4 days."
    },
    {
      id: "C2",
      author: "Anitha Devi · Warangal",
      role: "Farmer",
      time: "Yesterday",
      title: "Sharing AWD pipe method experience in Samba Masuri Paddy",
      body: "Using a simple perforated PVC pipe to check water below root zone cut my borewell pumping hours by 30% without losing a single kilo of yield.",
      likes: 41,
      reply: "Ramu Naidu: Trying this on my Tank Bund plot this season!"
    }
  ],

  notifications: [
    {
      id: "N1",
      type: "weather",
      time: "12 mins ago",
      title: "Rain Alert for Thursday Afternoon",
      text: "65% rain chance in Guntur. Pause urea top-dressing on East Canal Plot to prevent runoff."
    },
    {
      id: "N2",
      type: "irrigation",
      time: "1 hour ago",
      title: "Chilli Plot Moisture at 34%",
      text: "Schedule 22 mm drip cycle tomorrow 6:00 AM – 7:30 AM for optimal flowering."
    },
    {
      id: "N3",
      type: "market",
      time: "3 hours ago",
      title: "Guntur Teja Chilli Up +₹550/qtl",
      text: "Spot prices reached ₹16,800/qtl today. AI forecast expects ₹17,450 in 2 weeks."
    }
  ],

  leafDiseases: {
    healthy: {
      name: "Healthy Crop Leaf",
      teName: "ఆరోగ్యకరమైన ఆకు",
      confidence: 96,
      severity: "None",
      summary: "Uniform chlorophyll distribution with no necrotic spots, chlorosis halo, or curling lesions detected.",
      organic: "Continue balanced vermicompost & preventive neem oil (3 ml/L) once every 15 days.",
      chemical: "No fungicide or pesticide needed. Save your input cost!",
      prevention: "Maintain morning irrigation and inspect leaf undersides weekly."
    },
    early_blight: {
      name: "Early Blight (Alternaria solani)",
      teName: "ఆకు మచ్చ తెగులు (Early Blight)",
      confidence: 92,
      severity: "Moderate",
      summary: "Concentric brown target-like lesions with surrounding yellow chlorotic halos detected on lower/mid foliage.",
      organic: "Prune heavily infected lower leaves; spray Trichoderma viride (5 g/L) or copper-based organic formulation early morning.",
      chemical: "Spray Mancozeb 75% WP (2.5 g/L) or Azoxystrobin + Difenoconazole (1 ml/L) at 10-day interval.",
      prevention: "Avoid overhead evening irrigation; mulch soil surface to prevent soil splash onto leaves."
    },
    leaf_curl: {
      name: "Chilli Leaf Curl / Thrips Complex",
      teName: "మిరప ఆకు ముడత (వైరస్ / తామర పురుగులు)",
      confidence: 89,
      severity: "High",
      summary: "Upward/downward puckering, pale yellowing, and stunted leaf lamina typical of whitefly/thrips vector pressure.",
      organic: "Install 15 yellow + blue sticky traps/acre; spray Neem Oil 1500 ppm (3 ml/L) + Beauveria bassiana.",
      chemical: "Spray Imidacloprid 17.8% SL (0.5 ml/L) or Spinosad 45% SC (0.3 ml/L) rotated with Fipronil; never mix 3 chemicals.",
      prevention: "Uproot severely curled virus plants early and avoid excess nitrogen."
    },
    rice_blast: {
      name: "Paddy Leaf Blast (Magnaporthe oryzae)",
      teName: "వరి అగ్గి తెగులు (Rice Blast)",
      confidence: 91,
      severity: "Moderate–High",
      summary: "Spindle-shaped lesions with greyish centers and dark brown margins characteristic of rice blast.",
      organic: "Spray Pseudomonas fluorescens (10 g/L) and pause excess urea top-dressing immediately.",
      chemical: "Spray Tricyclazole 75% WP (0.6 g/L) or Isoprothiolane 40% EC (1.5 ml/L) in calm morning hours.",
      prevention: "Maintain wider spacing, treat seeds before sowing, and avoid excess nitrogen during high humidity."
    }
  }
};
