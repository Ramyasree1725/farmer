(function () {
  var STORAGE_KEY = "agrismart_ai_state_v1";

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatINR(num) {
    return "₹" + Math.round(Number(num) || 0).toLocaleString("en-IN");
  }

  function loadState() {
    var base = {
      lang: "en",
      role: "farmer",
      activeModule: "overview",
      city: "Guntur",
      profile: Object.assign({}, window.AGRI_DATA.roles.farmer),
      plots: JSON.parse(JSON.stringify(window.AGRI_DATA.initialPlots)),
      soil: { n: 64, p: 36, k: 42, ph: 6.7, oc: 0.58, ec: 0.42 },
      cropRecInput: { n: 80, p: 45, k: 50, ph: 6.6, temp: 29, hum: 64, rain: 90, acres: 3.5 },
      fertInput: { crop: "Chilli (Guntur Teja)", stage: "flowering", acres: 3.5 },
      yieldInput: { crop: "Chilli (Guntur Teja)", acres: 3.5, soilScore: 82, irrigation: "drip", fert: "optimal" },
      selectedMandiCrop: "Guntur Teja Chilli",
      schemeStatuses: { SCH1: "Active · ₹2,000 Received", SCH2: "Pending e-Crop Check" },
      bookings: [
        { id: "BK-104", machine: "Agri Spray Drone (10L Tank, 1 Acre / 8 min)", date: "2026-12-04", duration: "2 Hours", total: 2400, status: "Confirmed" }
      ],
      equipmentList: JSON.parse(JSON.stringify(window.AGRI_DATA.equipment)),
      products: JSON.parse(JSON.stringify(window.AGRI_DATA.marketplaceProducts)),
      cart: [],
      orders: [],
      community: JSON.parse(JSON.stringify(window.AGRI_DATA.communityPosts)),
      notifications: JSON.parse(JSON.stringify(window.AGRI_DATA.notifications)),
      expertQueue: [
        { id: "EX-11", farmer: "Koteswara Rao (Narasaraopet)", crop: "Chilli", suspect: "Chilli Leaf Curl / Thrips Complex", note: "Upper leaves curling after recent drizzle", status: "Pending Expert Review" }
      ],
      chatHistory: [
        {
          sender: "ai",
          text: "నమస్కారం! Welcome to AgriSmart AI Sahayak. Ask me anything about your crops, leaf symptoms, fertilizer bags, weather spray timing, or today's mandi rates — in Telugu, English, or Hindi."
        }
      ],
      lastDiseaseScan: null,
      aiScanCount: 142,
      journalNotes: [
        { date: "Yesterday · 6:40 AM", text: "Placed 15 yellow sticky traps in East Canal Chilli plot before flowering." },
        { date: "3 days ago", text: "Applied 2 bags neem-coated urea + zinc check on Tank Bund Paddy." }
      ]
    };

    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        var parsed = JSON.parse(saved);
        return Object.assign(base, parsed);
      }
    } catch (e) {}
    return base;
  }

  window.APP_STATE = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(window.APP_STATE));
    } catch (e) {}
  }

  function showToast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      el.classList.remove("show");
    }, 3000);
  }

  function getNavConfig() {
    return [
      {
        group: t("grpCore"),
        items: [
          { id: "overview", icon: "🌾", label: t("navOverview") },
          { id: "profile", icon: "👨‍🌾", label: t("navProfile") },
          { id: "farms", icon: "🛰️", label: t("navFarms"), pill: window.APP_STATE.plots.length },
          { id: "weather", icon: "🌦️", label: t("navWeather") }
        ]
      },
      {
        group: t("grpAI"),
        items: [
          { id: "disease", icon: "🔬", label: t("navDisease"), pill: "AI" },
          { id: "crop-rec", icon: "🌱", label: t("navCropRec") },
          { id: "soil", icon: "🧪", label: t("navSoil") },
          { id: "fertilizer", icon: "🧺", label: t("navFertilizer") },
          { id: "irrigation", icon: "💧", label: t("navIrrigation") },
          { id: "yield", icon: "📊", label: t("navYield") }
        ]
      },
      {
        group: t("grpEcon"),
        items: [
          { id: "market", icon: "📈", label: t("navMarket") },
          { id: "schemes", icon: "🏛️", label: t("navSchemes") },
          { id: "rental", icon: "🚜", label: t("navRental") },
          { id: "marketplace", icon: "🛒", label: t("navMarketPlace") }
        ]
      },
      {
        group: t("grpPlatform"),
        items: [
          { id: "assistant", icon: "🎙️", label: t("navAssistant") },
          { id: "admin", icon: "🛡️", label: t("navAdmin") }
        ]
      }
    ];
  }

  function renderSidebar() {
    var nav = document.getElementById("sidebarNav");
    var groups = getNavConfig();
    var html = "";
    groups.forEach(function (grp) {
      html += '<div class="nav-group-label">' + esc(grp.group) + "</div>";
      grp.items.forEach(function (item) {
        var active = window.APP_STATE.activeModule === item.id ? " active" : "";
        html += '<button class="nav-item' + active + '" data-nav="' + item.id + '">' +
          '<span class="nav-icon">' + item.icon + "</span>" +
          "<span>" + esc(item.label) + "</span>" +
          (item.pill !== undefined ? '<span class="nav-pill">' + esc(item.pill) + "</span>" : "") +
          "</button>";
      });
    });
    nav.innerHTML = html;

    var brandSub = document.getElementById("brandSubText");
    if (brandSub) brandSub.textContent = t("brandSub");

    var p = window.APP_STATE.profile;
    document.getElementById("miniName").textContent = window.APP_STATE.lang === "te" && p.teName ? p.teName : p.name;
    document.getElementById("miniRole").textContent = t("role" + capitalize(window.APP_STATE.role)) + " · " + p.village;
    document.getElementById("miniAvatar").textContent = (p.name || "R").charAt(0).toUpperCase();
  }

  function capitalize(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function renderTopbar() {
    var w = window.AGRI_DATA.weatherCities[window.APP_STATE.city] || window.AGRI_DATA.weatherCities.Guntur;
    document.getElementById("weatherChipText").textContent = window.APP_STATE.city + " · " + w.temp + "°C";
    document.getElementById("notifCount").textContent = window.APP_STATE.notifications.length;
    var cartQty = window.APP_STATE.cart.reduce(function (sum, it) { return sum + it.qty; }, 0);
    document.getElementById("cartCount").textContent = cartQty;

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.lang === window.APP_STATE.lang);
    });

    var roleSel = document.getElementById("roleSwitcher");
    if (roleSel) roleSel.value = window.APP_STATE.role;

    var activeItem = null;
    getNavConfig().forEach(function (g) {
      g.items.forEach(function (it) {
        if (it.id === window.APP_STATE.activeModule) activeItem = it;
      });
    });
    document.getElementById("pageHeading").textContent = activeItem ? activeItem.icon + " " + activeItem.label : "AgriSmart AI";
    document.getElementById("pageSub").textContent = window.APP_STATE.profile.village + " · " + window.APP_STATE.profile.badge;
  }

  function greetingText() {
    var hr = new Date().getHours();
    var greet = hr < 12 ? t("helloMorning") : (hr < 17 ? t("helloAfternoon") : t("helloEvening"));
    var p = window.APP_STATE.profile;
    var displayName = window.APP_STATE.lang === "te" && p.teName ? p.teName + " గారు" : p.name;
    return greet + ", " + displayName + "!";
  }

  function heroFarmSvg() {
    return '<div class="hero-scene" aria-hidden="true">' +
      '<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="158" cy="42" r="22" fill="#FDE047" fill-opacity="0.92"/>' +
        '<circle cx="158" cy="42" r="32" fill="#FEF08A" fill-opacity="0.22"/>' +
        '<path d="M12 118C48 92 88 88 134 104C166 115 190 105 210 96V140H12V118Z" fill="#4ADE80" fill-opacity="0.32"/>' +
        '<path d="M12 128C56 105 112 108 164 124C185 130 200 126 210 122V144H12V128Z" fill="#86EFAC" fill-opacity="0.45"/>' +
        '<path d="M46 122V86M46 102L36 92M46 96L57 87" stroke="#ECFDF5" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M84 124V80M84 100L73 89M84 93L96 84" stroke="#ECFDF5" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M122 126V86M122 104L112 94M122 98L132 89" stroke="#ECFDF5" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="155" y="92" width="28" height="22" rx="4" fill="#FEF3C7"/>' +
        '<path d="M150 94L169 78L188 94H150Z" fill="#F59E0B"/>' +
      '</svg>' +
    '</div>';
  }

  function renderOverview() {
    var st = window.APP_STATE;
    var avgMoisture = Math.round(st.plots.reduce(function (a, b) { return a + b.moisture; }, 0) / Math.max(st.plots.length, 1));
    var avgNdvi = (st.plots.reduce(function (a, b) { return a + b.ndvi; }, 0) / Math.max(st.plots.length, 1)).toFixed(2);
    var w = window.AGRI_DATA.weatherCities[st.city] || window.AGRI_DATA.weatherCities.Guntur;
    var yPred = window.AGRI_AI.predictYield(st.yieldInput);

    return '' +
      '<div class="hero-greeting">' +
        '<div style="flex:1;min-width:0;">' +
          '<h1 class="hero-title">' + esc(greetingText()) + ' 🌱</h1>' +
          '<p class="hero-desc">' + esc(t("heroSub")) + '</p>' +
          '<div class="hero-actions mt-16">' +
            '<button class="btn btn-white" id="btnListenBriefing">🔊 ' + esc(t("btnListenBriefing")) + '</button>' +
            '<button class="btn btn-secondary" data-go="disease">🔬 ' + esc(t("btnScanLeaf")) + '</button>' +
            '<button class="btn btn-secondary" data-go="assistant">🎙️ ' + esc(t("btnAskAI")) + '</button>' +
            '<button class="btn btn-outline" style="color:#fff;border-color:rgba(255,255,255,0.45);" id="btnDownloadReport">📄 ' + esc(t("btnReport")) + '</button>' +
          '</div>' +
        '</div>' +
        heroFarmSvg() +
      '</div>' +

      '<div class="grid-4">' +
        '<div class="kpi-card">' +
          '<div class="kpi-top"><span>' + esc(t("kpiMoisture")) + '</span><span class="kpi-icon">💧</span></div>' +
          '<div class="kpi-value">' + avgMoisture + '%</div>' +
          '<div class="kpi-note">East Canal Chilli needs 22mm tomorrow AM</div>' +
        '</div>' +
        '<div class="kpi-card">' +
          '<div class="kpi-top"><span>' + esc(t("kpiHealth")) + '</span><span class="kpi-icon">🛰️</span></div>' +
          '<div class="kpi-value">' + avgNdvi + '</div>' +
          '<div class="kpi-note"><span class="pill pill-green">Optimal Canopy</span> across ' + st.plots.length + ' plots</div>' +
        '</div>' +
        '<div class="kpi-card">' +
          '<div class="kpi-top"><span>' + esc(t("kpiRain")) + '</span><span class="kpi-icon">🌦️</span></div>' +
          '<div class="kpi-value">' + w.rain48hMm + ' mm</div>' +
          '<div class="kpi-note">' + esc(w.sprayWindow) + '</div>' +
        '</div>' +
        '<div class="kpi-card">' +
          '<div class="kpi-top"><span>' + esc(t("kpiProfit")) + '</span><span class="kpi-icon">₹</span></div>' +
          '<div class="kpi-value">' + formatINR(yPred.netProfit) + '</div>' +
          '<div class="kpi-note">' + esc(st.yieldInput.crop) + ' (' + st.yieldInput.acres + ' ac)</div>' +
        '</div>' +
      '</div>' +

      '<div class="grid-asymmetric mt-20">' +
        '<div class="card">' +
          '<div class="card-header">' +
            '<div><h3 class="card-title">📊 ' + esc(t("yieldChartTitle")) + '</h3>' +
            '<p class="card-subtitle">' + esc(t("yieldChartSub")) + '</p></div>' +
            '<button class="btn btn-sm btn-secondary" data-go="yield">Simulator →</button>' +
          '</div>' +
          '<div class="chart-box"><canvas id="overviewYieldChart"></canvas></div>' +
        '</div>' +

        '<div class="card">' +
          '<div class="card-header">' +
            '<div><h3 class="card-title">🧑‍🌾 ' + esc(t("todayGuideTitle")) + '</h3>' +
            '<p class="card-subtitle">' + esc(t("todayGuideSub")) + '</p></div>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:10px;">' +
            '<div class="advice-box"><strong>💧 ' + esc(t("guideWater")) + '</strong> ' + esc(t("guideWaterText", { m: st.plots[0].moisture })) + '</div>' +
            '<div class="advice-box amber"><strong>🌦️ ' + esc(t("guideSpray")) + '</strong> ' + esc(w.advisory) + '</div>' +
            '<div class="advice-box"><strong>📈 ' + esc(t("guideMarket")) + '</strong> ' + esc(t("guideMarketText")) + '</div>' +
          '</div>' +
          '<div class="mt-12 flex-between">' +
            '<span class="text-muted">Live IoT & Mandi Stream</span>' +
            '<button class="btn btn-sm btn-outline" id="btnSimulateAlert">⚡ Simulate Live Alert</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="grid-2 mt-20">' +
        '<div class="card">' +
          '<div class="card-header">' +
            '<div><h3 class="card-title">📈 ' + esc(t("priceChartTitle")) + esc(st.selectedMandiCrop) + '</h3>' +
            '<p class="card-subtitle">' + esc(t("priceChartSub")) + '</p></div>' +
            '<button class="btn btn-sm btn-secondary" data-go="market">All Mandis →</button>' +
          '</div>' +
          '<div class="chart-box"><canvas id="overviewPriceChart"></canvas></div>' +
        '</div>' +

        '<div class="card">' +
          '<div class="card-header">' +
            '<div><h3 class="card-title">📓 ' + esc(t("journalTitle")) + '</h3>' +
            '<p class="card-subtitle">' + esc(t("journalSub")) + '</p></div>' +
          '</div>' +
          '<form id="journalForm" class="flex-wrap" style="margin-bottom:12px;">' +
            '<input class="form-control" style="flex:1;min-width:190px;" name="note" placeholder="' + esc(t("journalPlaceholder")) + '" required>' +
            '<button type="submit" class="btn btn-primary btn-sm">' + esc(t("journalBtn")) + '</button>' +
          '</form>' +
          '<div style="display:flex;flex-direction:column;gap:8px;max-height:175px;overflow-y:auto;">' +
            (st.journalNotes || []).map(function (jn) {
              return '<div class="journal-item"><span class="text-muted" style="font-size:0.76rem;">' + esc(jn.date) + '</span><div>' + esc(jn.text) + '</div></div>';
            }).join("") +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="grid-2 mt-20">' +
        '<div class="card">' +
          '<div class="card-header">' +
            '<div><h3 class="card-title">🛰️ ' + esc(t("plotsTitle")) + '</h3>' +
            '<p class="card-subtitle">' + esc(t("plotsSub")) + '</p></div>' +
            '<button class="btn btn-sm btn-secondary" data-go="farms">Manage →</button>' +
          '</div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>Plot</th><th>Crop</th><th>Moisture</th><th>NDVI</th></tr></thead><tbody>' +
          st.plots.map(function (pl) {
            var mPill = pl.moisture < 40 ? "pill-amber" : "pill-green";
            return '<tr><td><strong>' + esc(pl.name) + '</strong><br><span class="text-muted">' + pl.acres + ' ac · ' + esc(pl.irrigationType) + '</span></td>' +
              '<td>' + esc(pl.crop) + '<br><span class="text-muted">' + esc(pl.stage) + '</span></td>' +
              '<td><span class="pill ' + mPill + '">' + pl.moisture + '%</span></td>' +
              '<td><span class="pill pill-green">' + pl.ndvi + '</span></td></tr>';
          }).join("") +
          '</tbody></table></div>' +
        '</div>' +

        '<div class="expert-helpline">' +
          '<div>' +
            '<h3 class="card-title">👨‍🔬 ' + esc(t("expertHelpTitle")) + '</h3>' +
            '<p class="card-subtitle" style="margin-top:4px;">' + esc(t("expertHelpSub")) + '</p>' +
            '<div class="mt-12" style="font-size:0.9rem;">📞 <strong>Kisan Call Center:</strong> 1800-180-1551 (Toll-Free) · <strong>Dr. Lakshmi Narayana</strong> (ANGRAU)</div>' +
          '</div>' +
          '<button class="btn btn-primary" id="btnRequestCallback">📞 ' + esc(t("expertHelpBtn")) + '</button>' +
        '</div>' +
      '</div>';
  }

  function renderProfileModule() {
    var st = window.APP_STATE;
    var p = st.profile;
    return '' +
      '<div class="grid-2">' +
        '<div class="card">' +
          '<div class="card-header"><div><h3 class="card-title">👨‍🌾 Farmer Registration & Profile</h3><p class="card-subtitle">Personalize crops, local mandi, schemes, and language</p></div><span class="pill pill-green">' + esc(p.badge) + '</span></div>' +
          '<form id="profileForm" class="form-grid">' +
            '<div class="form-group"><label class="form-label">Full Name</label><input class="form-control" name="name" value="' + esc(p.name) + '" required></div>' +
            '<div class="form-group"><label class="form-label">Telugu Name (Optional)</label><input class="form-control" name="teName" value="' + esc(p.teName || "") + '"></div>' +
            '<div class="form-group"><label class="form-label">Village & District</label><input class="form-control" name="village" value="' + esc(p.village) + '" required></div>' +
            '<div class="form-group"><label class="form-label">Mobile Number</label><input class="form-control" name="phone" value="' + esc(p.phone) + '" required></div>' +
            '<div class="form-group"><label class="form-label">Nearest Weather / Mandi Hub</label>' +
              '<select class="form-control" name="city">' +
                Object.keys(window.AGRI_DATA.weatherCities).map(function (c) {
                  return '<option value="' + c + '"' + (st.city === c ? ' selected' : '') + '>' + c + '</option>';
                }).join("") +
              '</select>' +
            '</div>' +
            '<div class="form-group"><label class="form-label">Experience / Focus</label><input class="form-control" name="experience" value="' + esc(p.experience) + '"></div>' +
            '<div class="form-group full"><button type="submit" class="btn btn-primary">💾 Save Profile & Sync</button></div>' +
          '</form>' +
        '</div>' +

        '<div class="card">' +
          '<div class="card-header"><div><h3 class="card-title">🎭 Experience All 5 Ecosystem Roles</h3><p class="card-subtitle">Switch persona to preview role-specific capabilities</p></div></div>' +
          '<div style="display:flex;flex-direction:column;gap:10px;">' +
            Object.keys(window.AGRI_DATA.roles).map(function (rk) {
              var r = window.AGRI_DATA.roles[rk];
              var active = st.role === rk;
              return '<div class="card" style="padding:14px;border-color:' + (active ? 'var(--green-600)' : 'var(--border)') + ';background:' + (active ? 'var(--green-50)' : '#fff') + ';">' +
                '<div class="flex-between">' +
                  '<div><strong>' + esc(t("role" + capitalize(rk))) + ' — ' + esc(r.name) + '</strong><div class="text-muted">' + esc(r.village) + ' · ' + esc(r.badge) + '</div></div>' +
                  '<button class="btn btn-sm ' + (active ? 'btn-primary' : 'btn-outline') + '" data-switch-role="' + rk + '">' + (active ? 'Active' : 'Switch') + '</button>' +
                '</div>' +
              '</div>';
            }).join("") +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function renderFarmsModule() {
    var st = window.APP_STATE;
    var totalAcres = st.plots.reduce(function (a, b) { return a + Number(b.acres || 0); }, 0);
    return '' +
      '<div class="grid-asymmetric">' +
        '<div class="card">' +
          '<div class="card-header"><div><h3 class="card-title">🛰️ Registered Land Plots (' + totalAcres.toFixed(1) + ' Acres Total)</h3><p class="card-subtitle">Satellite NDVI health monitoring + soil & irrigation status</p></div></div>' +
          '<div style="display:flex;flex-direction:column;gap:12px;">' +
            st.plots.map(function (pl) {
              var ndviPct = Math.round(pl.ndvi * 100);
              return '<div class="card" style="padding:16px;background:var(--surface-muted);">' +
                '<div class="flex-between">' +
                  '<div><strong style="font-size:1rem;">' + esc(pl.name) + '</strong> <span class="pill pill-green">' + pl.acres + ' Acres</span>' +
                  '<div class="text-muted">' + esc(pl.soilType) + ' · Crop: <strong>' + esc(pl.crop) + '</strong> (' + esc(pl.stage) + ')</div></div>' +
                  '<span class="pill ' + (pl.ndvi >= 0.75 ? 'pill-green' : 'pill-amber') + '">NDVI ' + pl.ndvi + '</span>' +
                '</div>' +
                '<div class="mt-12">' +
                  '<div class="flex-between text-muted"><span>Satellite Vegetation Vigour</span><span>' + ndviPct + '% Healthy</span></div>' +
                  '<div class="bar-track" style="margin-top:4px;"><div class="bar-fill" style="width:' + ndviPct + '%"></div></div>' +
                '</div>' +
              '</div>';
            }).join("") +
          '</div>' +
        '</div>' +

        '<div class="card">' +
          '<div class="card-header"><div><h3 class="card-title">➕ Add New Farm Plot</h3><p class="card-subtitle">Start tracking soil moisture & AI advisories</p></div></div>' +
          '<form id="addPlotForm" class="form-grid">' +
            '<div class="form-group full"><label class="form-label">Plot Name</label><input class="form-control" name="name" placeholder="e.g. Borewell North Block" required></div>' +
            '<div class="form-group"><label class="form-label">Area (Acres)</label><input class="form-control" type="number" step="0.5" min="0.5" name="acres" value="2.0" required></div>' +
            '<div class="form-group"><label class="form-label">Soil Type</label><select class="form-control" name="soilType"><option>Black Cotton (Regur)</option><option>Red Sandy Loam</option><option>Alluvial Clay Loam</option><option>Laterite Loam</option></select></div>' +
            '<div class="form-group"><label class="form-label">Current Crop</label><input class="form-control" name="crop" placeholder="e.g. Cotton Bt" required></div>' +
            '<div class="form-group"><label class="form-label">Irrigation</label><select class="form-control" name="irrigationType"><option>Drip</option><option>Sprinkler</option><option>Canal + AWD</option><option>Rainfed</option></select></div>' +
            '<div class="form-group full"><button type="submit" class="btn btn-primary">🌱 Register Plot</button></div>' +
          '</form>' +
        '</div>' +
      '</div>';
  }

  function renderCropRecResultsHtml(inp) {
    var recs = window.AGRI_AI.recommendCrops(inp);
    return '<div class="card-header"><div><h3 class="card-title">🏆 Top 3 Suitable Crops</h3><p class="card-subtitle">Ranked by soil fit, climate & projected net return</p></div></div>' +
      '<div style="display:flex;flex-direction:column;gap:12px;">' +
        recs.map(function (r, idx) {
          return '<div class="advice-box" style="' + (idx === 0 ? '' : 'background:#fff;border-left-color:var(--green-500);') + '">' +
            '<div class="flex-between">' +
              '<strong>#' + (idx + 1) + ' ' + esc(r.crop.name) + ' <span class="text-muted">(' + esc(r.crop.teName) + ')</span></strong>' +
              '<span class="pill pill-green">' + r.score + '% Match</span>' +
            '</div>' +
            '<div class="mt-12 text-muted">' + esc(r.reason) + '</div>' +
            '<div class="mt-12 flex-between" style="font-size:0.86rem;">' +
              '<span>⏱️ ' + r.crop.durationDays + ' days · 💧 ' + esc(r.crop.waterNeed) + '</span>' +
              '<strong style="color:var(--green-800);">Est. Net: ' + formatINR(r.estNet) + '</strong>' +
            '</div>' +
          '</div>';
        }).join("") +
      '</div>';
  }

  function soilPresetButtons(targetModule) {
    return '<div style="margin-bottom:14px;">' +
      '<div class="text-muted" style="margin-bottom:6px;">' + esc(t("soilPresetsLabel")) + '</div>' +
      '<div class="soil-preset-row">' +
        '<button type="button" class="btn btn-sm btn-secondary" data-soil-preset="black" data-preset-target="' + targetModule + '">🖤 ' + esc(t("soilBlack")) + '</button>' +
        '<button type="button" class="btn btn-sm btn-secondary" data-soil-preset="red" data-preset-target="' + targetModule + '">🧡 ' + esc(t("soilRed")) + '</button>' +
        '<button type="button" class="btn btn-sm btn-secondary" data-soil-preset="delta" data-preset-target="' + targetModule + '">🌾 ' + esc(t("soilDelta")) + '</button>' +
      '</div>' +
    '</div>';
  }

  function renderCropRecModule() {
    var inp = window.APP_STATE.cropRecInput;
    return '' +
      '<div class="grid-asymmetric">' +
        '<div class="card">' +
          '<div class="card-header"><div><h3 class="card-title">🌱 ' + esc(t("navCropRec")) + '</h3><p class="card-subtitle">Adjust soil nutrients, pH, and climate or tap a soil preset</p></div><span class="pill pill-green">ML Active</span></div>' +
          soilPresetButtons("crop") +
          '<div class="form-grid">' +
            sliderField("Nitrogen (N)", "cr_n", inp.n, 10, 140, 1, "kg/ha", inp.n < 55 ? "Low — leaves may look pale" : "Supports lush green leaves") +
            sliderField("Phosphorus (P)", "cr_p", inp.p, 10, 90, 1, "kg/ha", "Builds strong early root growth") +
            sliderField("Potassium (K)", "cr_k", inp.k, 10, 100, 1, "kg/ha", "Improves disease resistance & fruit shine") +
            sliderField("Soil pH", "cr_ph", inp.ph, 4.5, 8.8, 0.1, "", inp.ph < 6 ? "Slightly acidic" : (inp.ph > 7.6 ? "Slightly alkaline" : "Neutral & gentle for roots")) +
            sliderField("Temperature", "cr_temp", inp.temp, 16, 40, 1, "°C") +
            sliderField("Humidity", "cr_hum", inp.hum, 30, 95, 1, "%") +
            sliderField("Seasonal Rainfall", "cr_rain", inp.rain, 30, 240, 5, "mm") +
            '<div class="form-group"><label class="form-label">Land Area (Acres)</label><input id="cr_acres" type="number" step="0.5" min="0.5" class="form-control" value="' + inp.acres + '"></div>' +
          '</div>' +
        '</div>' +

        '<div class="card" id="cropRecResultsCard">' +
          renderCropRecResultsHtml(inp) +
        '</div>' +
      '</div>';
  }

  function sliderField(label, id, val, min, max, step, unit, hint) {
    return '<div class="form-group">' +
      '<label class="form-label"><span>' + esc(label) + '</span><strong><span id="' + id + '_val">' + val + '</span> ' + unit + '</strong></label>' +
      '<input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '">' +
      (hint ? '<div class="human-hint">' + esc(hint) + '</div>' : '') +
    '</div>';
  }

  function renderSoilResultsHtml(s) {
    var res = window.AGRI_AI.analyzeSoil(s);
    return '<div class="card-header"><div><h3 class="card-title">📋 Soil Diagnosis Score: ' + res.score + ' / 100</h3><p class="card-subtitle">' + esc(res.phStatus) + '</p></div><span class="pill ' + (res.score >= 75 ? 'pill-green' : 'pill-amber') + '">' + (res.score >= 75 ? 'Fertile Soil' : 'Needs Amendment') + '</span></div>' +
      nutrientRow("Nitrogen (N)", s.n + " kg/ha", res.n) +
      nutrientRow("Phosphorus (P)", s.p + " kg/ha", res.p) +
      nutrientRow("Potassium (K)", s.k + " kg/ha", res.k) +
      '<div class="advice-box mt-16"><strong>pH Action:</strong> ' + esc(res.phAdvice) + '</div>' +
      '<div class="advice-box amber mt-12"><strong>Organic Matter:</strong> ' + esc(res.ocAdvice) + '</div>';
  }

  function renderSoilModule() {
    var s = window.APP_STATE.soil;
    return '' +
      '<div class="grid-2">' +
        '<div class="card">' +
          '<div class="card-header"><div><h3 class="card-title">🧪 ' + esc(t("navSoil")) + '</h3><p class="card-subtitle">Enter your Soil Health Card values or tap your soil type</p></div></div>' +
          soilPresetButtons("soil") +
          '<div class="form-grid">' +
            sliderField("Nitrogen (N)", "sl_n", s.n, 15, 140, 1, "kg/ha", "Drives stem & leaf vigour") +
            sliderField("Phosphorus (P)", "sl_p", s.p, 10, 90, 1, "kg/ha", "Supports flowering & root strength") +
            sliderField("Potassium (K)", "sl_k", s.k, 10, 100, 1, "kg/ha", "Helps plants fight heat & pests") +
            sliderField("Soil pH", "sl_ph", s.ph, 4.5, 9.0, 0.1, "", "6.0–7.5 lets roots absorb nutrients easily") +
            sliderField("Organic Carbon", "sl_oc", s.oc, 0.15, 1.2, 0.05, "%", "Earthworm & beneficial microbe food") +
            sliderField("EC (Salinity)", "sl_ec", s.ec, 0.1, 2.0, 0.05, "dS/m", "Below 1.0 dS/m is safe for most crops") +
          '</div>' +
        '</div>' +

        '<div class="card" id="soilResultsCard">' +
          renderSoilResultsHtml(s) +
        '</div>' +
      '</div>';
  }

  function nutrientRow(label, valText, info) {
    return '<div style="margin-bottom:12px;">' +
      '<div class="flex-between" style="font-size:0.86rem;margin-bottom:4px;">' +
        '<span><strong>' + esc(label) + '</strong> (' + esc(valText) + ')</span>' +
        '<span class="pill ' + info.pill + '">' + esc(info.status) + '</span>' +
      '</div>' +
      '<div class="bar-track"><div class="bar-fill" style="width:' + info.pct + '%"></div></div>' +
    '</div>';
  }

  function renderWeatherModule() {
    var city = window.APP_STATE.city;
    var w = window.AGRI_DATA.weatherCities[city] || window.AGRI_DATA.weatherCities.Guntur;
    return '' +
      '<div class="card mb-12">' +
        '<div class="flex-between flex-wrap">' +
          '<div><h3 class="card-title">🌦️ Hyperlocal Weather & Spray Advisory — ' + esc(city) + '</h3><p class="card-subtitle">Real-time agricultural weather guidance</p></div>' +
          '<select id="weatherCitySelect" class="role-select">' +
            Object.keys(window.AGRI_DATA.weatherCities).map(function (c) {
              return '<option value="' + c + '"' + (c === city ? ' selected' : '') + '>' + c + '</option>';
            }).join("") +
          '</select>' +
        '</div>' +
        '<div class="grid-4 mt-16">' +
          '<div class="kpi-card"><div class="kpi-top"><span>Temperature</span><span>🌡️</span></div><div class="kpi-value">' + w.temp + '°C</div><div class="kpi-note">Feels like ' + w.feelsLike + '°C</div></div>' +
          '<div class="kpi-card"><div class="kpi-top"><span>Humidity</span><span>💦</span></div><div class="kpi-value">' + w.humidity + '%</div><div class="kpi-note">UV: ' + esc(w.uv) + '</div></div>' +
          '<div class="kpi-card"><div class="kpi-top"><span>Wind Speed</span><span>🍃</span></div><div class="kpi-value">' + w.windKmh + ' km/h</div><div class="kpi-note">' + esc(w.sprayWindow) + '</div></div>' +
          '<div class="kpi-card"><div class="kpi-top"><span>Rain (Next 48h)</span><span>🌧️</span></div><div class="kpi-value">' + w.rain48hMm + ' mm</div><div class="kpi-note">Plan irrigation & urea timing</div></div>' +
        '</div>' +
        '<div class="advice-box mt-16"><strong>🧑‍🌾 Farmer Field Advisory:</strong> ' + esc(w.advisory) + '</div>' +
      '</div>' +
      '<div class="grid-4">' +
        w.forecast.map(function (d) {
          return '<div class="card" style="text-align:center;padding:16px;">' +
            '<div class="fw-700">' + esc(d.day) + '</div>' +
            '<div style="font-size:2rem;margin:6px 0;">' + d.icon + '</div>' +
            '<div class="fw-700">' + d.max + '° / ' + d.min + '°C</div>' +
            '<div class="text-muted">Rain chance: ' + d.rain + '%</div>' +
          '</div>';
        }).join("") +
      '</div>';
  }

  function renderDiseaseModule() {
    var scan = window.APP_STATE.lastDiseaseScan;
    return '' +
      '<div class="grid-asymmetric">' +
        '<div class="card">' +
          '<div class="card-header"><div><h3 class="card-title">🔬 ' + esc(t("diseaseTitle")) + '</h3><p class="card-subtitle">' + esc(t("diseaseSub")) + '</p></div><span class="pill pill-green">TensorFlow CNN</span></div>' +
          '<label class="dropzone" for="leafUploadInput" style="display:block;">' +
            '<div style="font-size:2rem;">📷</div>' +
            '<div class="fw-700">' + esc(t("diseaseUploadTitle")) + '</div>' +
            '<div class="text-muted">' + esc(t("diseaseUploadSub")) + '</div>' +
            '<input type="file" id="leafUploadInput" accept="image/*" style="display:none;">' +
          '</label>' +

          '<div class="mt-16">' +
            '<div class="fw-700" style="font-size:0.86rem;">' + esc(t("diseaseSub")) + ':</div>' +
            '<div class="sample-leaf-grid">' +
              '<button class="sample-leaf-btn" data-sample-leaf="healthy"><canvas id="smp_healthy"></canvas>Healthy Cotton</button>' +
              '<button class="sample-leaf-btn" data-sample-leaf="early_blight"><canvas id="smp_early_blight"></canvas>Tomato Blight</button>' +
              '<button class="sample-leaf-btn" data-sample-leaf="leaf_curl"><canvas id="smp_leaf_curl"></canvas>Chilli Leaf Curl</button>' +
              '<button class="sample-leaf-btn" data-sample-leaf="rice_blast"><canvas id="smp_rice_blast"></canvas>Rice Blast</button>' +
            '</div>' +
          '</div>' +

          '<div class="mt-16">' +
            '<canvas id="leafPreviewCanvas" style="width:100%;max-height:220px;border-radius:12px;border:1px solid var(--border);background:#f3f7f0;display:block;"></canvas>' +
          '</div>' +
        '</div>' +

        '<div class="card">' +
          '<div class="card-header"><div><h3 class="card-title">🩺 ' + esc(t("diseaseDiagnosisTitle")) + '</h3><p class="card-subtitle">' + esc(t("diseaseDiagnosisSub")) + '</p></div></div>' +
          (scan ? (
            '<div>' +
              '<div class="flex-between">' +
                '<div><h3 style="margin:0;">' + esc(scan.diagnosis.name) + '</h3><div class="text-muted">' + esc(scan.diagnosis.teName) + '</div></div>' +
                '<span class="pill ' + (scan.key === 'healthy' ? 'pill-green' : 'pill-red') + '">' + scan.diagnosis.confidence + '% Confidence</span>' +
              '</div>' +
              '<div class="flex-wrap mt-12">' +
                '<span class="pill pill-green">Green: ' + scan.metrics.healthyGreenPct + '%</span>' +
                '<span class="pill pill-amber">Yellowing: ' + scan.metrics.chlorosisYellowPct + '%</span>' +
                '<span class="pill pill-red">Lesion Spots: ' + scan.metrics.lesionSpotPct + '%</span>' +
              '</div>' +
              '<p class="mt-12">' + esc(scan.diagnosis.summary) + '</p>' +
              '<div class="advice-box mt-12"><strong>🌿 Organic / Low-Cost Cure:</strong> ' + esc(scan.diagnosis.organic) + '</div>' +
              '<div class="advice-box amber mt-12"><strong>🧪 Chemical Option (If Severe):</strong> ' + esc(scan.diagnosis.chemical) + '</div>' +
              '<div class="advice-box mt-12" style="background:#fff;"><strong>🛡️ Next Prevention:</strong> ' + esc(scan.diagnosis.prevention) + '</div>' +
              '<div class="mt-16 flex-wrap">' +
                '<button class="btn btn-primary" id="btnEscalateExpert">👨‍🔬 Ask Agri Expert to Verify</button>' +
                '<button class="btn btn-secondary" data-go="marketplace">🛒 Buy Recommended Inputs</button>' +
              '</div>' +
            '</div>'
          ) : '<div class="advice-box">Select a sample leaf or upload a photo on the left to inspect lesions, disease severity, and step-by-step recovery plan.</div>') +
        '</div>' +
      '</div>';
  }

  function renderFertilizerResultsHtml(f, s) {
    var calc = window.AGRI_AI.calculateFertilizer({
      crop: f.crop, stage: f.stage, acres: f.acres, soilN: s.n, soilP: s.p, soilK: s.k
    });
    return '<div class="card-header"><div><h3 class="card-title">📦 Exact Bag Requirement</h3><p class="card-subtitle">Estimated Govt-Subsidized Cost: <strong>' + formatINR(calc.estCost) + '</strong></p></div></div>' +
      '<div class="grid-3">' +
        '<div class="kpi-card"><div class="kpi-top"><span>Urea (45 kg)</span></div><div class="kpi-value">' + calc.ureaKg + ' kg</div><div class="kpi-note">' + calc.ureaBags + ' bags</div></div>' +
        '<div class="kpi-card"><div class="kpi-top"><span>DAP (50 kg)</span></div><div class="kpi-value">' + calc.dapKg + ' kg</div><div class="kpi-note">' + calc.dapBags + ' bags</div></div>' +
        '<div class="kpi-card"><div class="kpi-top"><span>MOP Potash</span></div><div class="kpi-value">' + calc.mopKg + ' kg</div><div class="kpi-note">' + calc.mopBags + ' bags</div></div>' +
      '</div>' +
      '<div class="advice-box mt-16"><strong>Timing Note:</strong> ' + esc(calc.stageNote) + '</div>' +
      '<div class="advice-box amber mt-12"><strong>Micronutrient Tip:</strong> ' + esc(calc.microTip) + '</div>';
  }

  function renderFertilizerModule() {
    var f = window.APP_STATE.fertInput;
    var s = window.APP_STATE.soil;

    return '' +
      '<div class="grid-2">' +
        '<div class="card">' +
          '<div class="card-header"><div><h3 class="card-title">🧺 ' + esc(t("fertTitle")) + '</h3><p class="card-subtitle">' + esc(t("fertSub")) + ' (' + s.n + '-' + s.p + '-' + s.k + ')</p></div></div>' +
          '<div class="form-grid">' +
            '<div class="form-group full"><label class="form-label">Select Crop</label>' +
              '<select id="ft_crop" class="form-control">' +
                ["Chilli (Guntur Teja)", "Paddy (BPT-5204)", "Cotton (Bt Hybrid)", "Groundnut (Kadiri-6)", "Maize (Hybrid)"].map(function (c) {
                  return '<option value="' + c + '"' + (f.crop === c ? ' selected' : '') + '>' + c + '</option>';
                }).join("") +
              '</select>' +
            '</div>' +
            '<div class="form-group"><label class="form-label">Growth Stage</label>' +
              '<select id="ft_stage" class="form-control">' +
                '<option value="basal"' + (f.stage === "basal" ? " selected" : "") + '>Basal (Sowing)</option>' +
                '<option value="vegetative"' + (f.stage === "vegetative" ? " selected" : "") + '>Vegetative</option>' +
                '<option value="flowering"' + (f.stage === "flowering" ? " selected" : "") + '>Flowering</option>' +
                '<option value="fruiting"' + (f.stage === "fruiting" ? " selected" : "") + '>Fruiting / Grain Fill</option>' +
              '</select>' +
            '</div>' +
            '<div class="form-group"><label class="form-label">Field Size (Acres)</label><input id="ft_acres" type="number" step="0.5" min="0.5" class="form-control" value="' + f.acres + '"></div>' +
          '</div>' +
        '</div>' +

        '<div class="card" id="fertResultsCard">' +
          renderFertilizerResultsHtml(f, s) +
        '</div>' +
      '</div>';
  }

  function renderIrrigationModule() {
    var st = window.APP_STATE;
    var activeValves = st.plots.filter(function (p) { return p.valveOpen; }).length;
    return '' +
      '<div class="card mb-12" style="padding:14px 18px;"><h3 class="card-title">💧 ' + esc(t("irrTitle")) + '</h3><p class="card-subtitle">' + esc(t("irrSub")) + '</p></div>' +
      '<div class="grid-3 mb-12">' +
        '<div class="kpi-card"><div class="kpi-top"><span>Active Valves</span><span>🚰</span></div><div class="kpi-value">' + activeValves + ' / ' + st.plots.length + '</div><div class="kpi-note">Remote drip/pump control</div></div>' +
        '<div class="kpi-card"><div class="kpi-top"><span>Water Saved This Month</span><span>💧</span></div><div class="kpi-value">42,800 L</div><div class="kpi-note">36% less pumping via AWD & Drip</div></div>' +
        '<div class="kpi-card"><div class="kpi-top"><span>Next Scheduled Cycle</span><span>⏰</span></div><div class="kpi-value">Tomorrow 6:00 AM</div><div class="kpi-note">East Canal Plot · 22 mm</div></div>' +
      '</div>' +
      '<div class="grid-3">' +
        st.plots.map(function (pl) {
          var needsWater = pl.moisture < 42;
          return '<div class="card">' +
            '<div class="flex-between"><strong>' + esc(pl.name) + '</strong><span class="pill ' + (needsWater ? 'pill-amber' : 'pill-green') + '">' + (needsWater ? 'Needs Water' : 'Optimal') + '</span></div>' +
            '<div class="text-muted mt-12">' + esc(pl.crop) + ' · ' + esc(pl.irrigationType) + '</div>' +
            '<div style="font-size:1.7rem;font-weight:800;margin:10px 0;">' + pl.moisture + '% <span class="text-muted" style="font-size:0.85rem;">moisture</span></div>' +
            '<div class="bar-track"><div class="bar-fill" style="width:' + pl.moisture + '%"></div></div>' +
            '<div class="mt-16 flex-between">' +
              '<span class="text-muted">' + esc(pl.lastWatered) + '</span>' +
              '<button class="btn btn-sm ' + (pl.valveOpen ? 'btn-primary' : 'btn-outline') + '" data-toggle-valve="' + pl.id + '">' + (pl.valveOpen ? '🟢 Valve ON (Stop)' : '💧 Start Watering') + '</button>' +
            '</div>' +
          '</div>';
        }).join("") +
      '</div>';
  }

  function renderYieldResultsHtml(y) {
    var res = window.AGRI_AI.predictYield(y);
    return '<div class="card-header"><div><h3 class="card-title">🌾 Estimated Harvest Outcome</h3><p class="card-subtitle">At current mandi price ' + formatINR(res.crop.avgPricePerQtl) + '/qtl</p></div></div>' +
      '<div class="grid-2">' +
        '<div class="kpi-card"><div class="kpi-top"><span>Yield / Acre</span></div><div class="kpi-value">' + res.qtlPerAcre + ' qtl</div></div>' +
        '<div class="kpi-card"><div class="kpi-top"><span>Total Harvest</span></div><div class="kpi-value">' + res.totalQtl + ' qtl</div></div>' +
        '<div class="kpi-card"><div class="kpi-top"><span>Gross Revenue</span></div><div class="kpi-value">' + formatINR(res.grossRevenue) + '</div></div>' +
        '<div class="kpi-card"><div class="kpi-top"><span>Est. Net Profit</span></div><div class="kpi-value" style="color:var(--green-700);">' + formatINR(res.netProfit) + '</div></div>' +
      '</div>' +
      '<div class="advice-box mt-16"><strong>How to push higher:</strong><ul style="margin:6px 0 0 18px;padding:0;">' +
        res.tips.map(function (tp) { return '<li>' + esc(tp) + '</li>'; }).join("") +
      '</ul></div>';
  }

  function renderYieldModule() {
    var y = window.APP_STATE.yieldInput;
    return '' +
      '<div class="grid-2">' +
        '<div class="card">' +
          '<div class="card-header"><div><h3 class="card-title">📊 ML Crop Yield & Profit Predictor</h3><p class="card-subtitle">Simulate harvest output under different irrigation & nutrient plans</p></div></div>' +
          '<div class="form-grid">' +
            '<div class="form-group full"><label class="form-label">Crop</label>' +
              '<select id="yd_crop" class="form-control">' +
                window.AGRI_DATA.cropsDB.map(function (c) {
                  return '<option value="' + c.name + '"' + (y.crop === c.name ? ' selected' : '') + '>' + c.name + '</option>';
                }).join("") +
              '</select>' +
            '</div>' +
            '<div class="form-group"><label class="form-label">Acres</label><input id="yd_acres" type="number" step="0.5" min="0.5" class="form-control" value="' + y.acres + '"></div>' +
            sliderField("Soil Health Score", "yd_soil", y.soilScore, 45, 98, 1, "/100") +
            '<div class="form-group"><label class="form-label">Irrigation Type</label>' +
              '<select id="yd_irr" class="form-control">' +
                '<option value="drip"' + (y.irrigation === "drip" ? " selected" : "") + '>Drip Fertigation (+18%)</option>' +
                '<option value="sprinkler"' + (y.irrigation === "sprinkler" ? " selected" : "") + '>Sprinkler (+8%)</option>' +
                '<option value="flood"' + (y.irrigation === "flood" ? " selected" : "") + '>Canal / Flood</option>' +
                '<option value="rainfed"' + (y.irrigation === "rainfed" ? " selected" : "") + '>Rainfed</option>' +
              '</select>' +
            '</div>' +
            '<div class="form-group"><label class="form-label">Nutrient Management</label>' +
              '<select id="yd_fert" class="form-control">' +
                '<option value="optimal"' + (y.fert === "optimal" ? " selected" : "") + '>Soil-Tested Balanced NPK</option>' +
                '<option value="moderate"' + (y.fert === "moderate" ? " selected" : "") + '>Standard Practice</option>' +
                '<option value="low"' + (y.fert === "low" ? " selected" : "") + '>Low Input</option>' +
              '</select>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="card" id="yieldResultsCard">' +
          renderYieldResultsHtml(y) +
        '</div>' +
      '</div>';
  }

  function renderMarketModule() {
    var st = window.APP_STATE;
    return '' +
      '<div class="card mb-12">' +
        '<div class="card-header">' +
          '<div><h3 class="card-title">📈 Mandi Intelligence & 30-Day AI Price Forecast</h3><p class="card-subtitle">Select any crop row below to inspect its 6-month trend & forecast curve</p></div>' +
        '</div>' +
        '<div class="chart-box" style="height:270px;"><canvas id="marketPriceChart"></canvas></div>' +
      '</div>' +
      '<div class="card">' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>Crop</th><th>Mandi</th><th>Today (₹/qtl)</th><th>Last Month</th><th>30-Day AI Target</th><th>AI Signal</th></tr></thead><tbody>' +
          window.AGRI_DATA.mandiPrices.map(function (m) {
            var active = m.crop === st.selectedMandiCrop;
            var diff = m.current - m.prevMonth;
            return '<tr style="cursor:pointer;background:' + (active ? 'var(--green-50)' : '') + ';" data-mandi-crop="' + esc(m.crop) + '">' +
              '<td><strong>' + esc(m.crop) + '</strong></td>' +
              '<td>' + esc(m.mandi) + '</td>' +
              '<td><strong>' + formatINR(m.current) + '</strong></td>' +
              '<td><span class="pill ' + (diff >= 0 ? 'pill-green' : 'pill-red') + '">' + (diff >= 0 ? '+' : '') + formatINR(diff) + '</span></td>' +
              '<td><strong>' + formatINR(m.forecast30d) + '</strong></td>' +
              '<td><span class="pill pill-amber">' + esc(m.signal) + '</span></td>' +
            '</tr>';
          }).join("") +
        '</tbody></table></div>' +
      '</div>';
  }

  function renderSchemesModule() {
    var st = window.APP_STATE;
    return '' +
      '<div class="card mb-12" style="padding:14px 18px;"><h3 class="card-title">🏛️ ' + esc(t("schemesTitle")) + '</h3><p class="card-subtitle">' + esc(t("schemesSub")) + '</p></div>' +
      '<div class="grid-2">' +
        window.AGRI_DATA.schemes.map(function (sc) {
          var myStatus = st.schemeStatuses[sc.id] || sc.status;
          return '<div class="card">' +
            '<div class="flex-between"><span class="pill pill-sky">' + esc(sc.category) + '</span><span class="pill pill-green">' + esc(myStatus) + '</span></div>' +
            '<h3 class="card-title mt-12">' + esc(sc.name) + '</h3>' +
            '<div class="fw-700 mt-12" style="color:var(--green-700);">' + esc(sc.benefit) + '</div>' +
            '<p class="text-muted mt-12">' + esc(sc.eligibility) + '</p>' +
            '<div class="text-muted"><strong>Required:</strong> ' + sc.docs.map(esc).join(", ") + '</div>' +
            '<div class="mt-16"><button class="btn btn-primary btn-sm" data-apply-scheme="' + sc.id + '">✅ Mark Applied / Check Status</button></div>' +
          '</div>';
        }).join("") +
      '</div>';
  }

  function renderRentalModule() {
    var st = window.APP_STATE;
    return '' +
      '<div class="card mb-12" style="padding:14px 18px;"><h3 class="card-title">🚜 ' + esc(t("rentalTitle")) + '</h3><p class="card-subtitle">' + esc(t("rentalSub")) + '</p></div>' +
      '<div class="grid-asymmetric">' +
        '<div class="grid-2">' +
          st.equipmentList.map(function (eq) {
            return '<div class="card">' +
              '<div class="flex-between"><strong>' + esc(eq.name) + '</strong><span class="pill pill-green">★ ' + eq.rating + '</span></div>' +
              '<div class="text-muted mt-12">' + esc(eq.owner) + ' · ' + esc(eq.location) + '</div>' +
              '<div class="mt-12 fw-700">' + formatINR(eq.ratePerHour) + '/hr · ' + formatINR(eq.ratePerDay) + '/day</div>' +
              '<div class="text-muted">' + (eq.driverIncluded ? 'Operator included' : 'Self-drive / tractor hookup') + '</div>' +
              '<div class="mt-16"><button class="btn btn-primary btn-sm" data-book-eq="' + eq.id + '">📅 Book Equipment</button></div>' +
            '</div>';
          }).join("") +
        '</div>' +

        '<div class="card">' +
          '<div class="card-header"><div><h3 class="card-title">📋 My Equipment Bookings</h3><p class="card-subtitle">Upcoming tractor, drone & harvester slots</p></div></div>' +
          '<div style="display:flex;flex-direction:column;gap:10px;">' +
            st.bookings.map(function (b) {
              return '<div class="advice-box"><strong>' + esc(b.machine) + '</strong><div class="text-muted">' + esc(b.date) + ' · ' + esc(b.duration) + ' · <strong>' + formatINR(b.total) + '</strong> (' + esc(b.status) + ')</div></div>';
            }).join("") +
          '</div>' +
          '<hr style="border:none;border-top:1px solid var(--border);margin:16px 0;">' +
          '<h4 style="margin:0 0 8px;">🚜 List Your Machine (For Suppliers)</h4>' +
          '<form id="addEquipForm" class="form-grid">' +
            '<div class="form-group full"><input class="form-control" name="name" placeholder="Machine name (e.g. Power Tiller 15HP)" required></div>' +
            '<div class="form-group"><input class="form-control" name="ratePerHour" type="number" placeholder="₹ / hour" required></div>' +
            '<div class="form-group"><input class="form-control" name="location" placeholder="Village / km away" required></div>' +
            '<div class="form-group full"><button type="submit" class="btn btn-secondary btn-sm">+ Publish Machine</button></div>' +
          '</form>' +
        '</div>' +
      '</div>';
  }

  function renderMarketplaceModule() {
    var st = window.APP_STATE;
    return '' +
      '<div class="card mb-12" style="padding:14px 18px;"><h3 class="card-title">🛒 ' + esc(t("marketPlaceTitle")) + '</h3><p class="card-subtitle">' + esc(t("marketPlaceSub")) + '</p></div>' +
      '<div class="grid-asymmetric">' +
        '<div>' +
          '<div class="grid-2">' +
            st.products.map(function (pr) {
              return '<div class="card">' +
                '<div class="flex-between"><span class="pill ' + (pr.type === "produce" ? "pill-amber" : "pill-green") + '">' + (pr.type === "produce" ? "🌾 Farm Harvest" : "🧪 Agri Input") + '</span><span class="text-muted">' + esc(pr.badge) + '</span></div>' +
                '<h3 class="card-title mt-12">' + esc(pr.name) + '</h3>' +
                '<div class="text-muted">' + esc(pr.seller) + ' · Stock: ' + pr.stock + '</div>' +
                '<div class="mt-12 flex-between">' +
                  '<strong style="font-size:1.1rem;color:var(--green-800);">' + formatINR(pr.price) + ' <span class="text-muted">/ ' + esc(pr.unit) + '</span></strong>' +
                  '<button class="btn btn-primary btn-sm" data-add-cart="' + pr.id + '">+ Add</button>' +
                '</div>' +
              '</div>';
            }).join("") +
          '</div>' +
        '</div>' +

        '<div class="card">' +
          '<div class="card-header"><div><h3 class="card-title">🌾 Sell Your Farm Harvest Directly</h3><p class="card-subtitle">Post clean lots directly to buyers & traders (zero middleman)</p></div></div>' +
          '<form id="sellHarvestForm" class="form-grid">' +
            '<div class="form-group full"><label class="form-label">Crop / Variety</label><input class="form-control" name="name" placeholder="e.g. Organic Turmeric Finger" required></div>' +
            '<div class="form-group"><label class="form-label">Expected Price (₹)</label><input class="form-control" type="number" name="price" value="13500" required></div>' +
            '<div class="form-group"><label class="form-label">Quantity (Quintals)</label><input class="form-control" type="number" name="stock" value="15" required></div>' +
            '<div class="form-group full"><button type="submit" class="btn btn-primary">📢 List Harvest on Marketplace</button></div>' +
          '</form>' +
        '</div>' +
      '</div>';
  }

  function renderAssistantModule() {
    var st = window.APP_STATE;
    return '' +
      '<div class="grid-asymmetric">' +
        '<div class="chat-shell">' +
          '<div class="card-header" style="padding:14px 18px;margin:0;border-bottom:1px solid var(--border);background:#fff;">' +
            '<div><h3 class="card-title">🤖 AgriSmart AI Sahayak (Telugu · English · Hindi)</h3><p class="card-subtitle">Speak with microphone or tap a quick question</p></div>' +
            '<button class="btn btn-sm btn-outline" id="btnSpeakLast">🔊 Read Last Reply</button>' +
          '</div>' +
          '<div class="chat-messages" id="chatMessages">' +
            st.chatHistory.map(function (m) {
              return '<div class="chat-bubble ' + (m.sender === "user" ? "user" : "ai") + '">' + esc(m.text) + '</div>';
            }).join("") +
          '</div>' +
          '<div style="padding:8px 12px;border-top:1px solid var(--border);background:#f9fbf7;display:flex;gap:6px;flex-wrap:wrap;">' +
            '<button class="btn btn-sm btn-secondary quick-q" data-q="నా మిరప ఆకులు ముడుచుకుపోతున్నాయి ఏం చేయాలి?">🌶️ మిరప ఆకు ముడత?</button>' +
            '<button class="btn btn-sm btn-secondary quick-q" data-q="Today mandi price for chilli and paddy?">📈 Mandi Rates</button>' +
            '<button class="btn btn-sm btn-secondary quick-q" data-q="Best time to spray and rain forecast?">🌦️ Spray Window</button>' +
            '<button class="btn btn-sm btn-secondary quick-q" data-q="PM-KISAN & drip subsidy details">🏛️ Govt Schemes</button>' +
          '</div>' +
          '<form id="chatForm" class="chat-input-bar">' +
            '<button type="button" class="icon-btn" id="btnVoiceMic" title="Voice Input">🎙️</button>' +
            '<input id="chatInput" class="form-control" placeholder="' + esc(t("askPlaceholder")) + '">' +
            '<button type="submit" class="btn btn-primary">Send</button>' +
          '</form>' +
        '</div>' +

        '<div class="card">' +
          '<div class="card-header"><div><h3 class="card-title">🤝 Farmer-to-Farmer Community</h3><p class="card-subtitle">Real field wisdom verified by Agri Experts</p></div></div>' +
          '<form id="communityPostForm" class="form-grid mb-12">' +
            '<div class="form-group full"><input class="form-control" name="title" placeholder="Share a farming tip or ask fellow farmers..." required></div>' +
            '<div class="form-group full"><textarea class="form-control" name="body" rows="2" placeholder="Describe what worked on your plot..." required></textarea></div>' +
            '<div class="form-group full"><button type="submit" class="btn btn-secondary btn-sm">✍️ Post to Community</button></div>' +
          '</form>' +
          '<div style="display:flex;flex-direction:column;gap:12px;">' +
            st.community.map(function (c) {
              return '<div class="card" style="padding:14px;background:var(--surface-muted);">' +
                '<div class="flex-between"><strong>' + esc(c.author) + '</strong><span class="text-muted">' + esc(c.time) + '</span></div>' +
                '<div class="fw-700 mt-12">' + esc(c.title) + '</div>' +
                '<p class="text-muted" style="margin:6px 0;">' + esc(c.body) + '</p>' +
                (c.reply ? '<div class="advice-box" style="padding:8px 10px;font-size:0.82rem;">' + esc(c.reply) + '</div>' : '') +
                '<div class="mt-12"><button class="btn btn-sm btn-outline" data-like-post="' + c.id + '">👍 Helpful (' + c.likes + ')</button></div>' +
              '</div>';
            }).join("") +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function renderAdminModule() {
    var st = window.APP_STATE;
    return '' +
      '<div class="grid-4 mb-12">' +
        '<div class="kpi-card"><div class="kpi-top"><span>Registered Farmers</span><span>👨‍🌾</span></div><div class="kpi-value">1,284</div><div class="kpi-note">+38 this week across 14 mandals</div></div>' +
        '<div class="kpi-card"><div class="kpi-top"><span>AI Leaf Scans Run</span><span>🔬</span></div><div class="kpi-value">' + st.aiScanCount + '</div><div class="kpi-note">92.4% expert agreement rate</div></div>' +
        '<div class="kpi-card"><div class="kpi-top"><span>Active Equipment</span><span>🚜</span></div><div class="kpi-value">' + st.equipmentList.length + '</div><div class="kpi-note">' + st.bookings.length + ' active bookings</div></div>' +
        '<div class="kpi-card"><div class="kpi-top"><span>Marketplace Listings</span><span>🛒</span></div><div class="kpi-value">' + st.products.length + '</div><div class="kpi-note">Direct farmer + input store</div></div>' +
      '</div>' +

      '<div class="grid-2">' +
        '<div class="card">' +
          '<div class="card-header"><div><h3 class="card-title">👨‍🔬 Agriculture Expert Verification Queue</h3><p class="card-subtitle">Leaf scans escalated by farmers for scientist sign-off</p></div></div>' +
          st.expertQueue.map(function (eq) {
            return '<div class="advice-box mb-12">' +
              '<div class="flex-between"><strong>' + esc(eq.farmer) + '</strong><span class="pill ' + (eq.status === "Verified by Expert" ? "pill-green" : "pill-amber") + '">' + esc(eq.status) + '</span></div>' +
              '<div class="text-muted mt-12">Crop: ' + esc(eq.crop) + ' · AI Suspect: <strong>' + esc(eq.suspect) + '</strong></div>' +
              '<div class="text-muted">' + esc(eq.note) + '</div>' +
              (eq.status !== "Verified by Expert" ? '<button class="btn btn-primary btn-sm mt-12" data-verify-expert="' + eq.id + '">✅ Verify Diagnosis & Notify Farmer</button>' : '') +
            '</div>';
          }).join("") +
        '</div>' +

        '<div class="card">' +
          '<div class="card-header"><div><h3 class="card-title">🏛️ Platform Governance & Scheme Desk</h3><p class="card-subtitle">System health & backend API readiness</p></div></div>' +
          '<div class="advice-box"><strong>Architecture Status:</strong> Running locally in resilient offline-first mode with synced MERN REST routes (<code>/backend</code>) and Python Scikit-Learn + TensorFlow service (<code>/ml-service</code>).</div>' +
          '<div class="mt-16 flex-wrap">' +
            '<button class="btn btn-secondary" id="btnResetDemo">🔄 Reset Demo Data</button>' +
            '<button class="btn btn-primary" id="btnPrintAdminReport">📄 Export Platform Summary</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function renderMain() {
    renderSidebar();
    renderTopbar();

    var mod = window.APP_STATE.activeModule;
    var root = document.getElementById("moduleContainer");
    var html = "";
    if (mod === "overview") html = renderOverview();
    else if (mod === "profile") html = renderProfileModule();
    else if (mod === "farms") html = renderFarmsModule();
    else if (mod === "crop-rec") html = renderCropRecModule();
    else if (mod === "soil") html = renderSoilModule();
    else if (mod === "weather") html = renderWeatherModule();
    else if (mod === "disease") html = renderDiseaseModule();
    else if (mod === "fertilizer") html = renderFertilizerModule();
    else if (mod === "irrigation") html = renderIrrigationModule();
    else if (mod === "yield") html = renderYieldModule();
    else if (mod === "market") html = renderMarketModule();
    else if (mod === "schemes") html = renderSchemesModule();
    else if (mod === "rental") html = renderRentalModule();
    else if (mod === "marketplace") html = renderMarketplaceModule();
    else if (mod === "assistant") html = renderAssistantModule();
    else if (mod === "admin") html = renderAdminModule();

    root.innerHTML = html;
    afterRender(mod);
  }

  function afterRender(mod) {
    if (mod === "overview") {
      window.AGRI_CHARTS.drawYieldChart(
        document.getElementById("overviewYieldChart"),
        ["Chilli", "Paddy", "Cotton", "Maize", "Groundnut"],
        [18, 22, 10, 25, 9],
        [24, 27, 13, 31, 12]
      );
      var mObj = window.AGRI_DATA.mandiPrices.find(function (m) { return m.crop === window.APP_STATE.selectedMandiCrop; }) || window.AGRI_DATA.mandiPrices[0];
      window.AGRI_CHARTS.drawPriceTrendChart(
        document.getElementById("overviewPriceChart"),
        ["Jul", "Aug", "Sep", "Oct", "Nov", "Now", "+30d AI"],
        mObj.trend,
        5
      );
    }

    if (mod === "market") {
      var mItem = window.AGRI_DATA.mandiPrices.find(function (m) { return m.crop === window.APP_STATE.selectedMandiCrop; }) || window.AGRI_DATA.mandiPrices[0];
      window.AGRI_CHARTS.drawPriceTrendChart(
        document.getElementById("marketPriceChart"),
        ["Jul", "Aug", "Sep", "Oct", "Nov", "Now", "+30d AI"],
        mItem.trend,
        5
      );
    }

    if (mod === "disease") {
      ["healthy", "early_blight", "leaf_curl", "rice_blast"].forEach(function (k) {
        window.AGRI_CHARTS.drawSampleLeaf(document.getElementById("smp_" + k), k);
      });
      var preview = document.getElementById("leafPreviewCanvas");
      var keyToShow = (window.APP_STATE.lastDiseaseScan && window.APP_STATE.lastDiseaseScan.key) || "early_blight";
      window.AGRI_CHARTS.drawSampleLeaf(preview, keyToShow);
    }

    if (mod === "assistant") {
      var box = document.getElementById("chatMessages");
      if (box) box.scrollTop = box.scrollHeight;
    }
  }

  function switchModule(id) {
    window.APP_STATE.activeModule = id;
    saveState();
    renderMain();
    closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarOverlay").classList.remove("open");
  }

  function openDrawer(title, bodyHtml) {
    document.getElementById("drawerTitle").textContent = title;
    document.getElementById("drawerBody").innerHTML = bodyHtml;
    document.getElementById("drawerBackdrop").classList.add("open");
  }

  function closeDrawer() {
    document.getElementById("drawerBackdrop").classList.remove("open");
  }

  function openNotificationsDrawer() {
    var html = window.APP_STATE.notifications.map(function (n) {
      return '<div class="advice-box"><strong>' + esc(n.title) + '</strong><div class="text-muted">' + esc(n.time) + '</div><div style="margin-top:4px;">' + esc(n.text) + '</div></div>';
    }).join("") + '<button class="btn btn-outline btn-sm" id="btnClearNotifs">Mark All Read</button>';
    openDrawer("🔔 Live Farm Alerts (Socket.IO)", html);
  }

  function openCartDrawer() {
    var cart = window.APP_STATE.cart;
    if (cart.length === 0) {
      openDrawer("🛒 Marketplace Cart", '<div class="advice-box">Your cart is empty. Add seeds, bio-fertilizers, or farm produce from the Marketplace!</div>');
      return;
    }
    var total = cart.reduce(function (s, it) { return s + it.price * it.qty; }, 0);
    var html = cart.map(function (it) {
      return '<div class="card" style="padding:12px;"><div class="flex-between"><strong>' + esc(it.name) + '</strong><strong>' + formatINR(it.price * it.qty) + '</strong></div>' +
        '<div class="flex-between mt-12"><span class="text-muted">Qty: ' + it.qty + ' × ' + formatINR(it.price) + '</span><button class="btn btn-sm btn-outline" data-remove-cart="' + it.id + '">Remove</button></div></div>';
    }).join("") +
    '<div class="advice-box"><strong>Order Total: ' + formatINR(total) + '</strong><div class="text-muted">Cash on Delivery / UPI at Village Hub</div></div>' +
    '<button class="btn btn-primary" id="btnCheckoutCart">✅ Confirm Order</button>';
    openDrawer("🛒 Marketplace Cart", html);
  }

  function downloadFarmingReport() {
    var st = window.APP_STATE;
    var yPred = window.AGRI_AI.predictYield(st.yieldInput);
    var soilRes = window.AGRI_AI.analyzeSoil(st.soil);
    var report = {
      generatedAt: new Date().toISOString(),
      farmer: st.profile,
      city: st.city,
      plots: st.plots,
      soilHealthScore: soilRes.score,
      yieldEstimate: { crop: st.yieldInput.crop, acres: st.yieldInput.acres, qtlPerAcre: yPred.qtlPerAcre, estNetProfitINR: yPred.netProfit }
    };
    var blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "AgriSmart-Farm-Report-" + (st.profile.name || "Farmer").replace(/\s+/g, "-") + ".json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("📄 Farm Health Report downloaded! You can also press Ctrl+P to print PDF.");
  }

  function handleLeafUpload(file) {
    var reader = new FileReader();
    reader.onload = function (ev) {
      var img = new Image();
      img.onload = function () {
        var canvas = document.getElementById("leafPreviewCanvas");
        if (!canvas) return;
        canvas.width = 320;
        canvas.height = 210;
        var ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        window.APP_STATE.lastDiseaseScan = window.AGRI_AI.analyzeLeafVisual(canvas, null);
        window.APP_STATE.aiScanCount += 1;
        saveState();
        renderMain();
        showToast("🔬 Leaf analyzed successfully!");
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function sendChatMessage(text) {
    var clean = (text || "").trim();
    if (!clean) return;
    window.APP_STATE.chatHistory.push({ sender: "user", text: clean });
    var reply = window.AGRI_AI.askAssistant(clean, window.APP_STATE.lang, window.APP_STATE);
    window.APP_STATE.chatHistory.push({ sender: "ai", text: reply });
    saveState();
    renderMain();
  }

  function bindGlobalEvents() {
    document.addEventListener("click", function (e) {
      var navBtn = e.target.closest("[data-nav]");
      if (navBtn) return switchModule(navBtn.dataset.nav);

      var goBtn = e.target.closest("[data-go]");
      if (goBtn) return switchModule(goBtn.dataset.go);

      var langBtn = e.target.closest(".lang-btn");
      if (langBtn) {
        window.APP_STATE.lang = langBtn.dataset.lang;
        saveState();
        renderMain();
        return;
      }

      var roleBtn = e.target.closest("[data-switch-role]");
      if (roleBtn) {
        var rk = roleBtn.dataset.switchRole;
        window.APP_STATE.role = rk;
        window.APP_STATE.profile = Object.assign({}, window.AGRI_DATA.roles[rk]);
        saveState();
        renderMain();
        showToast("Switched persona to " + window.APP_STATE.profile.name);
        return;
      }

      var sampleBtn = e.target.closest("[data-sample-leaf]");
      if (sampleBtn) {
        var kind = sampleBtn.dataset.sampleLeaf;
        var canvas = document.getElementById("leafPreviewCanvas");
        window.AGRI_CHARTS.drawSampleLeaf(canvas, kind);
        window.APP_STATE.lastDiseaseScan = window.AGRI_AI.analyzeLeafVisual(canvas, kind);
        window.APP_STATE.aiScanCount += 1;
        saveState();
        renderMain();
        return;
      }

      var valveBtn = e.target.closest("[data-toggle-valve]");
      if (valveBtn) {
        var pid = valveBtn.dataset.toggleValve;
        window.APP_STATE.plots.forEach(function (pl) {
          if (pl.id === pid) {
            pl.valveOpen = !pl.valveOpen;
            pl.lastWatered = pl.valveOpen ? "Running now" : "Stopped just now";
            if (pl.valveOpen) pl.moisture = Math.min(92, pl.moisture + 8);
          }
        });
        saveState();
        renderMain();
        showToast("💧 Irrigation valve updated!");
        return;
      }

      var mandiRow = e.target.closest("[data-mandi-crop]");
      if (mandiRow) {
        window.APP_STATE.selectedMandiCrop = mandiRow.dataset.mandiCrop;
        saveState();
        renderMain();
        return;
      }

      var schBtn = e.target.closest("[data-apply-scheme]");
      if (schBtn) {
        var sid = schBtn.dataset.applyScheme;
        window.APP_STATE.schemeStatuses[sid] = "Submitted · Under Mandal Verification";
        saveState();
        renderMain();
        showToast("🏛️ Scheme application recorded!");
        return;
      }

      var bookBtn = e.target.closest("[data-book-eq]");
      if (bookBtn) {
        var eid = bookBtn.dataset.bookEq;
        var eq = window.APP_STATE.equipmentList.find(function (x) { return x.id === eid; });
        if (eq) {
          window.APP_STATE.bookings.unshift({
            id: "BK-" + Math.floor(200 + Math.random() * 700),
            machine: eq.name,
            date: "Tomorrow · 7:00 AM",
            duration: "Half Day (4 hrs)",
            total: eq.ratePerHour * 4,
            status: "Confirmed"
          });
          saveState();
          renderMain();
          showToast("🚜 Booked " + eq.name + "!");
        }
        return;
      }

      var cartBtn = e.target.closest("[data-add-cart]");
      if (cartBtn) {
        var prodId = cartBtn.dataset.addCart;
        var prod = window.APP_STATE.products.find(function (x) { return x.id === prodId; });
        if (prod) {
          var existing = window.APP_STATE.cart.find(function (c) { return c.id === prodId; });
          if (existing) existing.qty += 1;
          else window.APP_STATE.cart.push({ id: prod.id, name: prod.name, price: prod.price, qty: 1 });
          saveState();
          renderTopbar();
          showToast("🛒 Added to cart: " + prod.name);
        }
        return;
      }

      var remBtn = e.target.closest("[data-remove-cart]");
      if (remBtn) {
        window.APP_STATE.cart = window.APP_STATE.cart.filter(function (c) { return c.id !== remBtn.dataset.removeCart; });
        saveState();
        renderTopbar();
        openCartDrawer();
        return;
      }

      var likeBtn = e.target.closest("[data-like-post]");
      if (likeBtn) {
        var cid = likeBtn.dataset.likePost;
        window.APP_STATE.community.forEach(function (c) { if (c.id === cid) c.likes += 1; });
        saveState();
        renderMain();
        return;
      }

      var expBtn = e.target.closest("[data-verify-expert]");
      if (expBtn) {
        var xid = expBtn.dataset.verifyExpert;
        window.APP_STATE.expertQueue.forEach(function (q) { if (q.id === xid) q.status = "Verified by Expert"; });
        saveState();
        renderMain();
        showToast("✅ Expert verification sent to farmer!");
        return;
      }

      var quickQ = e.target.closest(".quick-q");
      if (quickQ) {
        sendChatMessage(quickQ.dataset.q);
        return;
      }

      var presetBtn = e.target.closest("[data-soil-preset]");
      if (presetBtn) {
        var presets = {
          black: { n: 78, p: 42, k: 54, ph: 7.3, oc: 0.62, ec: 0.45, temp: 29, hum: 62, rain: 85 },
          red: { n: 46, p: 34, k: 38, ph: 6.4, oc: 0.44, ec: 0.30, temp: 30, hum: 55, rain: 68 },
          delta: { n: 92, p: 48, k: 46, ph: 6.6, oc: 0.72, ec: 0.38, temp: 28, hum: 76, rain: 145 }
        };
        var ps = presets[presetBtn.dataset.soilPreset];
        if (ps) {
          if (presetBtn.dataset.presetTarget === "soil") {
            Object.assign(window.APP_STATE.soil, { n: ps.n, p: ps.p, k: ps.k, ph: ps.ph, oc: ps.oc, ec: ps.ec });
          } else {
            Object.assign(window.APP_STATE.cropRecInput, { n: ps.n, p: ps.p, k: ps.k, ph: ps.ph, temp: ps.temp, hum: ps.hum, rain: ps.rain });
          }
          saveState();
          renderMain();
          showToast("🌱 Soil preset applied!");
        }
        return;
      }

      if (e.target.id === "btnListenBriefing") {
        var st = window.APP_STATE;
        var avgM = Math.round(st.plots.reduce(function (a, b) { return a + b.moisture; }, 0) / Math.max(st.plots.length, 1));
        var dName = st.lang === "te" && st.profile.teName ? st.profile.teName : st.profile.name;
        var msg = t("briefingSpeech", { name: dName, moisture: avgM });
        showToast("🔊 " + msg.slice(0, 72) + "...");
        if ("speechSynthesis" in window) {
          window.speechSynthesis.cancel();
          var utBrief = new SpeechSynthesisUtterance(msg);
          utBrief.lang = st.lang === "te" ? "te-IN" : (st.lang === "hi" ? "hi-IN" : "en-IN");
          window.speechSynthesis.speak(utBrief);
        }
      }

      if (e.target.id === "btnRequestCallback") {
        showToast("📞 Callback booked! Dr. Lakshmi Narayana's team will call " + window.APP_STATE.profile.phone + " today.");
      }

      if (e.target.id === "btnDownloadReport" || e.target.id === "btnPrintAdminReport") downloadFarmingReport();
      if (e.target.id === "btnSimulateAlert") {
        window.APP_STATE.notifications.unshift({
          id: "N-" + Date.now(),
          type: "iot",
          time: "Just now",
          title: "IoT Soil Probe Ping · Plot P1",
          text: "Root-zone moisture dipped to 32%. Drip valve scheduled automatically for 6:00 AM."
        });
        saveState();
        renderTopbar();
        showToast("⚡ Live IoT Notification received!");
      }
      if (e.target.id === "btnEscalateExpert" && window.APP_STATE.lastDiseaseScan) {
        window.APP_STATE.expertQueue.unshift({
          id: "EX-" + Math.floor(20 + Math.random() * 80),
          farmer: window.APP_STATE.profile.name + " (" + window.APP_STATE.profile.village + ")",
          crop: "Field Sample",
          suspect: window.APP_STATE.lastDiseaseScan.diagnosis.name,
          note: "Uploaded via AI Leaf Doctor (" + window.APP_STATE.lastDiseaseScan.diagnosis.confidence + "% confidence)",
          status: "Pending Expert Review"
        });
        saveState();
        showToast("👨‍🔬 Sent to Agriculture Expert Desk for review!");
      }
      if (e.target.id === "btnClearNotifs") {
        window.APP_STATE.notifications = [];
        saveState();
        renderTopbar();
        closeDrawer();
      }
      if (e.target.id === "btnCheckoutCart") {
        window.APP_STATE.cart = [];
        saveState();
        renderTopbar();
        closeDrawer();
        showToast("🎉 Order confirmed! Delivery scheduled via Kisan Seva Hub.");
      }
      if (e.target.id === "btnResetDemo") {
        localStorage.removeItem(STORAGE_KEY);
        window.APP_STATE = loadState();
        renderMain();
        showToast("Demo data restored.");
      }
      if (e.target.id === "btnVoiceMic") {
        var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) {
          showToast("Voice recognition is supported in Chrome/Edge browsers.");
          return;
        }
        var rec = new SR();
        rec.lang = window.APP_STATE.lang === "te" ? "te-IN" : (window.APP_STATE.lang === "hi" ? "hi-IN" : "en-IN");
        e.target.classList.add("mic-active");
        rec.onresult = function (ev) {
          var transcript = ev.results[0][0].transcript;
          var inp = document.getElementById("chatInput");
          if (inp) inp.value = transcript;
          sendChatMessage(transcript);
        };
        rec.onerror = function () { showToast("Could not hear microphone input."); };
        rec.onend = function () {
          var mic = document.getElementById("btnVoiceMic");
          if (mic) mic.classList.remove("mic-active");
        };
        rec.start();
      }
      if (e.target.id === "btnSpeakLast") {
        if (!("speechSynthesis" in window)) return;
        var lastAi = window.APP_STATE.chatHistory.slice().reverse().find(function (m) { return m.sender === "ai"; });
        if (lastAi) {
          window.speechSynthesis.cancel();
          var ut = new SpeechSynthesisUtterance(lastAi.text);
          ut.lang = window.APP_STATE.lang === "te" ? "te-IN" : (window.APP_STATE.lang === "hi" ? "hi-IN" : "en-IN");
          window.speechSynthesis.speak(ut);
        }
      }
    });

    document.addEventListener("input", function (e) {
      var id = e.target.id;
      if (!id) return;
      var valSpan = document.getElementById(id + "_val");
      if (valSpan) valSpan.textContent = e.target.value;

      if (id.startsWith("cr_")) {
        var map = { cr_n: "n", cr_p: "p", cr_k: "k", cr_ph: "ph", cr_temp: "temp", cr_hum: "hum", cr_rain: "rain", cr_acres: "acres" };
        window.APP_STATE.cropRecInput[map[id]] = Number(e.target.value);
        saveState();
        var crCard = document.getElementById("cropRecResultsCard");
        if (crCard) crCard.innerHTML = renderCropRecResultsHtml(window.APP_STATE.cropRecInput);
      } else if (id.startsWith("sl_")) {
        var smap = { sl_n: "n", sl_p: "p", sl_k: "k", sl_ph: "ph", sl_oc: "oc", sl_ec: "ec" };
        window.APP_STATE.soil[smap[id]] = Number(e.target.value);
        saveState();
        var slCard = document.getElementById("soilResultsCard");
        if (slCard) slCard.innerHTML = renderSoilResultsHtml(window.APP_STATE.soil);
      } else if (id === "ft_acres") {
        window.APP_STATE.fertInput.acres = Number(e.target.value);
        saveState();
        var ftCard = document.getElementById("fertResultsCard");
        if (ftCard) ftCard.innerHTML = renderFertilizerResultsHtml(window.APP_STATE.fertInput, window.APP_STATE.soil);
      } else if (id === "yd_acres" || id === "yd_soil") {
        if (id === "yd_acres") window.APP_STATE.yieldInput.acres = Number(e.target.value);
        if (id === "yd_soil") window.APP_STATE.yieldInput.soilScore = Number(e.target.value);
        saveState();
        var ydCard = document.getElementById("yieldResultsCard");
        if (ydCard) ydCard.innerHTML = renderYieldResultsHtml(window.APP_STATE.yieldInput);
      }
    });

    document.addEventListener("change", function (e) {
      var id = e.target.id;
      if (id === "roleSwitcher") {
        var rk = e.target.value;
        window.APP_STATE.role = rk;
        window.APP_STATE.profile = Object.assign({}, window.AGRI_DATA.roles[rk]);
        saveState();
        renderMain();
        showToast("Role switched to " + window.APP_STATE.profile.name);
      } else if (id === "weatherCitySelect") {
        window.APP_STATE.city = e.target.value;
        saveState();
        renderMain();
      } else if (id === "leafUploadInput" && e.target.files && e.target.files[0]) {
        handleLeafUpload(e.target.files[0]);
      } else if (id === "ft_crop" || id === "ft_stage") {
        if (id === "ft_crop") window.APP_STATE.fertInput.crop = e.target.value;
        if (id === "ft_stage") window.APP_STATE.fertInput.stage = e.target.value;
        saveState();
        var ftCard = document.getElementById("fertResultsCard");
        if (ftCard) ftCard.innerHTML = renderFertilizerResultsHtml(window.APP_STATE.fertInput, window.APP_STATE.soil);
      } else if (id === "yd_crop" || id === "yd_irr" || id === "yd_fert") {
        if (id === "yd_crop") window.APP_STATE.yieldInput.crop = e.target.value;
        if (id === "yd_irr") window.APP_STATE.yieldInput.irrigation = e.target.value;
        if (id === "yd_fert") window.APP_STATE.yieldInput.fert = e.target.value;
        saveState();
        var ydCard = document.getElementById("yieldResultsCard");
        if (ydCard) ydCard.innerHTML = renderYieldResultsHtml(window.APP_STATE.yieldInput);
      }
    });

    document.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(e.target);
      if (e.target.id === "profileForm") {
        window.APP_STATE.profile.name = fd.get("name");
        window.APP_STATE.profile.teName = fd.get("teName");
        window.APP_STATE.profile.village = fd.get("village");
        window.APP_STATE.profile.phone = fd.get("phone");
        window.APP_STATE.profile.experience = fd.get("experience");
        window.APP_STATE.city = fd.get("city");
        saveState();
        renderMain();
        showToast("✅ Farmer profile updated!");
      } else if (e.target.id === "addPlotForm") {
        window.APP_STATE.plots.push({
          id: "P" + (window.APP_STATE.plots.length + 1),
          name: fd.get("name"),
          acres: Number(fd.get("acres")),
          soilType: fd.get("soilType"),
          crop: fd.get("crop"),
          stage: "Vegetative",
          irrigationType: fd.get("irrigationType"),
          moisture: 54,
          ndvi: 0.79,
          valveOpen: false,
          lastWatered: "Newly added"
        });
        saveState();
        renderMain();
        showToast("🌱 New plot added to Satellite NDVI monitor!");
      } else if (e.target.id === "addEquipForm") {
        window.APP_STATE.equipmentList.unshift({
          id: "EQ-" + Date.now(),
          name: fd.get("name"),
          owner: window.APP_STATE.profile.name,
          location: fd.get("location"),
          ratePerHour: Number(fd.get("ratePerHour")),
          ratePerDay: Number(fd.get("ratePerHour")) * 6,
          driverIncluded: true,
          rating: 5.0,
          available: true
        });
        saveState();
        renderMain();
        showToast("🚜 Equipment published for local farmers!");
      } else if (e.target.id === "sellHarvestForm") {
        window.APP_STATE.products.unshift({
          id: "MK-" + Date.now(),
          type: "produce",
          name: fd.get("name"),
          seller: window.APP_STATE.profile.name + " (" + window.APP_STATE.profile.village + ")",
          price: Number(fd.get("price")),
          unit: "per Quintal",
          stock: Number(fd.get("stock")),
          badge: "Farmer Direct"
        });
        saveState();
        renderMain();
        showToast("🌾 Harvest lot published to Marketplace!");
      } else if (e.target.id === "chatForm") {
        var inp = document.getElementById("chatInput");
        if (inp) {
          sendChatMessage(inp.value);
        }
      } else if (e.target.id === "journalForm") {
        var noteText = (fd.get("note") || "").trim();
        if (noteText) {
          window.APP_STATE.journalNotes = window.APP_STATE.journalNotes || [];
          window.APP_STATE.journalNotes.unshift({ date: "Today · Just now", text: noteText });
          saveState();
          renderMain();
          showToast("📓 Saved to your Farm Diary!");
        }
      } else if (e.target.id === "communityPostForm") {
        window.APP_STATE.community.unshift({
          id: "C-" + Date.now(),
          author: window.APP_STATE.profile.name + " · " + window.APP_STATE.profile.village,
          role: t("role" + capitalize(window.APP_STATE.role)),
          time: "Just now",
          title: fd.get("title"),
          body: fd.get("body"),
          likes: 1
        });
        saveState();
        renderMain();
        showToast("🤝 Shared with farming community!");
      }
    });

    document.getElementById("menuToggle").addEventListener("click", function () {
      document.getElementById("sidebar").classList.toggle("open");
      document.getElementById("sidebarOverlay").classList.toggle("open");
    });
    document.getElementById("sidebarOverlay").addEventListener("click", closeMobileSidebar);
    document.getElementById("btnNotifications").addEventListener("click", openNotificationsDrawer);
    document.getElementById("btnCart").addEventListener("click", openCartDrawer);
    document.getElementById("drawerClose").addEventListener("click", closeDrawer);
    document.getElementById("drawerBackdrop").addEventListener("click", function (e) {
      if (e.target.id === "drawerBackdrop") closeDrawer();
    });
    document.getElementById("weatherChip").addEventListener("click", function () { switchModule("weather"); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    bindGlobalEvents();
    renderMain();
  });
})();
