window.AGRI_CHARTS = {
  setupCanvas: function (canvas) {
    if (!canvas) return null;
    var dpr = window.devicePixelRatio || 1;
    var rect = canvas.getBoundingClientRect();
    var w = Math.max(rect.width || canvas.clientWidth || 420, 260);
    var h = Math.max(rect.height || canvas.clientHeight || 230, 160);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    var ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    return { ctx: ctx, w: w, h: h };
  },

  drawYieldChart: function (canvas, labels, seriesA, seriesB) {
    var s = this.setupCanvas(canvas);
    if (!s) return;
    var ctx = s.ctx, w = s.w, h = s.h;
    ctx.clearRect(0, 0, w, h);

    var padL = 44, padR = 16, padT = 24, padB = 34;
    var chartW = w - padL - padR;
    var chartH = h - padT - padB;
    var maxVal = Math.max.apply(null, seriesA.concat(seriesB).concat([10])) * 1.18;

    // Grid lines
    ctx.strokeStyle = "#e6ede2";
    ctx.lineWidth = 1;
    ctx.fillStyle = "#6f8273";
    ctx.font = "11px sans-serif";
    for (var g = 0; g <= 4; g++) {
      var gy = padT + (chartH / 4) * g;
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(w - padR, gy);
      ctx.stroke();
      var val = Math.round(maxVal - (maxVal / 4) * g);
      ctx.fillText(val + " q", 6, gy + 4);
    }

    var groupW = chartW / labels.length;
    var barW = Math.min(24, groupW * 0.28);

    labels.forEach(function (lbl, idx) {
      var cx = padL + groupW * idx + groupW / 2;
      var hA = (seriesA[idx] / maxVal) * chartH;
      var hB = (seriesB[idx] / maxVal) * chartH;

      // Series A (Last Season)
      ctx.fillStyle = "#a7d7b0";
      ctx.beginPath();
      ctx.roundRect(cx - barW - 3, padT + chartH - hA, barW, hA, [5, 5, 0, 0]);
      ctx.fill();

      // Series B (AI Predicted)
      ctx.fillStyle = "#1b5427";
      ctx.beginPath();
      ctx.roundRect(cx + 3, padT + chartH - hB, barW, hB, [5, 5, 0, 0]);
      ctx.fill();

      // Value label
      ctx.fillStyle = "#17261a";
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(seriesB[idx], cx + 3 + barW / 2, padT + chartH - hB - 5);

      ctx.fillStyle = "#485e4d";
      ctx.font = "11px sans-serif";
      ctx.fillText(lbl, cx, h - 12);
    });
  },

  drawPriceTrendChart: function (canvas, labels, values, forecastStartIdx) {
    var s = this.setupCanvas(canvas);
    if (!s) return;
    var ctx = s.ctx, w = s.w, h = s.h;
    ctx.clearRect(0, 0, w, h);

    var padL = 56, padR = 18, padT = 22, padB = 32;
    var chartW = w - padL - padR;
    var chartH = h - padT - padB;
    var minV = Math.min.apply(null, values) * 0.92;
    var maxV = Math.max.apply(null, values) * 1.06;
    var span = Math.max(maxV - minV, 100);

    // Horizontal grid
    ctx.strokeStyle = "#e6ede2";
    ctx.lineWidth = 1;
    ctx.fillStyle = "#6f8273";
    ctx.font = "11px sans-serif";
    for (var g = 0; g <= 4; g++) {
      var gy = padT + (chartH / 4) * g;
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(w - padR, gy);
      ctx.stroke();
      var priceLabel = Math.round(maxV - (span / 4) * g);
      ctx.fillText("₹" + priceLabel.toLocaleString("en-IN"), 4, gy + 4);
    }

    var pts = values.map(function (v, idx) {
      var x = padL + (chartW / Math.max(values.length - 1, 1)) * idx;
      var y = padT + chartH - ((v - minV) / span) * chartH;
      return { x: x, y: y, v: v };
    });

    // Area gradient
    var grad = ctx.createLinearGradient(0, padT, 0, padT + chartH);
    grad.addColorStop(0, "rgba(46, 133, 64, 0.24)");
    grad.addColorStop(1, "rgba(46, 133, 64, 0.01)");
    ctx.beginPath();
    ctx.moveTo(pts[0].x, padT + chartH);
    pts.forEach(function (p) { ctx.lineTo(p.x, p.y); });
    ctx.lineTo(pts[pts.length - 1].x, padT + chartH);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Solid historical line
    ctx.beginPath();
    for (var i = 0; i <= forecastStartIdx && i < pts.length; i++) {
      if (i === 0) ctx.moveTo(pts[i].x, pts[i].y);
      else ctx.lineTo(pts[i].x, pts[i].y);
    }
    ctx.strokeStyle = "#1b5427";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Dashed AI forecast segment
    if (forecastStartIdx < pts.length - 1) {
      ctx.save();
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.moveTo(pts[forecastStartIdx].x, pts[forecastStartIdx].y);
      for (var j = forecastStartIdx + 1; j < pts.length; j++) {
        ctx.lineTo(pts[j].x, pts[j].y);
      }
      ctx.strokeStyle = "#d97706";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();
    }

    // Points & X labels
    ctx.textAlign = "center";
    pts.forEach(function (p, idx) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, idx > forecastStartIdx ? 5 : 4, 0, Math.PI * 2);
      ctx.fillStyle = idx > forecastStartIdx ? "#d97706" : "#1b5427";
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = "#485e4d";
      ctx.font = "11px sans-serif";
      ctx.fillText(labels[idx] || "", p.x, h - 10);
    });
  },

  drawSampleLeaf: function (canvas, kind) {
    if (!canvas) return;
    var w = canvas.width = 240;
    var h = canvas.height = 140;
    var ctx = canvas.getContext("2d");

    // Soft soil/field background
    ctx.fillStyle = "#eef4ea";
    ctx.fillRect(0, 0, w, h);

    // Leaf shape
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(-78, 6);
    ctx.quadraticCurveTo(-20, -56, 76, -4);
    ctx.quadraticCurveTo(-18, 56, -78, 6);
    ctx.closePath();

    var leafColor = kind === "leaf_curl" ? "#6da33f" : "#2f8540";
    ctx.fillStyle = leafColor;
    ctx.fill();

    // Midrib & veins
    ctx.strokeStyle = "#a7d79c";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-76, 5);
    ctx.lineTo(72, -3);
    ctx.stroke();

    for (var v = -45; v <= 45; v += 22) {
      ctx.beginPath();
      ctx.moveTo(v, 1);
      ctx.lineTo(v + 16, -20);
      ctx.moveTo(v, 1);
      ctx.lineTo(v + 16, 20);
      ctx.stroke();
    }

    // Symptom overlays
    if (kind === "early_blight") {
      var spots = [[-20, -10, 11], [18, 12, 13], [40, -6, 9], [-42, 8, 8]];
      spots.forEach(function (sp) {
        ctx.fillStyle = "#eab308";
        ctx.beginPath();
        ctx.arc(sp[0], sp[1], sp[2] + 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#5c3317";
        ctx.beginPath();
        ctx.arc(sp[0], sp[1], sp[2], 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (kind === "leaf_curl") {
      ctx.fillStyle = "rgba(234, 179, 8, 0.55)";
      for (var c = -50; c <= 40; c += 18) {
        ctx.beginPath();
        ctx.ellipse(c, (c % 2 === 0 ? -12 : 10), 14, 7, 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (kind === "rice_blast") {
      var spindles = [[-25, -8], [10, 8], [38, -5], [-5, -14]];
      spindles.forEach(function (sp) {
        ctx.fillStyle = "#7c2d12";
        ctx.beginPath();
        ctx.ellipse(sp[0], sp[1], 14, 5, -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#d6d3d1";
        ctx.beginPath();
        ctx.ellipse(sp[0], sp[1], 7, 2.5, -0.2, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    ctx.restore();
  }
};
