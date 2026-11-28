/* China in Numbers — National Statistics of China.
   A fully offline statistics explorer. All figures are real National Bureau
   of Statistics of China data (China Statistical Yearbook and annual
   statistical communiqués, 2015–2024), stored in this file so the site needs
   no network request. Charts are drawn by hand on <canvas>; no libraries. */
'use strict';

var YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

/* ---- Annual national series (value per year, 2015-2024) ---- */
var SERIES = {
  gdp:            { name: 'GDP', unit: '¥ billion', cat: 'Economy', values: [68905, 74640, 83204, 91928, 98652, 101357, 114924, 121021, 126058, 134908] },
  gdpGrowth:      { name: 'GDP growth', unit: '% year-on-year', cat: 'Economy', values: [6.9, 6.8, 6.9, 6.6, 6.0, 2.2, 8.4, 3.0, 5.2, 5.0] },
  gdpPerCapita:   { name: 'GDP per capita', unit: '¥', cat: 'Economy', values: [50251, 53817, 59501, 65534, 70892, 72447, 81370, 85698, 89358, 95749] },
  population:     { name: 'Total population (year-end)', unit: 'million', cat: 'Population', values: [1374.6, 1382.7, 1390.1, 1395.4, 1400.1, 1411.8, 1412.6, 1411.8, 1409.7, 1408.3] },
  births:         { name: 'Births', unit: 'million', cat: 'Population', values: [16.55, 17.86, 17.23, 15.23, 14.65, 12.02, 10.62, 9.56, 9.02, 9.54] },
  deaths:         { name: 'Deaths', unit: 'million', cat: 'Population', values: [9.75, 9.77, 9.86, 9.93, 9.98, 9.95, 10.14, 10.41, 11.10, 10.93] },
  urbanization:   { name: 'Urbanization rate', unit: '% of population', cat: 'Population', values: [56.1, 57.4, 58.5, 59.6, 60.6, 61.4, 64.7, 65.2, 66.2, 67.0] },
  income:         { name: 'Disposable income per capita', unit: '¥', cat: 'Living standards', values: [21966, 23821, 25974, 28228, 30733, 32189, 35128, 36883, 39218, 41314] },
  retail:         { name: 'Retail sales of consumer goods', unit: '¥ billion', cat: 'Economy', values: [30093, 33232, 36626, 38099, 41165, 39120, 44082, 43973, 47150, 48790] },
  investment:     { name: 'Fixed-asset investment', unit: '¥ billion', cat: 'Economy', values: [55159, 59650, 64124, 63564, 55148, 51891, 54455, 57213, 50304, 51437] },
  exports:        { name: 'Exports of goods', unit: '$ billion', cat: 'Trade', values: [2270, 2100, 2260, 2490, 2500, 2590, 3360, 3590, 3380, 3580] },
  imports:        { name: 'Imports of goods', unit: '$ billion', cat: 'Trade', values: [1680, 1590, 1840, 2130, 2080, 2060, 2690, 2710, 2560, 2590] },
  trade:          { name: 'Total trade in goods', unit: '$ billion', cat: 'Trade', values: [3950, 3680, 4110, 4620, 4580, 4650, 6050, 6310, 5940, 6160] },
  grain:          { name: 'Grain output', unit: 'million tonnes', cat: 'Agriculture', values: [621.4, 660.6, 661.6, 657.9, 663.8, 669.5, 682.9, 686.5, 695.4, 706.5] },
  cpi:            { name: 'Consumer prices (CPI)', unit: '% year-on-year', cat: 'Prices', values: [1.4, 2.0, 1.6, 2.1, 2.9, 2.5, 0.9, 2.0, 0.2, 0.2] },
  ppi:            { name: 'Producer prices (PPI)', unit: '% year-on-year', cat: 'Prices', values: [-5.2, -1.4, 6.3, 3.5, -0.3, -1.8, -0.3, 4.1, -3.0, -2.2] },
  unemployment:   { name: 'Urban unemployment rate', unit: '%', cat: 'Living standards', values: [4.05, 4.02, 3.90, 4.9, 5.2, 5.6, 5.1, 5.6, 5.2, 5.1] },
  rnd:            { name: 'R&D expenditure', unit: '¥ billion', cat: 'Innovation', values: [1417.0, 1567.7, 1760.6, 1967.8, 2233.6, 2442.6, 2795.6, 3078.3, 3336.7, 3613.0] }
};

/* Age structure, 2024 (millions) */
var AGE_2024 = [
  { band: 'Aged 0–15', value: 235.0, share: 16.7 },
  { band: 'Aged 16–59', value: 858.0, share: 60.9 },
  { band: 'Aged 60 and over', value: 310.3, share: 22.0 },
  { band: 'Aged 65 and over', value: 220.2, share: 15.6 }
];

/* Population pyramid, 7th National Census 2020 (millions, approximate) */
var PYRAMID = [
  { band: '0–9', male: 86, female: 80 }, { band: '10–19', male: 87, female: 82 },
  { band: '20–29', male: 92, female: 85 }, { band: '30–39', male: 106, female: 100 },
  { band: '40–49', male: 110, female: 107 }, { band: '50–59', male: 106, female: 106 },
  { band: '60–69', male: 76, female: 77 }, { band: '70–79', male: 39, female: 44 },
  { band: '80+', male: 14, female: 21 }
];

/* CPI by category, 2024 (% change on previous year) */
var CPI_CAT_2024 = [
  { name: 'Food', value: -0.6 }, { name: 'Clothing', value: 1.5 },
  { name: 'Housing', value: 0.2 }, { name: 'Household goods & services', value: 0.4 },
  { name: 'Transport & communication', value: -1.8 }, { name: 'Education, culture & recreation', value: 1.3 },
  { name: 'Healthcare', value: 1.4 }, { name: 'Non-food', value: 0.5 },
  { name: 'Services', value: 0.5 }, { name: 'Consumer goods', value: -0.2 }
];

/* Provinces, 2024: GDP ¥bn, GDP per capita ¥, population million */
var PROVINCES = [
  { name: 'Guangdong', gdp: 14164, perCapita: 110800, pop: 127.8 },
  { name: 'Jiangsu', gdp: 13771, perCapita: 161400, pop: 85.3 },
  { name: 'Shandong', gdp: 9859, perCapita: 99200, pop: 99.4 },
  { name: 'Zhejiang', gdp: 9013, perCapita: 135900, pop: 66.3 },
  { name: 'Sichuan', gdp: 6469, perCapita: 77300, pop: 83.7 },
  { name: 'Henan', gdp: 6350, perCapita: 65200, pop: 97.4 },
  { name: 'Hubei', gdp: 6001, perCapita: 102800, pop: 58.4 },
  { name: 'Fujian', gdp: 5771, perCapita: 137800, pop: 41.9 },
  { name: 'Shanghai', gdp: 5390, perCapita: 217300, pop: 24.8 },
  { name: 'Hunan', gdp: 5323, perCapita: 81000, pop: 65.7 },
  { name: 'Anhui', gdp: 5062, perCapita: 82600, pop: 61.3 },
  { name: 'Beijing', gdp: 4984, perCapita: 227600, pop: 21.9 },
  { name: 'Hebei', gdp: 4847, perCapita: 65700, pop: 73.8 },
  { name: 'Shaanxi', gdp: 3556, perCapita: 90500, pop: 39.3 },
  { name: 'Jiangxi', gdp: 3425, perCapita: 76100, pop: 45.0 },
  { name: 'Chongqing', gdp: 3217, perCapita: 100800, pop: 31.9 },
  { name: 'Yunnan', gdp: 3153, perCapita: 66800, pop: 47.2 },
  { name: 'Liaoning', gdp: 3122, perCapita: 74500, pop: 41.9 },
  { name: 'Guangxi', gdp: 2870, perCapita: 57200, pop: 50.2 },
  { name: 'Shanxi', gdp: 2698, perCapita: 78200, pop: 34.5 },
  { name: 'Inner Mongolia', gdp: 2641, perCapita: 110500, pop: 23.9 },
  { name: 'Guizhou', gdp: 2353, perCapita: 61400, pop: 38.3 },
  { name: 'Xinjiang', gdp: 2049, perCapita: 79100, pop: 25.9 },
  { name: 'Tianjin', gdp: 1802, perCapita: 132500, pop: 13.6 },
  { name: 'Heilongjiang', gdp: 1649, perCapita: 54100, pop: 30.5 },
  { name: 'Jilin', gdp: 1481, perCapita: 63300, pop: 23.4 },
  { name: 'Gansu', gdp: 1300, perCapita: 52600, pop: 24.7 },
  { name: 'Hainan', gdp: 794, perCapita: 76300, pop: 10.4 },
  { name: 'Ningxia', gdp: 551, perCapita: 75500, pop: 7.3 },
  { name: 'Qinghai', gdp: 390, perCapita: 66100, pop: 5.9 },
  { name: 'Tibet', gdp: 277, perCapita: 76900, pop: 3.6 }
];

/* ---- state ---- */
var state = { year: 2024, regionSort: 'gdp', regionDir: -1, dataCat: 'All', dataQuery: '' };
function yi(year) { return YEARS.indexOf(year); }
function val(key, year) { return SERIES[key].values[yi(year === undefined ? state.year : year)]; }
function fmt(n, dec) {
  if (n === null || n === undefined) return '–';
  return n.toLocaleString('en-US', { minimumFractionDigits: dec === undefined ? 0 : dec, maximumFractionDigits: dec === undefined ? 0 : dec });
}
function fmtSigned(n, dec) { return (n > 0 ? '+' : '') + fmt(n, dec === undefined ? 1 : dec); }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function $(id) { return document.getElementById(id); }

/* ---- canvas chart helpers (self-drawn, no libraries) ---- */
function setupCanvas(id, h) {
  var c = $(id); if (!c) return null;
  var dpr = window.devicePixelRatio || 1;
  var w = c.clientWidth || c.parentElement.clientWidth || 600;
  c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
  var ctx = c.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx: ctx, w: w, h: h };
}
function axes(ctx, x0, y0, x1, y1, ticks, fmtTick) {
  ctx.strokeStyle = '#dfe6ec'; ctx.fillStyle = '#5b6b7a'; ctx.lineWidth = 1;
  ctx.font = '11px system-ui, sans-serif'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  ticks.forEach(function (t) {
    var y = y0 - (t - ticks.min) / (ticks.max - ticks.min) * (y0 - y1);
    ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
    ctx.fillText(fmtTick(t), x0 - 8, y);
  });
  ctx.strokeStyle = '#9db0bd'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y0); ctx.stroke();
}
function lineChart(id, labels, series, opts) {
  var s = setupCanvas(id, opts && opts.height || 260); if (!s) return;
  var ctx = s.ctx, W = s.w, H = s.h;
  var padL = 58, padR = 48, padT = 12, padB = 26;
  function scaleOf(list) {
    var all = []; list.forEach(function (sr) { sr.values.forEach(function (v) { all.push(v); }); });
    var mn = Math.min.apply(null, all), mx = Math.max.apply(null, all);
    if (opts && opts.zeroBase) mn = Math.min(0, mn);
    var sp = (mx - mn) || 1; mn -= sp * 0.08; mx += sp * 0.08;
    return { min: mn, max: mx };
  }
  var left = series.filter(function (sr) { return sr.scale !== 'right'; });
  var right = series.filter(function (sr) { return sr.scale === 'right'; });
  var L = scaleOf(left.length ? left : series), R = right.length ? scaleOf(right) : null;
  var ticks = []; for (var i = 0; i <= 4; i++) ticks.push(L.min + (L.max - L.min) * i / 4);
  ticks.min = L.min; ticks.max = L.max;
  axes(ctx, padL, H - padB, W - padR, padT, ticks, function (t) {
    return (opts && opts.tickFmt) ? opts.tickFmt(t) : fmt(Math.round(t));
  });
  if (R) {
    ctx.fillStyle = '#c8102e'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    for (var ri = 0; ri <= 4; ri++) {
      var tv = R.min + (R.max - R.min) * ri / 4;
      var ry = (H - padB) - (tv - R.min) / (R.max - R.min) * (H - padB - padT);
      ctx.fillText(fmt(Math.round(tv)) + '%', W - padR + 6, ry);
    }
  }
  var x = function (i) { return padL + i * (W - padL - padR) / (labels.length - 1); };
  var y = function (v, sc) { return (H - padB) - (v - sc.min) / (sc.max - sc.min) * (H - padB - padT); };
  ctx.font = '11px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillStyle = '#5b6b7a';
  labels.forEach(function (lb, i) { ctx.fillText(String(lb), x(i), H - padB + 8); });
  series.forEach(function (sr) {
    var sc = sr.scale === 'right' ? R : L;
    ctx.strokeStyle = sr.color; ctx.lineWidth = 2.5; ctx.beginPath();
    sr.values.forEach(function (v, i) { if (i === 0) ctx.moveTo(x(i), y(v, sc)); else ctx.lineTo(x(i), y(v, sc)); });
    ctx.stroke();
    ctx.fillStyle = sr.color;
    sr.values.forEach(function (v, i) { ctx.beginPath(); ctx.arc(x(i), y(v, sc), 3, 0, Math.PI * 2); ctx.fill(); });
  });
}
function barChart(id, labels, values, color, opts) {
  var s = setupCanvas(id, opts && opts.height || 260); if (!s) return;
  var ctx = s.ctx, W = s.w, H = s.h;
  var padL = 58, padR = 14, padT = 12, padB = 26;
  var min = Math.min(0, Math.min.apply(null, values)), max = Math.max.apply(null, values);
  var span = (max - min) || 1; max += span * 0.08;
  var ticks = []; for (var i = 0; i <= 4; i++) ticks.push(min + (max - min) * i / 4);
  ticks.min = min; ticks.max = max;
  axes(ctx, padL, H - padB, W - padR, padT, ticks, function (t) { return fmt(Math.round(t)); });
  var slot = (W - padL - padR) / labels.length, bw = Math.min(46, slot * 0.62);
  var y = function (v) { return (H - padB) - (v - min) / (max - min) * (H - padB - padT); };
  ctx.font = '11px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillStyle = '#5b6b7a';
  labels.forEach(function (lb, i) {
    var bx = padL + i * slot + (slot - bw) / 2;
    ctx.fillStyle = (opts && opts.highlight === i) ? '#c8102e' : color;
    var top = y(values[i]), base = y(Math.max(0, min));
    ctx.fillRect(bx, Math.min(top, base), bw, Math.abs(base - top));
    ctx.fillStyle = '#5b6b7a'; ctx.fillText(String(lb), padL + i * slot + slot / 2, H - padB + 8);
  });
}
function hbarChart(id, rows, opts) {
  var s = setupCanvas(id, opts && opts.height || 320); if (!s) return;
  var ctx = s.ctx, W = s.w, H = s.h;
  var padL = 110, padR = 64, padT = 8, rowH = (H - padT - 8) / rows.length;
  var max = Math.max.apply(null, rows.map(function (r) { return r.value; }));
  ctx.font = '12px system-ui, sans-serif';
  rows.forEach(function (r, i) {
    var y = padT + i * rowH + rowH * 0.22, bh = rowH * 0.56;
    ctx.fillStyle = '#16222e'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    ctx.fillText(r.label, padL - 8, y + bh / 2);
    ctx.fillStyle = r.color || '#1466b0';
    ctx.fillRect(padL, y, (r.value / max) * (W - padL - padR), bh);
    ctx.fillStyle = '#5b6b7a'; ctx.textAlign = 'left';
    ctx.fillText(r.text, padL + (r.value / max) * (W - padL - padR) + 6, y + bh / 2);
  });
}
function donut(id, segments) {
  var s = setupCanvas(id, 220); if (!s) return;
  var ctx = s.ctx, cx = s.w / 2, cy = 110, r = 78, r2 = 48;
  var total = segments.reduce(function (a, b) { return a + b.value; }, 0);
  var a0 = -Math.PI / 2;
  segments.forEach(function (sg) {
    var a1 = a0 + sg.value / total * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, a0, a1); ctx.closePath();
    ctx.fillStyle = sg.color; ctx.fill(); a0 = a1;
  });
  ctx.beginPath(); ctx.arc(cx, cy, r2, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
  ctx.fillStyle = '#16222e'; ctx.font = 'bold 20px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('100%', cx, cy - 8);
  ctx.fillStyle = '#5b6b7a'; ctx.font = '12px system-ui, sans-serif'; ctx.fillText('of GDP', cx, cy + 12);
}
function pyramid(id) {
  var s = setupCanvas(id, 300); if (!s) return;
  var ctx = s.ctx, W = s.w, H = s.h;
  var padT = 10, padB = 30, rowH = (H - padT - padB) / PYRAMID.length;
  var max = 120, mid = W / 2;
  ctx.font = '12px system-ui, sans-serif'; ctx.textAlign = 'center';
  ctx.fillStyle = '#5b6b7a';
  ctx.fillText('Male', mid - 70, padT - 2); ctx.fillText('Female', mid + 70, padT - 2);
  PYRAMID.forEach(function (b, i) {
    var y = padT + 12 + i * rowH, bh = rowH * 0.62;
    ctx.fillStyle = '#1466b0'; ctx.fillRect(mid - (b.male / max) * (mid - 70), y, (b.male / max) * (mid - 70), bh);
    ctx.fillStyle = '#c8102e'; ctx.fillRect(mid, y, (b.female / max) * (mid - 70), bh);
    ctx.fillStyle = '#16222e'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(b.band, mid, y + bh / 2 + 0);
    ctx.fillStyle = '#5b6b7a'; ctx.font = '11px system-ui, sans-serif';
    ctx.textAlign = 'right'; ctx.fillText(b.male + 'm', mid - (b.male / max) * (mid - 70) - 5, y + bh / 2);
    ctx.textAlign = 'left'; ctx.fillText(b.female + 'm', mid + (b.female / max) * (mid - 70) + 5, y + bh / 2);
    ctx.font = '12px system-ui, sans-serif';
  });
  ctx.fillStyle = '#5b6b7a'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  ctx.fillText('Age group (millions of people, 7th National Census, 2020)', mid, H - 22);
}

/* ---- views ---- */
function kpiCard(label, value, delta, deltaCls, sub, accent) {
  return '<div class="card kpi' + (accent ? ' accent' : '') + '">' +
    '<div class="label">' + esc(label) + '</div>' +
    '<div class="value num">' + value + '</div>' +
    (delta ? '<div class="delta ' + deltaCls + '">' + delta + '</div>' : '') +
    '<div class="sub">' + sub + '</div></div>';
}
function pctChange(key, year) {
  var i = yi(year), cur = SERIES[key].values[i], prev = SERIES[key].values[i - 1];
  if (i === 0 || prev === 0) return null;
  return (cur - prev) / Math.abs(prev) * 100;
}
function viewOverview() {
  var y = state.year, i = yi(y);
  var gdpChg = pctChange('gdp', y), popChg = SERIES.population.values[i] - SERIES.population.values[i - 1];
  var html = '<div class="section-head"><div><h1>China at a glance — ' + y + '</h1>' +
    '<p class="lede">The headline numbers for China in ' + y + ', from the National Bureau of Statistics. ' +
    'Use the year selector above to move through 2015–2024, or open a section for the full story behind each figure.</p></div>' +
    '<span class="pill red">Latest release: 2024 annual data</span></div>';
  html += '<div class="grid kpis">' +
    kpiCard('Population', fmt(val('population'), 1) + ' m', fmtSigned(popChg, 1) + ' m on ' + (y - 1), popChg < 0 ? 'down' : 'up', 'Year-end resident population', true) +
    kpiCard('GDP', '¥' + fmt(val('gdp')) + ' bn', fmtSigned(val('gdpGrowth'), 1) + '% growth', 'up', 'GDP at current prices · per capita ¥' + fmt(val('gdpPerCapita'))) +
    kpiCard('Consumer prices (CPI)', fmtSigned(val('cpi'), 1) + '%', 'PPI ' + fmtSigned(val('ppi'), 1) + '%', val('cpi') >= 0 ? 'up' : 'down', 'Change on previous year') +
    kpiCard('Disposable income / person', '¥' + fmt(val('income')), fmtSigned(pctChange('income', y), 1) + '% on ' + (y - 1), 'up', 'National average, per capita') +
    kpiCard('Retail sales', '¥' + fmt(val('retail')) + ' bn', fmtSigned(pctChange('retail', y), 1) + '% on ' + (y - 1), pctChange('retail', y) >= 0 ? 'up' : 'down', 'Total retail sales of consumer goods') +
    kpiCard('Urban unemployment', fmt(val('unemployment'), 1) + '%', (val('unemployment') - SERIES.unemployment.values[i - 1] <= 0 ? '▼ ' : '▲ ') + fmt(Math.abs(val('unemployment') - SERIES.unemployment.values[i - 1]), 1) + ' pt on ' + (y - 1), 'flat', 'Surveyed urban rate (registered rate before 2018)') +
    '</div>';
  html += '<div class="grid two-wide" style="margin-top:16px">' +
    '<div class="card"><h2>GDP, 2015–2024 <span class="unit">¥ trillion</span></h2>' +
    '<canvas id="chGdp" class="chart" height="260"></canvas>' +
    '<div class="legend"><span><i style="background:#1466b0"></i>GDP (¥ trillion)</span><span><i style="background:#c8102e"></i>Growth rate (%)</span></div>' +
    '<p class="source">Source: National Bureau of Statistics of China. 2024 GDP ¥134.9 trillion, up 5.0% on 2023.</p></div>' +
    '<div class="card"><h2>Economy by sector, ' + y + '</h2>' +
    '<canvas id="chSector" class="chart" height="220"></canvas>' +
    '<div class="legend"><span><i style="background:#1466b0"></i>Primary 6.8%</span><span><i style="background:#0e7a4d"></i>Secondary 36.5%</span><span><i style="background:#c8102e"></i>Tertiary 56.7%</span></div>' +
    '<p class="source">Shares of GDP, 2024. Services have been the largest sector since 2013.</p></div></div>';
  html += '<div class="grid two" style="margin-top:16px">' +
    '<div class="card"><h2>Population pyramid <span class="unit">2020 census</span></h2>' +
    '<canvas id="chPyramid" class="chart" height="300"></canvas>' +
    '<div class="legend"><span><i style="background:#1466b0"></i>Male</span><span><i style="background:#c8102e"></i>Female</span></div></div>' +
    '<div class="card"><h2>Key indicators, ' + y + '</h2><ul class="stat-list">' +
    '<li><span>GDP per capita</span><b>¥' + fmt(val('gdpPerCapita')) + '</b></li>' +
    '<li><span>Grain output</span><b>' + fmt(val('grain'), 1) + ' million tonnes</b></li>' +
    '<li><span>Total trade in goods</span><b>$' + fmt(val('trade')) + ' bn</b></li>' +
    '<li><span>Exports</span><b>$' + fmt(val('exports')) + ' bn</b></li>' +
    '<li><span>R&amp;D expenditure</span><b>¥' + fmt(val('rnd'), 1) + ' bn</b></li>' +
    '<li><span>Urbanization rate</span><b>' + fmt(val('urbanization'), 1) + '%</b></li>' +
    '<li><span>Births / deaths</span><b>' + fmt(val('births'), 2) + ' m / ' + fmt(val('deaths'), 2) + ' m</b></li>' +
    '</ul><p class="source">Source: National Bureau of Statistics of China, annual statistical communiqués.</p>' +
    '<p><a class="btn ghost" href="#/data">Browse the full data table →</a></p></div></div>';
  return html;
}
function viewEconomy() {
  var y = state.year;
  var html = '<div class="section-head"><div><h1>Economy — ' + y + '</h1>' +
    '<p class="lede">Output, growth, spending and trade. China’s economy grew ' + fmt(val('gdpGrowth'), 1) + '% in ' + y +
    ' to ¥' + fmt(val('gdp')) + ' billion.</p></div></div>';
  html += '<div class="grid kpis">' +
    kpiCard('GDP', '¥' + fmt(val('gdp')) + ' bn', fmtSigned(val('gdpGrowth'), 1) + '% growth', 'up', 'At current prices', true) +
    kpiCard('GDP per capita', '¥' + fmt(val('gdpPerCapita')), fmtSigned(pctChange('gdpPerCapita', y), 1) + '% on ' + (y - 1), 'up', 'Per person') +
    kpiCard('Retail sales', '¥' + fmt(val('retail')) + ' bn', fmtSigned(pctChange('retail', y), 1) + '% on ' + (y - 1), 'up', 'Consumer goods') +
    kpiCard('Fixed-asset investment', '¥' + fmt(val('investment')) + ' bn', fmtSigned(pctChange('investment', y), 1) + '% on ' + (y - 1), pctChange('investment', y) >= 0 ? 'up' : 'down', 'Excluding rural households') +
    kpiCard('Exports', '$' + fmt(val('exports')) + ' bn', fmtSigned(pctChange('exports', y), 1) + '% on ' + (y - 1), 'up', 'Goods exports') +
    kpiCard('R&D expenditure', '¥' + fmt(val('rnd'), 1) + ' bn', fmtSigned(pctChange('rnd', y), 1) + '% on ' + (y - 1), 'up', 'Research & development') +
    '</div>';
  html += '<div class="grid two" style="margin-top:16px">' +
    '<div class="card"><h2>GDP and growth, 2015–2024</h2><canvas id="chGdp2" class="chart" height="260"></canvas>' +
    '<div class="legend"><span><i style="background:#1466b0"></i>GDP (¥ trillion)</span><span><i style="background:#c8102e"></i>Growth (%)</span></div></div>' +
    '<div class="card"><h2>Trade in goods, 2015–2024 <span class="unit">$ billion</span></h2><canvas id="chTrade" class="chart" height="260"></canvas>' +
    '<div class="legend"><span><i style="background:#1466b0"></i>Exports</span><span><i style="background:#0e7a4d"></i>Imports</span></div>' +
    '<p class="source">2024: exports $3.58 trillion, imports $2.59 trillion, surplus $0.99 trillion.</p></div></div>';
  html += '<div class="card" style="margin-top:16px"><h2>Macro indicators by year</h2><div class="table-scroll"><table class="data" id="ecoTable"><thead><tr><th>Indicator</th>' +
    YEARS.map(function (yy) { return '<th>' + yy + '</th>'; }).join('') + '</tr></thead><tbody>' +
    ['gdp', 'gdpGrowth', 'gdpPerCapita', 'retail', 'investment', 'exports', 'trade', 'rnd'].map(function (k) {
      var s = SERIES[k];
      return '<tr><td>' + esc(s.name) + ' <span class="small">(' + esc(s.unit) + ')</span></td>' +
        s.values.map(function (v) { return '<td class="num">' + fmt(v, k === 'gdpGrowth' ? 1 : 0) + '</td>'; }).join('') + '</tr>';
    }).join('') + '</tbody></table></div>' +
    '<p class="source">Source: National Bureau of Statistics of China. Investment figures before 2018 are on the pre-revision basis.</p></div>';
  return html;
}
function viewPopulation() {
  var y = state.year, i = yi(y);
  var html = '<div class="section-head"><div><h1>Population — ' + y + '</h1>' +
    '<p class="lede">China’s population was ' + fmt(val('population'), 1) + ' million at the end of ' + y +
    ' — the third consecutive annual fall — with ' + fmt(val('births'), 2) + ' million births and ' + fmt(val('deaths'), 2) + ' million deaths.</p></div></div>';
  html += '<div class="grid kpis">' +
    kpiCard('Total population', fmt(val('population'), 1) + ' m', fmtSigned(SERIES.population.values[i] - SERIES.population.values[i - 1], 1) + ' m on ' + (y - 1), 'down', 'Year-end resident population', true) +
    kpiCard('Births', fmt(val('births'), 2) + ' m', 'Birth rate ' + fmt(val('births') / val('population') * 1000, 2) + '‰', 'flat', 'Births in ' + y) +
    kpiCard('Urbanization', fmt(val('urbanization'), 1) + '%', fmtSigned(val('urbanization') - SERIES.urbanization.values[i - 1], 1) + ' pt on ' + (y - 1), 'up', 'Share living in urban areas') +
    kpiCard('Aged 60 and over', '310.3 m', '22.0% of population', 'flat', '2024 · aged 65+ is 220.2 m (15.6%)') +
    '</div>';
  html += '<div class="grid two" style="margin-top:16px">' +
    '<div class="card"><h2>Population pyramid <span class="unit">2020 census</span></h2><canvas id="chPyramid2" class="chart" height="300"></canvas>' +
    '<div class="legend"><span><i style="background:#1466b0"></i>Male</span><span><i style="background:#c8102e"></i>Female</span></div>' +
    '<p class="source">The 30–49 age groups are the largest — the echo of the 1960s–70s birth cohorts.</p></div>' +
    '<div class="card"><h2>Total population, 2015–2024 <span class="unit">million</span></h2><canvas id="chPop" class="chart" height="260"></canvas>' +
    '<div class="legend"><span><i style="background:#1466b0"></i>Year-end population</span></div>' +
    '<p class="source">Population peaked in 2021 at 1,412.6 million and has fallen each year since.</p></div></div>';
  html += '<div class="grid two" style="margin-top:16px">' +
    '<div class="card"><h2>Age structure, 2024</h2><ul class="stat-list">' +
    AGE_2024.map(function (a) { return '<li><span>' + a.band + '</span><b>' + fmt(a.value, 1) + ' m · ' + fmt(a.share, 1) + '%</b></li>'; }).join('') +
    '</ul><p class="source">Source: National Bureau of Statistics of China, 2024 statistical communiqué.</p></div>' +
    '<div class="card"><h2>Births and deaths, 2015–2024 <span class="unit">million</span></h2><canvas id="chBirths" class="chart" height="260"></canvas>' +
    '<div class="legend"><span><i style="background:#0e7a4d"></i>Births</span><span><i style="background:#c8102e"></i>Deaths</span></div>' +
    '<p class="source">Deaths first exceeded births in 2022; the natural decrease in 2024 was 1.39 million.</p></div></div>';
  return html;
}
function viewPrices() {
  var y = state.year;
  var html = '<div class="section-head"><div><h1>Prices — ' + y + '</h1>' +
    '<p class="lede">Consumer prices rose ' + fmtSigned(val('cpi'), 1) + '% in ' + y + ' while producer prices fell ' + fmt(Math.abs(val('ppi')), 1) + '% — a third straight year of factory-gate deflation.</p></div></div>';
  html += '<div class="grid kpis">' +
    kpiCard('CPI', fmtSigned(val('cpi'), 1) + '%', 'Consumer prices', 'flat', 'Change on previous year', true) +
    kpiCard('PPI', fmtSigned(val('ppi'), 1) + '%', 'Producer prices', 'down', 'Change on previous year') +
    kpiCard('Food CPI', '-0.6%', '2024', 'down', 'Food prices fell in 2024') +
    kpiCard('Services CPI', '+0.5%', '2024', 'up', 'Services prices rose in 2024') +
    '</div>';
  html += '<div class="grid two" style="margin-top:16px">' +
    '<div class="card"><h2>CPI and PPI, 2015–2024 <span class="unit">% year-on-year</span></h2><canvas id="chCpi" class="chart" height="260"></canvas>' +
    '<div class="legend"><span><i style="background:#c8102e"></i>CPI</span><span><i style="background:#1466b0"></i>PPI</span></div>' +
    '<p class="source">CPI peaked at 2.9% in 2019 (pork prices); PPI has been negative since 2023.</p></div>' +
    '<div class="card"><h2>CPI by category, 2024 <span class="unit">% change</span></h2>' +
    '<div class="table-scroll"><table class="data"><thead><tr><th>Category</th><th>Change</th><th></th></tr></thead><tbody>' +
    CPI_CAT_2024.map(function (c) {
      var w = Math.min(100, Math.abs(c.value) / 2 * 100);
      return '<tr><td>' + esc(c.name) + '</td><td class="num">' + fmtSigned(c.value, 1) + '%</td>' +
        '<td class="bar-cell"><div class="bar-track"><div class="bar-fill ' + (c.value < 0 ? 'red' : 'green') + '" style="width:' + Math.max(4, w) + '%"></div></div></td></tr>';
    }).join('') + '</tbody></table></div>' +
    '<p class="source">Source: National Bureau of Statistics of China, 2024.</p></div></div>';
  html += '<div class="callout blue" style="margin-top:16px"><strong>What to watch:</strong> with CPI near zero and PPI falling, China has faced persistent disinflationary pressure since 2023 — weak consumer demand and overcapacity in manufacturing. The 2025 CPI target set by the government is “around 2%”.</div>';
  return html;
}
function regionRows() {
  var rows = PROVINCES.slice();
  var key = state.regionSort, dir = state.regionDir;
  rows.sort(function (a, b) { return (a[key] - b[key]) * dir; });
  return rows;
}
function viewRegions() {
  var top = PROVINCES.slice().sort(function (a, b) { return b.gdp - a.gdp; }).slice(0, 12);
  var html = '<div class="section-head"><div><h1>Regions — provinces, 2024</h1>' +
    '<p class="lede">Provincial figures are for 2024, the latest year published. Guangdong has led China’s provincial economies for over three decades. Click a column heading to sort the table, or type in the box to filter provinces.</p></div></div>';
  html += '<div class="grid two" style="margin-top:4px">' +
    '<div class="card"><h2>Largest provincial economies, 2024 <span class="unit">GDP, ¥ billion</span></h2>' +
    '<canvas id="chProv" class="chart" height="340"></canvas>' +
    '<p class="source">The top three provinces — Guangdong, Jiangsu and Shandong — together produce about 27% of national GDP.</p></div>' +
    '<div class="card"><h2>At a glance</h2><ul class="stat-list">' +
    '<li><span>Largest economy</span><b>Guangdong · ¥14,164 bn</b></li>' +
    '<li><span>Richest per person</span><b>Beijing · ¥227,600</b></li>' +
    '<li><span>Most populous</span><b>Guangdong · 127.8 m</b></li>' +
    '<li><span>Smallest economy</span><b>Tibet · ¥277 bn</b></li>' +
    '<li><span>Provinces over ¥10 tn</span><b>2 (Guangdong, Jiangsu)</b></li>' +
    '<li><span>National GDP</span><b>¥134,908 bn</b></li>' +
    '</ul><p class="source">Provincial GDP as published by provincial statistical bureaus; national total is the NBS figure.</p></div></div>';
  html += '<div class="card" style="margin-top:16px"><h2>All provinces, 2024</h2>' +
    '<div class="toolbar"><input type="search" id="regionFilter" placeholder="Filter provinces…" aria-label="Filter provinces">' +
    '<span class="small">Click a heading to sort. GDP per capita is GDP divided by year-end population.</span></div>' +
    '<div class="table-scroll"><table class="data" id="regionTable"><thead><tr>' +
    '<th data-sort="name">Province</th><th data-sort="gdp">GDP (¥ bn)</th><th data-sort="perCapita">GDP per capita (¥)</th><th data-sort="pop">Population (m)</th><th>Share of national GDP</th>' +
    '</tr></thead><tbody id="regionBody"></tbody></table></div>' +
    '<p class="source">Source: provincial statistical bureaus via the National Bureau of Statistics, 2024. Figures are preliminary.</p></div>';
  return html;
}
function renderRegionBody(filter) {
  var body = $('regionBody'); if (!body) return;
  var rows = regionRows().filter(function (p) {
    return !filter || p.name.toLowerCase().indexOf(filter.toLowerCase()) !== -1;
  });
  if (!rows.length) { body.innerHTML = '<tr><td colspan="5" class="empty">No province matches “' + esc(filter) + '”.</td></tr>'; return; }
  body.innerHTML = rows.map(function (p) {
    var share = p.gdp / 134908 * 100;
    return '<tr><td>' + esc(p.name) + '</td><td class="num">' + fmt(p.gdp) + '</td><td class="num">' + fmt(p.perCapita) + '</td><td class="num">' + fmt(p.pop, 1) + '</td>' +
      '<td class="bar-cell"><div class="bar-track"><div class="bar-fill" style="width:' + Math.max(2, share / 10.5 * 100) + '%"></div></div><span class="small num">' + fmt(share, 1) + '%</span></td></tr>';
  }).join('');
}
function viewData() {
  var cats = ['All'].concat(Object.keys(SERIES).map(function (k) { return SERIES[k].cat; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));
  var html = '<div class="section-head"><div><h1>Data table — every indicator, 2015–2024</h1>' +
    '<p class="lede">All 18 headline indicators in one place. Filter by category, search by name, and download the whole table as CSV.</p></div>' +
    '<button class="btn" id="csvBtn">Download CSV</button></div>';
  html += '<div class="chip-row" id="catChips">' + cats.map(function (c) {
    return '<button class="chip' + (state.dataCat === c ? ' active' : '') + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
  }).join('') + '</div>';
  html += '<div class="toolbar"><input type="search" id="dataSearch" placeholder="Search indicators…" value="' + esc(state.dataQuery) + '" aria-label="Search indicators"></div>';
  html += '<div class="card"><div class="table-scroll"><table class="data" id="dataTable"><thead><tr><th>Indicator</th><th>Unit</th>' +
    YEARS.map(function (yy) { return '<th>' + yy + '</th>'; }).join('') + '</tr></thead><tbody id="dataBody"></tbody></table></div>' +
    '<p class="source">Source: National Bureau of Statistics of China (China Statistical Yearbook; annual statistical communiqués). Unemployment is the registered urban rate for 2015–2017 and the surveyed urban rate from 2018.</p></div>';
  return html;
}
function renderDataBody() {
  var body = $('dataBody'); if (!body) return;
  var q = state.dataQuery.toLowerCase();
  var keys = Object.keys(SERIES).filter(function (k) {
    var s = SERIES[k];
    if (state.dataCat !== 'All' && s.cat !== state.dataCat) return false;
    if (q && s.name.toLowerCase().indexOf(q) === -1) return false;
    return true;
  });
  if (!keys.length) { body.innerHTML = '<tr><td colspan="12" class="empty">No indicators match your filter.</td></tr>'; return; }
  body.innerHTML = keys.map(function (k) {
    var s = SERIES[k];
    return '<tr><td>' + esc(s.name) + '</td><td>' + esc(s.unit) + '</td>' +
      s.values.map(function (v) { return '<td class="num">' + fmt(v, 1) + '</td>'; }).join('') + '</tr>';
  }).join('');
}
function downloadCSV() {
  var lines = [['Indicator', 'Unit'].concat(YEARS).join(',')];
  Object.keys(SERIES).forEach(function (k) {
    var s = SERIES[k];
    lines.push(['"' + s.name.replace(/"/g, '""') + '"', '"' + s.unit + '"'].concat(s.values).join(','));
  });
  var blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'china-statistics-2015-2024.csv';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
}
function viewSearch(q) {
  var query = q.toLowerCase();
  var hits = Object.keys(SERIES).filter(function (k) {
    var s = SERIES[k];
    return s.name.toLowerCase().indexOf(query) !== -1 || s.cat.toLowerCase().indexOf(query) !== -1;
  });
  var prov = PROVINCES.filter(function (p) { return p.name.toLowerCase().indexOf(query) !== -1; });
  var html = '<div class="section-head"><div><h1>Search: “' + esc(q) + '”</h1>' +
    '<p class="lede">' + (hits.length + prov.length) + ' result' + (hits.length + prov.length === 1 ? '' : 's') + '.</p></div></div>';
  if (!hits.length && !prov.length) {
    html += '<div class="card empty">Nothing matches “' + esc(q) + '”. Try GDP, CPI, population, births, trade or a province name.</div>';
  } else {
    html += '<div class="card"><ul class="stat-list">' +
      hits.map(function (k) {
        var s = SERIES[k];
        return '<li><span><a href="#/data">' + esc(s.name) + '</a> <span class="small">· ' + esc(s.cat) + ' · ' + esc(s.unit) + '</span></span><b>' + fmt(s.values[9], 1) + ' (' + state.year + ')</b></li>';
      }).join('') +
      prov.map(function (p) {
        return '<li><span><a href="#/regions">' + esc(p.name) + '</a> <span class="small">· province</span></span><b>GDP ¥' + fmt(p.gdp) + ' bn</b></li>';
      }).join('') + '</ul></div>';
  }
  return html;
}

/* ---- router ---- */
function drawCharts(route) {
  var gdpT = SERIES.gdp.values.map(function (v) { return v / 1000; });
  if (route === 'overview' || route === '') {
    lineChart('chGdp', YEARS, [
      { name: 'GDP', values: gdpT, color: '#1466b0' },
      { name: 'Growth', values: SERIES.gdpGrowth.values, color: '#c8102e', scale: 'right' }
    ], { height: 260, tickFmt: function (t) { return fmt(Math.round(t)); } });
    donut('chSector', [
      { value: 6.8, color: '#1466b0' }, { value: 36.5, color: '#0e7a4d' }, { value: 56.7, color: '#c8102e' }
    ]);
    pyramid('chPyramid');
  } else if (route === 'economy') {
    lineChart('chGdp2', YEARS, [
      { name: 'GDP', values: gdpT, color: '#1466b0' },
      { name: 'Growth', values: SERIES.gdpGrowth.values, color: '#c8102e', scale: 'right' }
    ], { height: 260 });
    lineChart('chTrade', YEARS, [
      { name: 'Exports', values: SERIES.exports.values, color: '#1466b0' },
      { name: 'Imports', values: SERIES.imports.values, color: '#0e7a4d' }
    ], { height: 260 });
  } else if (route === 'population') {
    pyramid('chPyramid2');
    lineChart('chPop', YEARS, [{ name: 'Population', values: SERIES.population.values, color: '#1466b0' }], { height: 260 });
    lineChart('chBirths', YEARS, [
      { name: 'Births', values: SERIES.births.values, color: '#0e7a4d' },
      { name: 'Deaths', values: SERIES.deaths.values, color: '#c8102e' }
    ], { height: 260 });
  } else if (route === 'prices') {
    lineChart('chCpi', YEARS, [
      { name: 'CPI', values: SERIES.cpi.values, color: '#c8102e' },
      { name: 'PPI', values: SERIES.ppi.values, color: '#1466b0' }
    ], { height: 260 });
  } else if (route === 'regions') {
    var top = PROVINCES.slice().sort(function (a, b) { return b.gdp - a.gdp; }).slice(0, 12);
    hbarChart('chProv', top.map(function (p) { return { label: p.name, value: p.gdp, text: fmt(p.gdp), color: p.name === 'Guangdong' ? '#c8102e' : '#1466b0' }; }), { height: 340 });
    renderRegionBody('');
    var f = $('regionFilter');
    if (f) f.addEventListener('input', function () { renderRegionBody(f.value); });
    document.querySelectorAll('#regionTable th[data-sort]').forEach(function (th) {
      th.style.cursor = 'pointer';
      th.addEventListener('click', function () {
        var k = th.getAttribute('data-sort');
        if (state.regionSort === k) state.regionDir *= -1;
        else { state.regionSort = k; state.regionDir = k === 'name' ? 1 : -1; }
        renderRegionBody(f ? f.value : '');
      });
    });
  } else if (route === 'data') {
    renderDataBody();
    var ds = $('dataSearch');
    if (ds) ds.addEventListener('input', function () { state.dataQuery = ds.value; renderDataBody(); });
    document.querySelectorAll('#catChips .chip').forEach(function (ch) {
      ch.addEventListener('click', function () {
        state.dataCat = ch.getAttribute('data-cat'); render();
      });
    });
    var cb = $('csvBtn');
    if (cb) cb.addEventListener('click', downloadCSV);
  }
}
function render() {
  var hash = (location.hash || '#/').replace(/^#\/?/, '');
  var route = hash.split('/')[0] || 'overview';
  var view = $('view');
  var q = ($('globalSearch') || {}).value || '';
  if (q.trim().length > 1 && route !== 'search') {
    view.innerHTML = viewSearch(q.trim());
  } else if (route === 'economy') view.innerHTML = viewEconomy();
  else if (route === 'population') view.innerHTML = viewPopulation();
  else if (route === 'prices') view.innerHTML = viewPrices();
  else if (route === 'regions') view.innerHTML = viewRegions();
  else if (route === 'data') view.innerHTML = viewData();
  else view.innerHTML = viewOverview();
  document.querySelectorAll('[data-nav]').forEach(function (a) {
    a.classList.toggle('active', (a.getAttribute('data-nav') === route) || (route === '' && a.getAttribute('data-nav') === 'overview'));
  });
  if (!(q.trim().length > 1)) drawCharts(route);
  window.scrollTo(0, 0);
}
function init() {
  var sel = $('yearSelect');
  YEARS.slice().reverse().forEach(function (y) {
    var o = document.createElement('option'); o.value = y; o.textContent = y;
    if (y === state.year) o.selected = true;
    sel.appendChild(o);
  });
  sel.addEventListener('change', function () { state.year = Number(sel.value); render(); });
  var gs = $('globalSearch');
  var deb;
  gs.addEventListener('input', function () { clearTimeout(deb); deb = setTimeout(render, 250); });
  window.addEventListener('hashchange', render);
  render();
}
document.addEventListener('DOMContentLoaded', init);
