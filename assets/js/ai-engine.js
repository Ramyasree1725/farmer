window.AGRI_AI = {
  recommendCrops: function (p) {
    var crops = window.AGRI_DATA.cropsDB;
    var scored = crops.map(function (c) {
      var id = c.ideal;
      var dN = Math.abs(p.n - id.n) / 100;
      var dP = Math.abs(p.p - id.p) / 60;
      var dK = Math.abs(p.k - id.k) / 70;
      var dPh = Math.abs(p.ph - id.ph) / 2.2;
      var dT = Math.abs(p.temp - id.temp) / 14;
      var dH = Math.abs(p.hum - id.hum) / 45;
      var dR = Math.abs(p.rain - id.rain) / 150;

      var dist = dN * 0.17 + dP * 0.13 + dK * 0.13 + dPh * 0.19 + dT * 0.13 + dH * 0.1 + dR * 0.15;
      var score = Math.max(42, Math.min(98, Math.round((1 - dist) * 100)));
      var estGross = c.avgYieldQtlPerAcre * c.avgPricePerQtl * (p.acres || 1);
      var estNet = Math.round(estGross - c.costPerAcre * (p.acres || 1));

      var reasons = [];
      if (Math.abs(p.ph - id.ph) <= 0.6) reasons.push("Soil pH (" + p.ph + ") sits right in the sweet spot");
      if (Math.abs(p.rain - id.rain) <= 35) reasons.push("Rainfall matches crop water profile");
      if (p.n >= id.n - 15) reasons.push("Nitrogen supports strong vegetative canopy");
      if (reasons.length === 0) reasons.push("Manageable with targeted basal NPK & scheduled irrigation");

      return {
        crop: c,
        score: score,
        estNet: estNet,
        reason: reasons.join(" · ")
      };
    });

    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.slice(0, 3);
  },

  analyzeSoil: function (s) {
    var grade = function (val, low, high) {
      if (val < low) return { status: "Deficient", pill: "pill-red", pct: Math.max(15, Math.round((val / high) * 100)) };
      if (val > high) return { status: "High", pill: "pill-amber", pct: 95 };
      return { status: "Optimal", pill: "pill-green", pct: Math.min(92, Math.round((val / high) * 85) + 12) };
    };

    var nRes = grade(s.n, 60, 110);
    var pRes = grade(s.p, 30, 60);
    var kRes = grade(s.k, 35, 70);

    var phStatus = "Optimal (Neutral)";
    var phAdvice = "Soil pH is ideal for nutrient uptake across most Kharif & Rabi crops.";
    var phPenalty = 0;
    if (s.ph < 5.8) {
      phStatus = "Acidic Soil";
      phAdvice = "Apply 200–250 kg/acre of agricultural lime during summer ploughing to unlock Phosphorus.";
      phPenalty = 14;
    } else if (s.ph > 7.8) {
      phStatus = "Alkaline / Sodic Tendency";
      phAdvice = "Apply 250 kg/acre Gypsum + 4 tons/acre well-rotted Farmyard Manure (FYM) and leach salts.";
      phPenalty = 14;
    }

    var ocAdvice = s.oc < 0.5
      ? "Organic carbon is low (" + s.oc + "%). Incorporate green manure (dhaincha/sunhemp) or 3 tons/acre vermicompost."
      : "Good organic carbon (" + s.oc + "%), supporting healthy earthworms and root microbes.";

    var score = 96 - phPenalty;
    if (nRes.status === "Deficient") score -= 12;
    if (pRes.status === "Deficient") score -= 10;
    if (kRes.status === "Deficient") score -= 9;
    if (s.oc < 0.5) score -= 8;
    score = Math.max(38, Math.min(98, score));

    return {
      score: score,
      n: nRes,
      p: pRes,
      k: kRes,
      phStatus: phStatus,
      phAdvice: phAdvice,
      ocAdvice: ocAdvice
    };
  },

  calculateFertilizer: function (f) {
    var baseRates = {
      "Paddy (BPT-5204)": { n: 48, p: 24, k: 20 },
      "Chilli (Guntur Teja)": { n: 60, p: 30, k: 40 },
      "Cotton (Bt Hybrid)": { n: 50, p: 25, k: 25 },
      "Groundnut (Kadiri-6)": { n: 12, p: 24, k: 20 },
      "Maize (Hybrid)": { n: 55, p: 28, k: 22 }
    };
    var stageFactor = {
      basal: { n: 0.35, p: 1.0, k: 0.5, note: "Apply at sowing/transplanting and incorporate lightly into moist soil." },
      vegetative: { n: 0.4, p: 0.0, k: 0.25, note: "Split-apply when soil has light moisture; avoid right before heavy rain." },
      flowering: { n: 0.2, p: 0.0, k: 0.25, note: "Pair with Boron (1 g/L) foliar spray for stronger flower retention." },
      fruiting: { n: 0.05, p: 0.0, k: 0.35, note: "Potash boosts fruit weight, colour, and shelf life." }
    };

    var rate = baseRates[f.crop] || baseRates["Chilli (Guntur Teja)"];
    var sf = stageFactor[f.stage] || stageFactor.basal;
    var acres = Math.max(0.5, Number(f.acres) || 1);

    // Adjust slightly for existing soil reserves
    var nMult = f.soilN < 60 ? 1.15 : (f.soilN > 105 ? 0.8 : 1.0);
    var pMult = f.soilP < 30 ? 1.15 : (f.soilP > 60 ? 0.75 : 1.0);
    var kMult = f.soilK < 35 ? 1.15 : (f.soilK > 70 ? 0.8 : 1.0);

    var reqN = Math.round(rate.n * sf.n * acres * nMult);
    var reqP = Math.round(rate.p * sf.p * acres * pMult);
    var reqK = Math.round(rate.k * sf.k * acres * kMult);

    var dapKg = Math.round(reqP / 0.46);
    var nFromDap = Math.round(dapKg * 0.18);
    var remN = Math.max(0, reqN - nFromDap);
    var ureaKg = Math.round(remN / 0.46);
    var mopKg = Math.round(reqK / 0.6);

    var estCost = Math.round((ureaKg / 45) * 267 + (dapKg / 50) * 1350 + (mopKg / 50) * 1650);

    return {
      ureaKg: ureaKg,
      ureaBags: (ureaKg / 45).toFixed(1),
      dapKg: dapKg,
      dapBags: (dapKg / 50).toFixed(1),
      mopKg: mopKg,
      mopBags: (mopKg / 50).toFixed(1),
      estCost: estCost,
      stageNote: sf.note,
      microTip: "Add Zinc Sulphate (10 kg/acre) once per season if leaves show pale interveinal streaks."
    };
  },

  predictYield: function (y) {
    var cropObj = window.AGRI_DATA.cropsDB.find(function (c) { return c.name === y.crop; }) || window.AGRI_DATA.cropsDB[1];
    var acres = Math.max(0.5, Number(y.acres) || 1);

    var irrFactor = { drip: 1.18, sprinkler: 1.08, flood: 0.96, rainfed: 0.82 }[y.irrigation] || 1.0;
    var fertFactor = { optimal: 1.1, moderate: 0.96, low: 0.8 }[y.fert] || 1.0;
    var soilFactor = 0.78 + (Number(y.soilScore || 78) / 100) * 0.32;

    var qtlPerAcre = +(cropObj.avgYieldQtlPerAcre * irrFactor * fertFactor * soilFactor).toFixed(1);
    var totalQtl = +(qtlPerAcre * acres).toFixed(1);
    var grossRevenue = Math.round(totalQtl * cropObj.avgPricePerQtl);
    var totalCost = Math.round(cropObj.costPerAcre * acres * (y.irrigation === "drip" ? 0.94 : 1.0));
    var netProfit = grossRevenue - totalCost;

    var tips = [];
    if (y.irrigation !== "drip") tips.push("Switching to drip fertigation can lift yield by ~15% while cutting water use by 38%.");
    if (Number(y.soilScore) < 75) tips.push("Boosting soil organic carbon before next sowing can add 2–3 quintals/acre.");
    tips.push("Monitor weekly NDVI & early leaf spots to prevent silent 8–12% yield loss.");

    return {
      crop: cropObj,
      qtlPerAcre: qtlPerAcre,
      totalQtl: totalQtl,
      grossRevenue: grossRevenue,
      totalCost: totalCost,
      netProfit: netProfit,
      tips: tips
    };
  },

  analyzeLeafVisual: function (canvas, presetKey) {
    var ctx = canvas.getContext("2d");
    var data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    var greenPx = 0, yellowPx = 0, brownPx = 0, total = 0;

    for (var i = 0; i < data.length; i += 16) {
      var r = data[i], g = data[i + 1], b = data[i + 2];
      // Ignore near-white/light-grey background
      if (r > 220 && g > 220 && b > 220) continue;
      total++;
      if (g > r + 15 && g > b + 15) greenPx++;
      else if (r > 165 && g > 130 && b < 110) yellowPx++;
      else if (r > 70 && r > g && g >= b && r < 175) brownPx++;
    }

    total = Math.max(total, 1);
    var greenPct = Math.round((greenPx / total) * 100);
    var yellowPct = Math.round((yellowPx / total) * 100);
    var spotPct = Math.round((brownPx / total) * 100);

    var key = presetKey;
    if (!key) {
      if (spotPct >= 14) key = "early_blight";
      else if (yellowPct >= 16) key = "leaf_curl";
      else if (spotPct >= 6 && greenPct < 65) key = "rice_blast";
      else key = "healthy";
    }

    var diag = window.AGRI_DATA.leafDiseases[key];
    return {
      key: key,
      diagnosis: diag,
      metrics: {
        healthyGreenPct: greenPct,
        chlorosisYellowPct: yellowPct,
        lesionSpotPct: spotPct
      }
    };
  },

  askAssistant: function (rawText, lang, state) {
    var q = (rawText || "").toLowerCase();
    var farmerName = state.profile.name;
    var city = state.city || "Guntur";
    var w = window.AGRI_DATA.weatherCities[city] || window.AGRI_DATA.weatherCities.Guntur;

    var isTe = lang === "te" || /[\u0C00-\u0C7F]/.test(rawText);
    var isHi = lang === "hi" || /[\u0900-\u097F]/.test(rawText);

    // Intent matching
    if (q.includes("curl") || q.includes("thrips") || q.includes("ముడత") || q.includes("మిరప") || q.includes("chilli") || q.includes("मिर्च")) {
      if (isTe) {
        return farmerName + " గారు, మిరప ఆకు ముడత (తామర పురుగులు/తెల్లదోమ) కోసం ఎకరానికి 15 పసుపు & నీలం జిగురు అట్టలు పెట్టండి. ఉదయం 6:30–8:30 మధ్య నీమ్ ఆయిల్ 1500 ppm (లీటరుకు 3 మి.లీ) లేదా స్పిన్సోసాడ్ (0.3 మి.లీ/లీ) పిచికారీ చేయండి. యూరియా ఎక్కువ వేయకండి.";
      }
      if (isHi) {
        return farmerName + " जी, मिर्च में पत्ती मरोड़ (थ्रिप्स/सफेद मक्खी) रोकने के लिए प्रति एकड़ 15 पीले-नीले चिपचिपे ट्रैप लगाएं और सुबह नीम तेल 1500 ppm (3 ml/लीटर) का छिड़काव करें। अतिरिक्त यूरिया अभी रोकें।";
      }
      return "For Chilli leaf curl & thrips on your East Canal Plot: place 15 yellow + blue sticky traps per acre, spray Neem Oil 1500 ppm (3 ml/L) early morning (" + w.sprayWindow + "), and avoid excess urea which attracts sucking pests.";
    }

    if (q.includes("rain") || q.includes("weather") || q.includes("spray") || q.includes("వర్షం") || q.includes("వాతావరణం") || q.includes("मौसम") || q.includes("बारिश")) {
      if (isTe) {
        return city + "లో ప్రస్తుతం ఉష్ణోగ్రత " + w.temp + "°C, తేమ " + w.humidity + "%. రాబోయే 48 గంటల్లో " + w.rain48hMm + " మి.మీ వర్ష సూచన ఉంది. " + w.sprayWindow + ". గురువారం మధ్యాహ్నం ఎరువులు వేయడం వాయిదా వేయండి.";
      }
      if (isHi) {
        return city + " में अभी तापमान " + w.temp + "°C और नमी " + w.humidity + "% है। अगले 48 घंटों में " + w.rain48hMm + " mm बारिश की संभावना है। छिड़काव का सही समय: 6:00–9:00 AM।";
      }
      return city + " is currently " + w.temp + "°C with " + w.humidity + "% humidity and " + w.rain48hMm + " mm rain expected in 48h. " + w.advisory;
    }

    if (q.includes("price") || q.includes("mandi") || q.includes("rate") || q.includes("ధర") || q.includes("మార్కెట్") || q.includes("भाव") || q.includes("मंडी")) {
      if (isTe) {
        return "ఈ రోజు గుంటూరు తేజ మిరప ధర క్వింటాకు ₹16,800 (గత నెల కంటే +₹1,200 ఎక్కువ). AI అంచనా ప్రకారం 2 వారాల్లో ₹17,450 వరకు వెళ్ళవచ్చు — వీలైతే 10 రోజులు హోల్డ్ చేయడం మంచిది. వరి (BPT-5204) ₹2,380/క్వింటా వద్ద స్థిరంగా ఉంది.";
      }
      if (isHi) {
        return "आज गुंटूर तेजा मिर्च का मंडी भाव ₹16,800/क्विंटल है और AI अनुमान के अनुसार 14 दिनों में ₹17,450 तक जा सकता है। धान (सांबा मसूरी) ₹2,380/क्विंटल पर स्थिर है।";
      }
      return "Today's Guntur Teja Chilli rate is ₹16,800/qtl (up ₹1,200 from last month) with a 30-day AI target of ₹17,450 — holding 10–14 days looks favorable. BPT-5204 Paddy is steady at ₹2,380/qtl.";
    }

    if (q.includes("fertilizer") || q.includes("urea") || q.includes("dap") || q.includes("paddy") || q.includes("ఎరువు") || q.includes("యూరియా") || q.includes("వరి") || q.includes("खाद") || q.includes("धान")) {
      if (isTe) {
        return "వరి పానిక్ దశలో ఎకరానికి 20 కిలోల యూరియా + 15 కిలోల పొటాష్ (MOP) వేయండి. వర్షం ముందు యూరియా చల్లకండి — పలచటి నీటిలోనే వేయడం వల్ల పోషకాలు వృథా కావు.";
      }
      if (isHi) {
        return "धान की बाली निकलने की अवस्था में प्रति एकड़ 20 किग्रा यूरिया + 15 किग्रा पोटाश (MOP) दें। भारी बारिश से पहले खाद न डालें ताकि पोषक तत्व बह न जाएं।";
      }
      return "For BPT-5204 Paddy at panicle initiation, split-apply ~20 kg Urea + 15 kg MOP per acre in shallow standing water (2–3 cm). You can calculate exact bag counts in the Fertilizer Planner module.";
    }

    if (q.includes("scheme") || q.includes("pm-kisan") || q.includes("subsidy") || q.includes("పథకం") || q.includes("సబ్సిడీ") || q.includes("योजना")) {
      if (isTe) {
        return "మీ ప్రొఫైల్ ప్రకారం PM-KISAN (₹6,000/సం.), అన్నదాత సుఖీభవ మరియు PMKSY డ్రిప్ సబ్సిడీ (55–90%)కు మీరు అర్హులు. 'Govt Schemes' ట్యాబ్‌లో డాక్యుమెంట్లు చెక్ చేసి దరఖాస్తు చేయండి.";
      }
      return "Based on your profile, you are eligible for PM-KISAN (₹6,000/yr), Annadata Sukhibhava, PM-KUSUM Solar Pump (60% subsidy), and PMKSY Drip Subsidy (55–90%). Open Govt Schemes to check required documents.";
    }

    if (isTe) {
      return "నమస్కారం " + farmerName + " గారు! మీ " + state.plots.length + " పొలాల ఆరోగ్యం సగటున బాగుంది. ఈ రోజు తూర్పు కాలువ పొలం (మిరప) మట్టి తేమ 34% వద్ద ఉంది కాబట్టి రేపు ఉదయం డ్రిప్ వేయండి. మీరు ఆకు ఫోటో స్కాన్, ఎరువుల లెక్క, మండీ ధరలు లేదా పథకాల గురించి నన్ను అడగొచ్చు!";
    }
    if (isHi) {
      return "नमस्ते " + farmerName + " जी! आपके " + state.plots.length + " खेतों की औसत सेहत अच्छी है। मिर्च वाले खेत की नमी 34% है, इसलिए कल सुबह ड्रिप चलाएं। आप मुझसे पत्ती रोग, खाद मात्रा, मंडी भाव या सरकारी योजना पूछ सकते हैं!";
    }
    return "Hello " + farmerName + "! Across your " + state.plots.length + " plots in " + city + ", your East Canal Chilli plot is at 34% moisture (best to run drip tomorrow 6 AM). Ask me about crop diseases, exact urea/DAP bags, mandi price trends, weather spray windows, or government subsidies!";
  }
};
