/* app.js – Diagramläsaren.
   Tabeller och diagram, matematik åk 4–6 (Lgr22 MA.4-6.4.3).
   Allt ritas i kod, ingen bildfil, ingen talsyntes – bara förinspelade mp3 via __rost. */
(function () {
'use strict';
const D = window.DL;
const $ = (s) => document.querySelector(s);
const ORD = (n) => D.ORD[n] || String(n);

const S = {
  niva: 0, i: 0, ljud: true, fas: 'vila',
  klara: {}, stjarnor: {}, forsok: 0, maxNiva: 3
};

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}
function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return '<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">' +
    '<ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>' +
    '<ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>' +
    '<path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>' +
    '<path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>' +
    '<circle cx="60" cy="86" r="20" fill="#8A5A33"/>' +
    '<circle cx="60" cy="84" r="16" fill="#A97245"/>' +
    '<g transform="' + blick + '">' +
    '<circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>' +
    '<circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>' +
    '</g>' +
    '<circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>' +
    '<circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>' +
    '<path d="' + mun + '" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '</svg>';
}

/* ---------- ljud (WebAudio, skapas vid första tryck) ---------- */
let AC = null;
function pip(frek, dur, typ) {
  if (!S.ljud) return;
  try {
    if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain();
    o.type = typ || 'sine';
    o.frequency.value = frek;
    g.gain.value = 0.06;
    o.connect(g); g.connect(AC.destination);
    const n = AC.currentTime;
    o.start(n);
    g.gain.exponentialRampToValueAtTime(0.0008, n + dur);
    o.stop(n + dur + 0.02);
  } catch (e) {}
}

/* ---------- ritning av diagram och tabeller ---------- */
const MAXAXEL = 10;

function diagramHTML(data, opts) {
  opts = opts || {};
  const visSiffror = !!opts.visSiffror;
  const miniatyr = !!opts.miniatyr;
  let rader = '';
  data.forEach(function (p, k) {
    const namn = p[0], v = p[1];
    const hojd = Math.round((v / MAXAXEL) * 100);
    rader += '<button class="stapel' + (miniatyr ? ' mini' : '') + '" data-namn="' + namn + '"' +
      (miniatyr ? ' tabindex="-1"' : ' aria-label="' + namn + '"') + '>' +
      '<span class="pelare"><span class="fyll" style="height:' + hojd + '%">' +
      '<span class="antal"' + (visSiffror ? '' : ' hidden') + '>' + v + '</span></span></span>' +
      '<span class="etikett">' + namn + '</span></button>';
  });
  return '<div class="diagram' + (miniatyr ? ' mini' : '') + '">' +
    (miniatyr ? '' :
      '<div class="axel" aria-hidden="true">' +
      '<span>10</span><span>8</span><span>6</span><span>4</span><span>2</span><span>0</span></div>') +
    '<div class="plan' + (visSiffror ? ' medlinjer' : '') + '">' + rader + '</div></div>';
}

function tabellHTML(data, miniatyr) {
  let rader = '';
  data.forEach(function (p) {
    rader += '<tr><td>' + p[0] + '</td><td>' + p[1] + '</td></tr>';
  });
  const forsta = data && data.length && (/^(måndag|tisdag|onsdag|torsdag|fredag)$/.test(data[0][0]) ? 'Dag' : 'Vad');
  return '<table class="tabell' + (miniatyr ? ' mini' : '') + '">' +
    '<thead><tr><th>' + forsta + '</th><th>Antal</th></tr></thead><tbody>' + rader + '</tbody></table>';
}

/* ---------- uppgiftsflödet ---------- */
let timer = null;
function setKotte(uttryck, text) {
  $('#kotteRuta').innerHTML = kotten(uttryck);
  if (text !== undefined) $('#fbText').textContent = text;
}

function nivaKlar(niva) {
  return D.rundor.filter(function (r) { return r.niva === niva + 1; })
    .every(function (r, k) { return S.klara[niva + ':' + k]; });
}

function nastaUppgift() {
  /* gå vidare i ordning 1→2→3, hoppa över klarade nivåer */
  let n = S.niva, i = S.i + 1;
  while (n < S.maxNiva && i >= 5) { n += 1; i = 0; }
  if (n < S.maxNiva && i < 5 && nivaKlar(n)) { n += 1; i = 0; while (n < S.maxNiva && nivaKlar(n)) { n += 1; i = 0; } }
  if (n >= S.maxNiva || i >= 5) { if (alltKlart()) { avsluta(); } else { S.niva = 0; S.i = 0; visaUppgift(true); } return; }
  S.niva = n; S.i = i;
  visaUppgift(n === 0 && i === 0);
}

function alltKlart() {
  for (let n = 0; n < S.maxNiva; n += 1) {
    for (let k = 0; k < 5; k += 1) if (!S.klara[n + ':' + k]) return false;
  }
  return true;
}

function antalStjarnor() {
  return Object.keys(S.stjarnor).length;
}

function uppdateraHud() {
  $('#stjarnText').textContent = String(antalStjarnor());
  $('#nivaKnapp').textContent = String(S.niva + 1);
}

function visaUppgift(ForstaPaNivan) {
  clearTimeout(timer);
  const r = D.rundor.filter(function (x) { return x.niva === S.niva + 1; })[S.i];
  S.fas = 'fraga'; S.forsok = 0; S.uppg = r;
  const nyNiva = S.i === 0;
  $('#tema').textContent = r.tema;
  $('#fraga').textContent = r.fraga;
  $('#fbText').textContent = '';
  setKotte(nyNiva ? 'hejar' : 'nyfiken', '');
  const yta = $('#yta');
  if (r.typ === 'tabellDiagram') {
    yta.innerHTML = tabellHTML(r.data, false);
    $('#svar').innerHTML = r.alternativ.map(function (d, k) {
      return '<button class="kort" data-k="' + k + '" aria-label="Alternativ ' + (k + 1) + '">' +
        diagramHTML(d, { miniatyr: true }) + '</button>';
    }).join('');
  } else if (r.typ === 'diagramTabell') {
    yta.innerHTML = diagramHTML(r.data, { visSiffror: true });
    $('#svar').innerHTML = r.alternativ.map(function (d, k) {
      return '<button class="kort" data-k="' + k + '" aria-label="Alternativ ' + (k + 1) + '">' +
        tabellHTML(d, true) + '</button>';
    }).join('');
  } else {
    yta.innerHTML = diagramHTML(r.data, { visSiffror: !!r.visSiffror });
    if (r.typ === 'mest' || r.typ === 'minst') {
      $('#svar').innerHTML = '';
    } else {
      $('#svar').innerHTML = r.alternativ.map(function (v, k) {
        return '<button class="kort siffra" data-k="' + k + '" aria-label="' + ORD(v) + '">' + v + '</button>';
      }).join('');
    }
  }
  uppdateraHud();
  skicka('round_start');
  if (nyNiva) skicka('level', S.niva + 1);
  const nivaLinje = nyNiva ? D.nivaer[S.niva].tala : null;
  if (nivaLinje) tala(nivaLinje);
  timer = setTimeout(function () { tala(r.talaFraga); }, nivaLinje ? 3200 : 900);
}

function visaPuls() {
  const r = S.uppg;
  let el = null;
  if (r.typ === 'mest' || r.typ === 'minst') el = document.querySelector('#yta .stapel[data-namn="' + r.ratt + '"]');
  else el = document.querySelector('#svar .kort[data-k="' + (r.typ === 'fler' || r.typ === 'sum' ? r.alternativ.indexOf(r.svar) : r.ratt) + '"]');
  if (el) el.classList.add('puls');
}

function svar(kandidat, knapp) {
  if (S.fas !== 'fraga') return;
  const r = S.uppg;
  const ratt = (r.typ === 'mest' || r.typ === 'minst') ? kandidat === r.ratt
    : (r.typ === 'fler' || r.typ === 'sum') ? kandidat === r.svar
    : kandidat === r.ratt;
  const nyckel = S.niva + ':' + S.i;
  if (ratt) {
    S.fas = 'klar';
    S.klara[nyckel] = true;
    if (S.forsok === 0 && !S.stjarnor[nyckel]) S.stjarnor[nyckel] = true;
    document.querySelectorAll('#yta .antal').forEach(function (s) { s.hidden = false; });
    knapp && knapp.classList && knapp.classList.add('ratt');
    setKotte('firar', r.rattText);
    pip(660, 0.12); setTimeout(function () { pip(880, 0.18); }, 110);
    tala(r.rattText);
    uppdateraHud();
    skicka('round_done', Math.round(100 * Object.keys(S.klara).length / 15));
    /* vidare först när rösten har läst klart, och bara om barnet är kvar på samma uppgift */
    const gaVidare = alltKlart() ? avsluta : nastaUppgift;
    timer = setTimeout(function () {
      window.__rostNar(function () { if (S.uppg === r && S.fas === 'klar') gaVidare(); });
    }, alltKlart() ? 2200 : 2000);
  } else {
    S.forsok += 1;
    pip(220, 0.16, 'triangle');
    if (S.forsok === 1) {
      setKotte('tanker', D.FEL1);
      tala(D.FEL1);
      S.fas = 'fraga';
    } else {
      setKotte('nyfiken', r.hint);
      tala(r.hint);
      skicka('hint');
      S.fas = 'fraga';
      visaPuls();
    }
  }
}

function avsluta() {
  clearTimeout(timer);
  S.fas = 'slut';
  const n = antalStjarnor();
  $('#rutaKotte').innerHTML = kotten('firar');
  $('#rutaText').textContent = 'Alla uppgifter klara! Du kan tabeller och diagram!';
  $('#rutaStjarn').textContent = '★ ' + n + ' av 15';
  $('#ruta').hidden = false;
  tala(D.SLUT);
  pip(523, 0.14); setTimeout(function () { pip(659, 0.14); }, 140); setTimeout(function () { pip(784, 0.22); }, 280);
}

/* ---------- händelser ---------- */
function bind() {
  $('#spela').addEventListener('click', function () {
    $('#startskarm').hidden = true;
    $('#hud').hidden = false;
    $('#spel').hidden = false;
    S.niva = 0; S.i = 0;
    visaUppgift(true);
  });
  $('#nivaKnapp').addEventListener('click', function () {
    if (S.fas === 'slut') return;
    let n = (S.niva + 1) % S.maxNiva;
    let i = 0;
    while (nivaKlar(n) && n !== S.niva) { n = (n + 1) % S.maxNiva; }
    S.niva = n; S.i = i;
    visaUppgift(true);
  });
  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    $('#ljud').textContent = S.ljud ? '🔊' : '🔇';
    $('#ljud').setAttribute('aria-pressed', String(S.ljud));
    $('#ljud').setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) skicka('sound_off');
  });
  document.addEventListener('click', function (ev) {
    const b = ev.target.closest('#yta .stapel:not(.mini)');
    if (b) { svar(b.getAttribute('data-namn'), b); return; }
    const k = ev.target.closest('#svar .kort');
    if (k) {
      const idx = parseInt(k.getAttribute('data-k'), 10);
      const r = S.uppg;
      if (r.typ === 'fler' || r.typ === 'sum') svar(r.alternativ[idx], k);
      else svar(idx, k);
    }
  }, true);
  $('#rutaKnapp').addEventListener('click', function () {
    $('#ruta').hidden = true;
    S.klara = {}; S.stjarnor = {}; S.niva = 0; S.i = 0;
    visaUppgift(true);
  });
}

function starta() {
  $('#startkotte').innerHTML = kotten('glad');
  setKotte('nyfiken', '');
  bind();
  uppdateraHud();
}

starta();
})();
