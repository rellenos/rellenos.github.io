// Catalunya sobre rails: the trains of the drawing (and the ones still to come), grouped by operator or by kind of
// service, each with a sheet of data and a side view drawn from its numbers. Data: window.TRENS (data.js).
(function () {
  'use strict';
  var D = window.TRENS, $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var fmt = function (n, d) { return new Intl.NumberFormat('ca', { maximumFractionDigits: d || 0 }).format(n); };
  var trains = D.trains;

  // ---------- groups ----------
  var OPS = [
    { id: 'renfe', name: 'Renfe', re: /renfe/i, text: 'Alta velocitat, llarga distància, regionals i Rodalies de Catalunya.' },
    { id: 'ouigo', name: 'Ouigo', re: /ouigo/i, text: "L'alta velocitat de baix cost de la SNCF, entre Barcelona i Madrid." },
    { id: 'iryo', name: 'Iryo', re: /iryo|ilsa/i, text: "L'alta velocitat de Trenitalia i Air Nostrum." },
    { id: 'fgc', name: 'FGC', re: /fgc|generalitat de catalunya$/i, text: 'Ferrocarrils de la Generalitat de Catalunya: Barcelona–Vallès, Llobregat–Anoia, Lleida–la Pobla, cremalleres, funiculars i trens turístics.' },
    { id: 'tmb', name: 'TMB', re: /tmb|metro de barcelona|transports metropolitans/i, text: 'El metro de Barcelona i el funicular de Montjuïc.' },
    { id: 'tram', name: 'TRAM', re: /^tram\b|trambaix|trambes/i, text: 'Trambaix i Trambesòs.' }
  ];
  var KINDS = [
    { id: 'av', name: 'Alta velocitat i llarga distància', types: ['alta-velocitat', 'llarga-distancia'], text: 'Barcelona–Madrid, cap a França i pel corredor mediterrani.' },
    { id: 'rod', name: 'Rodalies i suburbans', types: ['rodalies'], text: "Rodalies de Catalunya i les línies suburbanes d'FGC (Barcelona–Vallès i Llobregat–Anoia)." },
    { id: 'reg', name: 'Regionals', types: ['regional'], text: 'Mitjana distància dins de Catalunya i cap a fora.' },
    { id: 'met', name: 'Metro', types: ['metro'], text: 'El metro de Barcelona.' },
    { id: 'tram', name: 'Tramvies', types: ['tramvia', 'tren-tramvia'], text: 'El TRAM de Barcelona i el futur tramvia del Camp de Tarragona.' },
    { id: 'mun', name: 'Funiculars, cremalleres i turístics', types: ['funicular', 'cremallera', 'turistic'], text: 'Per pujar a la muntanya, i trens que circulen per passejar.' },
    { id: 'loc', name: 'Locomotores', types: ['locomotora'], text: 'Màquines que arrosseguen trens de viatgers o de mercaderies.' }
  ];
  var OLD = { id: 'patrimoni', name: 'Patrimoni', text: 'Trens que ja no fan servei regular: es conserven en museus o circulen en trens turístics.' };
  var TYPE = { 'alta-velocitat': 'alta velocitat', 'llarga-distancia': 'llarga distància', regional: 'regional', rodalies: 'rodalies', metro: 'metro', tramvia: 'tramvia', 'tren-tramvia': 'tren-tramvia', funicular: 'funicular', cremallera: 'cremallera', locomotora: 'locomotora', automotor: 'automotor', turistic: 'turístic' };
  var opOf = function (t) {
    var o = (t.operators || [])[0] || '';
    for (var i = 0; i < OPS.length; i++) if (OPS[i].re.test(o)) return OPS[i];
    return o ? { id: 'op-' + o.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name: o, text: '' } : { id: 'altres', name: 'Altres', text: '' };
  };
  var kindOf = function (t) {
    for (var i = 0; i < KINDS.length; i++) if (KINDS[i].types.indexOf(t.type) >= 0) return KINDS[i];
    return { id: 'altres', name: 'Altres', text: '' };
  };

  // ---------- state (remembered on this device) ----------
  var group = 'op', status = 'all';
  try { if (localStorage.getItem('trens-group') === 'svc') group = 'svc'; } catch (err) {}
  var press = function (box, attr, v) { box.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset[attr] === v ? 'true' : 'false'); }); };

  // ---------- the drawing as a sheet of sprites ----------
  var sheetImg = new Image();
  sheetImg.src = D.sheet.src;
  var sprite = function (box, s, label) {
    var x = box[0], y = box[1], w = box[2], h = box[3];
    return '<span class="spr" style="width:' + (w * s).toFixed(1) + 'px;height:' + (h * s).toFixed(1) + 'px;background-image:url(' + D.sheet.src + ');background-size:' + (D.sheet.w * s).toFixed(1) + 'px ' + (D.sheet.h * s).toFixed(1) + 'px;background-position:' + (-x * s).toFixed(1) + 'px ' + (-y * s).toFixed(1) + 'px" role="img" aria-label="' + esc(label) + '"></span>';
  };
  // the main colour of each train, taken from its picture (the most common bright colour): for its side view
  sheetImg.addEventListener('load', function () {
    try {
      var c = document.createElement('canvas'); c.width = D.sheet.w; c.height = D.sheet.h;
      var g = c.getContext('2d'); g.drawImage(sheetImg, 0, 0);
      trains.forEach(function (t) {
        if (!t.sprites || !t.sprites.length) return;
        var b = t.sprites[0], px = g.getImageData(b[0], b[1], b[2], b[3]).data, n = {}, best = null;
        for (var i = 0; i < px.length; i += 4) {
          var r = px[i], gg = px[i + 1], bb = px[i + 2], mx = Math.max(r, gg, bb), mn = Math.min(r, gg, bb);
          if (mx < 60 || (mx - mn) / mx < 0.45) continue; // greys, black, white and the paper
          var k = (r >> 4) + ',' + (gg >> 4) + ',' + (bb >> 4);
          n[k] = (n[k] || 0) + 1;
          if (!best || n[k] > n[best]) best = k;
        }
        if (best && n[best] > 30) t.livery = 'rgb(' + best.split(',').map(function (v) { return +v * 16 + 8; }).join(',') + ')';
      });
    } catch (err) {}
  });

  // ---------- the cards ----------
  var visible = [];
  function render() {
    var groups = {}, order = [], defs = group === 'op' ? OPS : KINDS;
    defs.forEach(function (d) { groups[d.id] = { def: d, list: [] }; order.push(d.id); });
    groups[OLD.id] = { def: OLD, list: [] };
    trains.forEach(function (t) {
      if (status !== 'all' && t.status !== status) return;
      var d = t.status === 'heritage' ? OLD : group === 'op' ? opOf(t) : kindOf(t);
      if (!groups[d.id]) { groups[d.id] = { def: d, list: [] }; order.push(d.id); }
      groups[d.id].list.push(t);
    });
    order.push(OLD.id);
    var rank = { present: 0, future: 1, heritage: 2 }, types = Object.keys(TYPE);
    var html = '', toc = '';
    visible = [];
    order.forEach(function (id) {
      var gr = groups[id];
      if (!gr.list.length) return;
      gr.list.sort(function (a, b) { return rank[a.status] - rank[b.status] || types.indexOf(a.type) - types.indexOf(b.type) || (a.since || 9999) - (b.since || 9999); });
      toc += '<a href="#g-' + id + '">' + esc(gr.def.name) + '<small>' + gr.list.length + '</small></a>';
      html += '<section class="grp' + (id === OLD.id ? ' old' : '') + '" id="g-' + id + '"><header><h2>' + esc(gr.def.name) + '</h2><span class="n">' + gr.list.length + (gr.list.length === 1 ? ' tren' : ' trens') + '</span></header>'
        + (gr.def.text ? '<p>' + esc(gr.def.text) + '</p>' : '') + '<div class="cards">';
      gr.list.forEach(function (t) {
        visible.push(t);
        var art = t.sprites && t.sprites.length ? sprite(t.sprites[0], 1, t.label) : '<span class="ghost" aria-hidden="true">?</span>';
        var tag = t.status === 'future' ? '<span class="tag">Futur' + (t.since ? ' · ' + t.since : '') + '</span>' : t.status === 'heritage' && t.until ? '<span class="tag old">fins al ' + t.until + '</span>' : '';
        html += '<button type="button" class="tr" data-key="' + esc(t.key) + '">' + tag + '<span class="art">' + art + '</span><span class="cap"><b>' + esc(t.label) + '</b><small>' + esc(t.nick || (t.services || [])[0] || t.name) + '</small></span></button>';
      });
      html += '</div></section>';
    });
    $('groups').innerHTML = html || '<p class="credit">Cap tren amb aquest filtre.</p>';
    $('toc').innerHTML = toc;
  }

  // ---------- the side view: cars, windows, doors and bogies to scale along the train ----------
  function profile(t) {
    var cars = Math.max(1, t.cars || 1), L = t.length || cars * 20;
    var av = t.type === 'alta-velocitat' || t.type === 'llarga-distancia', loco = t.type === 'locomotora' || cars === 1 && !t.doors;
    var k = Math.min(14, 860 / L), x0 = 20, W = L * k, H = t.deck === 2 ? 46 : 36, top = 26, bot = top + H;
    var cw = W / cars, s = '';
    var electric = /kV|V\b/.test(t.voltage || '');
    for (var i = 0; i < cars; i++) {
      var x = x0 + i * cw + (i ? 1.5 : 0), w = cw - (i ? 1.5 : 0) - (i < cars - 1 ? 1.5 : 0);
      var front = i === 0, rear = i === cars - 1, nose = av ? Math.min(w * 0.42, 44) : Math.min(w * 0.12, 8);
      // the body: noses at the ends of the train, square where the cars meet
      var d = 'M' + (x + (front ? nose : 0)) + ' ' + top + 'H' + (x + w - (rear ? nose : 0));
      d += rear ? 'Q' + (x + w) + ' ' + top + ' ' + (x + w) + ' ' + (bot - (av ? 8 : 4)) + 'V' + bot : 'V' + bot;
      d += 'H' + x;
      d += front ? 'V' + (bot - (av ? 8 : 4)) + 'Q' + x + ' ' + top + ' ' + (x + nose) + ' ' + top : 'V' + top;
      s += '<path class="body" d="' + d + 'Z"/>';
      s += '<rect class="stripe" x="' + (x + (front ? nose * 0.4 : 0)) + '" y="' + (bot - 7) + '" width="' + (w - (front ? nose * 0.4 : 0) - (rear ? nose * 0.4 : 0)) + '" height="3"/>';
      // doors, spread along the car (near the ends when there are one or two)
      var nd = loco ? 0 : t.doors || 0, doors = [];
      for (var j = 0; j < nd; j++) doors.push(nd <= 2 && av ? (j === 0 ? 0.1 : 0.9) : (j + 0.5) / nd);
      var inner0 = x + (front ? nose : 4), inner1 = x + w - (rear ? nose : 4), dw = Math.max(4, Math.min(9, w / 14));
      doors.forEach(function (f) {
        var dx = Math.min(Math.max(x + w * f - dw / 2, inner0), inner1 - dw);
        s += '<rect class="door" x="' + dx.toFixed(1) + '" y="' + (top + 6) + '" width="' + dw.toFixed(1) + '" height="' + (H - 12) + '" rx="1.5"/>';
      });
      // windows between the doors, one row per deck
      var decks = t.deck === 2 ? 2 : 1, ww = Math.max(3, Math.min(10, w / 16));
      for (var r = 0; r < decks; r++) {
        var wy = decks === 2 ? top + 7 + r * 18 : top + 8, wh = decks === 2 ? 9 : 10;
        for (var wx = inner0 + 3; wx + ww <= inner1 - 3; wx += ww * 1.7) {
          var hitDoor = doors.some(function (f) { var dx = x + w * f; return wx + ww > dx - dw / 2 - 2 && wx < dx + dw / 2 + 2; });
          if (!hitDoor) s += '<rect class="win" x="' + wx.toFixed(1) + '" y="' + wy + '" width="' + ww.toFixed(1) + '" height="' + wh + '" rx="1"/>';
        }
      }
      // bogies
      [0.16, 0.84].forEach(function (f) { var bx = x + w * f; s += '<circle class="wheel" cx="' + (bx - 4).toFixed(1) + '" cy="' + (bot + 4) + '" r="3.2"/><circle class="wheel" cx="' + (bx + 4).toFixed(1) + '" cy="' + (bot + 4) + '" r="3.2"/>'; });
      if (electric && (i === 0 || (i === cars - 1 && cars > 3) || loco)) {
        var px = x + w * (i === 0 ? 0.55 : 0.45);
        s += '<path class="pan" d="M' + (px - 9) + ' ' + top + 'L' + px + ' ' + (top - 12) + 'L' + (px + 9) + ' ' + (top - 12) + 'M' + (px - 3) + ' ' + (top - 12) + 'H' + (px + 15) + '"/>';
      }
    }
    // the rail and a scale bar
    var step = L > 150 ? 50 : L > 60 ? 20 : 10, sb = step * k;
    s += '<line class="rail" x1="' + (x0 - 10) + '" x2="' + (x0 + W + 10) + '" y1="' + (bot + 8) + '" y2="' + (bot + 8) + '"/>';
    s += '<line class="rail" x1="' + x0 + '" x2="' + (x0 + sb) + '" y1="' + (bot + 24) + '" y2="' + (bot + 24) + '"/><line class="rail" x1="' + x0 + '" x2="' + x0 + '" y1="' + (bot + 20) + '" y2="' + (bot + 28) + '"/><line class="rail" x1="' + (x0 + sb) + '" x2="' + (x0 + sb) + '" y1="' + (bot + 20) + '" y2="' + (bot + 28) + '"/>';
    s += '<text x="' + (x0 + sb + 6) + '" y="' + (bot + 28) + '">' + step + ' m</text>';
    if (t.length) s += '<text x="' + (x0 + W) + '" y="' + (bot + 28) + '" text-anchor="end">' + fmt(t.length, 1) + ' m</text>';
    return '<svg class="profile" viewBox="0 0 ' + Math.max(300, x0 * 2 + W) + ' ' + (bot + 36) + '" role="img" aria-label="Esquema lateral">' + s + '</svg>';
  }

  // ---------- the sheet ----------
  var LABEL = { makers: 'Fabricant', built: 'Construcció', since: 'En servei', fleet: 'Flota', speed: 'Velocitat màxima', length: 'Longitud', cars: 'Cotxes', seats: 'Places assegudes', capacity: 'Capacitat total', gauge: 'Ample de via', voltage: 'Alimentació', power: 'Potència', doors: 'Portes per costat i cotxe', deck: 'Pisos', formation: 'Composició', lines: 'Línies', until: 'Fi del servei', operators: 'Operador', services: 'Serveis' };
  var RCOL = { R1: '#2baada', R2: '#00b46b', 'R2 Nord': '#aed03e', 'R2 Sud': '#007235', R3: '#ff6f3a', R4: '#ffc73e', R7: '#ce8ec0', R8: '#981d79', R11: '#007ab6', R13: '#ff60a7', R14: '#7a6cb1', R15: '#a89883', R16: '#ca2740', R17: '#fe871e', RT1: '#00c6bd', RT2: '#ec9dc6', RG1: '#008ccd', RL3: '#a09e1d', RL4: '#ffe32e' };
  var lum = function (hex) { var n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255; };
  var cur = -1;
  function open(t) {
    cur = visible.indexOf(t);
    var big = window.innerWidth < 640 ? 1.2 : 1.6;
    var art = t.sprites && t.sprites.length ? t.sprites.map(function (b) { return sprite(b, big, t.label); }).join('') : '<span class="ghost" aria-hidden="true">?</span>';
    var stName = { present: 'En servei', future: 'Futur', heritage: 'Patrimoni' }[t.status];
    var pills = '<span class="pill st-' + t.status + '">' + stName + (t.status === 'future' && t.since ? ' · ' + t.since : '') + '</span>'
      + (t.operators || []).map(function (o) { return '<span class="pill">' + esc(o) + '</span>'; }).join('')
      + (t.type ? '<span class="pill">' + esc(TYPE[t.type] || t.type) + '</span>' : '');
    var lines = (t.lines || []).map(function (l) {
      var c = RCOL[l];
      return '<span class="ln"' + (c ? ' style="background:' + c + ';color:' + (lum(c) > 0.6 ? '#1d1d1f' : '#fff') + '"' : '') + '>' + esc(l) + '</span>';
    }).join('');
    var facts = [];
    var add = function (k, v, small) { if (v != null && v !== '') facts.push('<div><dt>' + LABEL[k] + '</dt><dd>' + v + (small ? '<small>' + esc(small) + '</small>' : '') + '</dd></div>'); };
    add('makers', (t.makers || []).map(esc).join(', ') || null);
    add('built', t.built ? esc(t.built) : null);
    add('since', t.since ? (t.status === 'future' ? 'previst el ' : 'des del ') + t.since + (t.until ? ' fins al ' + t.until : '') : null);
    add('fleet', t.fleet != null ? fmt(t.fleet) + ' unitats' : null, t.fleetNote);
    add('speed', t.speed ? fmt(t.speed) + ' km/h' : null);
    add('length', t.length ? fmt(t.length, 1) + ' m' : null);
    add('cars', t.cars ? fmt(t.cars) : null);
    add('seats', t.seats ? fmt(t.seats) : null);
    add('capacity', t.capacity ? fmt(t.capacity) + ' persones' : null);
    add('gauge', t.gauge ? esc(t.gauge) : null);
    add('voltage', t.voltage ? esc(t.voltage) : null);
    add('power', t.power ? fmt(t.power) + ' kW' : null);
    add('doors', t.doors ? fmt(t.doors) : null);
    add('deck', t.deck === 2 ? 'Dos (doble pis)' : null);
    var unv = (t.unverified || []).map(function (f) { return LABEL[f] || f; });
    $('sheet-body').innerHTML = '<div class="sh-top"><div class="sh-art">' + art + '</div><div><h3 id="sheet-title">' + esc(t.label) + '</h3><p class="sub">' + esc(t.name) + (t.nick ? ' · «' + esc(t.nick) + '»' : '') + '</p><div class="pills">' + pills + '</div></div></div>'
      + (t.note ? '<p class="note">' + esc(t.note) + '</p>' : '')
      + (lines ? '<div class="lines">' + lines + '</div>' : '')
      + '<h4>Esquema</h4>' + profile(t) + (t.formation ? '<p class="form">' + esc(t.formation) + '</p>' : '')
      + (facts.length ? '<h4>Dades</h4><dl class="facts">' + facts.join('') + '</dl>' : '')
      + (unv.length ? '<p class="unv">Sense comprovar: ' + esc(unv.join(', ').toLowerCase()) + '.</p>' : '')
      + ((t.sources || []).length ? '<h4>Fonts</h4><ol class="src">' + t.sources.map(function (u) { return '<li><a href="' + esc(u) + '" rel="noopener">' + esc(decodeURI(u).replace(/^https?:\/\/(www\.)?/, '')) + '</a></li>'; }).join('') + '</ol>' : '');
    $('sheet-body').style.setProperty('--livery', t.livery || 'var(--accent)');
    var sh = $('sheet');
    if (!sh.open) sh.showModal();
    sh.scrollTop = 0;
    try { history.replaceState(null, '', '#' + t.key); } catch (err) {}
  }
  var byKey = {};
  trains.forEach(function (t) { byKey[t.key] = t; });

  $('groups').addEventListener('click', function (e) { var b = e.target.closest('.tr'); if (b) open(byKey[b.dataset.key]); });
  $('sheet').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (b) {
      if (b.dataset.act === 'close') $('sheet').close();
      else if (visible.length) open(visible[(cur + (b.dataset.act === 'next' ? 1 : -1) + visible.length) % visible.length]);
      return;
    }
    if (e.target === $('sheet')) $('sheet').close(); // a click on the backdrop
  });
  $('sheet').addEventListener('close', function () { try { history.replaceState(null, '', location.pathname); } catch (err) {} });
  document.addEventListener('keydown', function (e) {
    if (!$('sheet').open || !visible.length) return;
    if (e.key === 'ArrowRight') open(visible[(cur + 1) % visible.length]);
    if (e.key === 'ArrowLeft') open(visible[(cur - 1 + visible.length) % visible.length]);
  });
  $('group').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    group = b.dataset.g; press($('group'), 'g', group);
    try { localStorage.setItem('trens-group', group); } catch (err) {}
    render();
  });
  $('status').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    status = b.dataset.s; press($('status'), 's', status);
    render();
  });
  press($('group'), 'g', group);
  press($('status'), 's', status);
  render();
  var start = byKey[decodeURIComponent(location.hash.slice(1))];
  if (start) open(start);
})();
