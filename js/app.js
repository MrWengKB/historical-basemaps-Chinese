(() => {
  'use strict';
  const STORE = 'historical-basemaps-zh.v1';
  const qs = new URLSearchParams(location.search);
  const embed = qs.has('embed');
  if (embed) document.body.classList.add('embed');
  const saved = (() => { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; } })();
  const state = {
    lang: (qs.get('lang') || saved.lang) === 'en' ? 'en' : 'zh',
    idx: 0,
  };
  const MAPS = window.MAPS;
  const T = {
    zh: { title: '历史疆域地图', loading: '正在加载地图…', err: '地图加载失败，请刷新重试。', part: '隶属', of: '属于',
      foot: '地图数据：<a href="https://github.com/aourednik/historical-basemaps" target="_blank" rel="noopener">historical-basemaps</a>（André Ourednik 及贡献者，GPL-3.0 许可）。中文地名与本页面为改编版本，同样以 <a href="https://www.gnu.org/licenses/gpl-3.0.html" target="_blank" rel="noopener">GPL-3.0</a> 发布：<a href="https://github.com/MrWengKB/historical-basemaps-Chinese" target="_blank" rel="noopener">源代码</a>。疆界为近似，仅供参考。' },
    en: { title: 'Historical Basemaps', loading: 'Loading map…', err: 'Could not load the map. Please refresh.', part: 'Subject of', of: 'Part of',
      foot: 'Map data: <a href="https://github.com/aourednik/historical-basemaps" target="_blank" rel="noopener">historical-basemaps</a> by André Ourednik and contributors, licensed GPL-3.0. Chinese names and this viewer are a modified version, also under <a href="https://www.gnu.org/licenses/gpl-3.0.html" target="_blank" rel="noopener">GPL-3.0</a>: <a href="https://github.com/MrWengKB/historical-basemaps-Chinese" target="_blank" rel="noopener">source</a>. Borders are approximate.' },
  };
  const $ = (id) => document.getElementById(id);
  const t = (k) => T[state.lang][k];
  const save = () => { if (!embed) localStorage.setItem(STORE, JSON.stringify({ lang: state.lang, year: MAPS[state.idx][0] })); };
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function fmtYear(y, lang = state.lang) {
    if (y < 0) return lang === 'zh' ? `公元前${-y}年` : `${-y} BCE`;
    return lang === 'zh' ? `${y}年` : `${y} CE`;
  }
  // Nearest map to a requested year (ties go to the earlier map).
  function nearestIdx(y) {
    let best = 0;
    MAPS.forEach(([my], i) => { if (Math.abs(my - y) < Math.abs(MAPS[best][0] - y)) best = i; });
    return best;
  }
  const reqYear = qs.has('year') ? parseInt(qs.get('year'), 10) : (embed ? NaN : saved.year);
  state.idx = Number.isFinite(reqYear) ? nearestIdx(reqYear) : 0;

  // ---------- names ----------
  // place-names.json: one entry per upstream name. place-names-by-year.json: per-map overrides where
  // the same upstream label needs a period-specific name (e.g. "Great Khanate" in 1279 -> 元朝).
  let NAMES = {}, BYYEAR = {};
  const entry = (raw) => {
    const k = String(raw).trim();
    return (BYYEAR[MAPS[state.idx][0]] || {})[k] || NAMES[k];
  };
  const nameOf = (raw, lang = state.lang) => {
    if (!raw) return '';
    const e = entry(raw), b = NAMES[String(raw).trim()];
    return (e && e[lang]) || (b && b[lang]) || raw;
  };

  // ---------- map ----------
  const box = $('map');
  const svg = d3.select(box).append('svg');
  const gRoot = svg.append('g');
  const gLand = gRoot.append('g');
  const gLbl = svg.append('g');
  const projection = d3.geoNaturalEarth1();
  const path = d3.geoPath(projection);
  let W = 0, H = 0, k = 1, tr = d3.zoomIdentity;
  let features = [], labelCands = [], selected = null;

  function hue(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
  function fill(f) {
    const n = f.properties.SUBJECTO || f.properties.NAME;
    if (!n) return '#d9d2c3';
    const h = hue(n);
    return `hsl(${h % 360},${38 + (h >> 9) % 22}%,${66 + (h >> 4) % 14}%)`;
  }

  function size() {
    W = box.clientWidth; H = box.clientHeight;
    svg.attr('viewBox', `0 0 ${W} ${H}`);
    projection.fitExtent([[6, 6], [W - 6, H - 6]], { type: 'Sphere' });
  }

  function drawBase() {
    gLand.selectAll('*').remove();
    gLand.append('path').datum({ type: 'Sphere' }).attr('class', 'sphere').attr('d', path);
    gLand.append('path').datum(d3.geoGraticule10()).attr('class', 'graticule').attr('d', path);
    gLand.selectAll('path.land').data(features).enter().append('path')
      .attr('class', 'land').attr('d', path).attr('fill', fill)
      .on('click', (f) => { d3.event.stopPropagation(); select(f); });
    // one label per name, at its largest polygon
    const best = new Map();
    for (const f of features) {
      const n = f.properties.NAME; if (!n) continue;
      const a = path.area(f);
      if (!best.has(n) || best.get(n).a < a) best.set(n, { f, a });
    }
    labelCands = [...best.values()].sort((x, y) => y.a - x.a).map(({ f, a }) => {
      const b = path.bounds(f);
      return { f, a, c: path.centroid(f), w: b[1][0] - b[0][0], h: b[1][1] - b[0][1] };
    }).filter(d => isFinite(d.c[0]));
    drawLabels();
  }

  function textW(s, fs) { let w = 0; for (const ch of s) w += /[⺀-鿿豈-﫿]/.test(ch) ? fs : fs * 0.58; return w; }

  function drawLabels() {
    const placed = [];
    const out = [];
    for (const d of labelCands) {
      const pw = d.w * k, ph = d.h * k;
      if (pw < 18 || ph < 8) continue;
      const s = nameOf(d.f.properties.NAME);
      const fs = Math.max(9, Math.min(15, Math.sqrt(d.a) * k / 9));
      const tw = textW(s, fs);
      if (tw > pw * 1.6) continue;
      const x = tr.applyX(d.c[0]), y = tr.applyY(d.c[1]);
      if (x < -tw || x > W + tw || y < -20 || y > H + 20) continue;
      const r = [x - tw / 2 - 2, y - fs / 2 - 1, x + tw / 2 + 2, y + fs / 2 + 1];
      if (placed.some(p => r[0] < p[2] && r[2] > p[0] && r[1] < p[3] && r[3] > p[1])) continue;
      placed.push(r); out.push({ s, x, y, fs });
      if (out.length > 400) break;
    }
    const sel = gLbl.selectAll('text').data(out);
    sel.exit().remove();
    sel.enter().append('text').attr('class', 'lbl').merge(sel)
      .attr('x', d => d.x).attr('y', d => d.y).style('font-size', d => d.fs + 'px').text(d => d.s);
  }

  const zoom = d3.zoom().scaleExtent([1, 40]).on('zoom', () => {
    tr = d3.event.transform; k = tr.k;
    gRoot.attr('transform', tr);
    drawLabels();
  });
  svg.call(zoom).on('dblclick.zoom', null);
  svg.on('click', () => select(null));
  $('zin').onclick = () => svg.transition().duration(250).call(zoom.scaleBy, 1.8);
  $('zout').onclick = () => svg.transition().duration(250).call(zoom.scaleBy, 1 / 1.8);

  function select(f) {
    selected = f;
    gLand.selectAll('path.land').classed('sel', d => f && d.properties.NAME === f.properties.NAME);
    const info = $('info');
    if (!f || !f.properties.NAME) { info.hidden = true; return; }
    const p = f.properties, L = state.lang, O = L === 'zh' ? 'en' : 'zh';
    let html = `<b>${esc(nameOf(p.NAME))}</b><small>${esc(nameOf(p.NAME, O))}</small>`;
    if (p.SUBJECTO && p.SUBJECTO !== p.NAME) html += `<small>${esc(t('part'))}：${esc(nameOf(p.SUBJECTO))}</small>`;
    else if (p.PARTOF && p.PARTOF !== p.NAME) html += `<small>${esc(t('of'))}：${esc(nameOf(p.PARTOF))}</small>`;
    const e = entry(p.NAME);
    if (e && e.note && L === 'zh') html += `<small>⚠ ${esc(e.note)}</small>`;
    info.innerHTML = html; info.hidden = false;
  }

  // ---------- loading ----------
  const cache = new Map();
  let loadSeq = 0;
  async function show(i) {
    state.idx = Math.max(0, Math.min(MAPS.length - 1, i));
    renderBar(); save();
    const seq = ++loadSeq;
    $('status').textContent = t('loading');
    try {
      const file = MAPS[state.idx][1];
      if (!cache.has(file)) cache.set(file, fetch('geojson/' + file).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }));
      const gj = await cache.get(file);
      if (seq !== loadSeq) return;
      features = gj.features.filter(f => f.geometry);
      // d3 expects clockwise outer rings; rewind polygons that would otherwise cover the globe
      for (const f of features) if (d3.geoArea(f) > 2 * Math.PI) rewind(f.geometry);
      $('status').textContent = '';
      select(null);
      drawBase();
      if (window.gtag) gtag('event', 'view_map', { event_label: String(MAPS[state.idx][0]) });
    } catch (e) {
      console.error(e);
      if (seq === loadSeq) { cache.delete(MAPS[state.idx][1]); $('status').textContent = t('err'); }
    }
  }
  function rewind(g) {
    const polys = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
    for (const p of polys) for (const ring of p) ring.reverse();
  }

  function renderBar() {
    $('yearSel').innerHTML = MAPS.map(([y], i) => `<option value="${i}"${i === state.idx ? ' selected' : ''}>${esc(fmtYear(y))}</option>`).join('');
    $('prev').disabled = state.idx === 0;
    $('next').disabled = state.idx === MAPS.length - 1;
  }
  function renderStatic() {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.title = state.lang === 'zh' ? '历史疆域地图 · Historical Basemaps' : 'Historical Basemaps · 历史疆域地图';
    $('title').textContent = t('title');
    $('langBtn').textContent = state.lang === 'zh' ? 'EN' : '中文';
    $('foot').innerHTML = t('foot');
    renderBar();
  }

  $('yearSel').onchange = (e) => show(+e.target.value);
  $('prev').onclick = () => show(state.idx - 1);
  $('next').onclick = () => show(state.idx + 1);
  $('langBtn').onclick = () => {
    state.lang = state.lang === 'zh' ? 'en' : 'zh'; save(); renderStatic(); drawLabels(); select(selected);
  };
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'SELECT') return;
    if (e.key === 'ArrowLeft') show(state.idx - 1);
    if (e.key === 'ArrowRight') show(state.idx + 1);
  });
  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { size(); if (features.length) drawBase(); }, 150); });

  renderStatic(); size();
  Promise.all(['i18n/place-names.json', 'i18n/place-names-by-year.json'].map(u => fetch(u).then(r => r.json())))
    .then(([a, b]) => { NAMES = a; BYYEAR = b; drawLabels(); select(selected); }).catch(console.error);
  show(state.idx);
})();
