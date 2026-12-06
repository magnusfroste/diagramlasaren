#!/usr/bin/env node
/* verify.cjs – Diagramläsaren.
   Kontrollerar innehållet, inte webbläsaren: att varje facit stämmer med tabellen,
   att varje mening som sägs har en mp3-fil, att Lgr22-citatet är ordagrant rätt
   och att ingen talsyntes finns kvar i koden. Kör: node verify.cjs */
'use strict';
const fs = require('fs');
const path = require('path');
const HERE = __dirname;
const PUB = path.join(HERE, 'public');

let fel = 0, koll = 0;
function villkor(villk, text) {
  koll += 1;
  if (!villk) { fel += 1; console.log('FEL: ' + text); }
}

/* ---------- data ---------- */
global.window = {};
require(path.join(PUB, 'data.js'));
const D = global.window.DL;
villkor(Array.isArray(D.rundor) && D.rundor.length === 15, 'rundor ska vara 15');
villkor(D.nivaer.length === 3, 'tre nivåer');
for (let n = 1; n <= 3; n += 1) {
  villkor(D.rundor.filter(r => r.niva === n).length === 5, 'nivå ' + n + ' ska ha fem uppgifter');
}

const ORDlista = D.ORD;
function ordWord(n) { return ORDlista[n] || String(n); }

D.rundor.forEach(function (r, idx) {
  const id = 'uppgift ' + (idx + 1) + ' (nivå ' + r.niva + ')';
  const namn = r.data.map(p => p[0]);
  const varden = r.data.map(p => p[1]);
  villkor(r.data.length === 4, id + ': fyra kategorier');
  villkor(new Set(namn).size === 4, id + ': unika kategorinamn');
  villkor(varden.every(v => v >= 2 && v <= 9), id + ': värden mellan 2 och 9');
  villkor(new Set(varden).size === 4, id + ': alla staplar olika (jämförelsen ska vara entydig)');
  villkor(!!r.fraga && !!r.rattText && !!r.hint, id + ': fråga, facit och ledtråd finns');

  if (r.typ === 'mest' || r.typ === 'minst') {
    const rattV = r.data.find(p => p[0] === r.ratt)[1];
    const max = Math.max(...varden), min = Math.min(...varden);
    if (r.typ === 'mest') villkor(rattV === max, id + ': ' + r.ratt + ' ska vara den längsta stapeln');
    else villkor(rattV === min, id + ': ' + r.ratt + ' ska vara den kortaste stapeln');
    villkor(r.rattText.toLowerCase().includes(r.ratt.toLowerCase()) && r.rattText.includes(ordWord(rattV)),
      id + ': facittexten nämner ' + r.ratt + ' och ' + ordWord(rattV));
  } else if (r.typ === 'fler' || r.typ === 'sum') {
    const va = r.data.find(p => p[0] === r.a)[1];
    const vb = r.data.find(p => p[0] === r.b)[1];
    const ratt = r.typ === 'fler' ? va - vb : va + vb;
    villkor(r.svar === ratt, id + ': svaret ska vara ' + ratt + ' (' + r.a + ' ' + va + ', ' + r.b + ' ' + vb + ')');
    villkor(r.alternativ.length === 3, id + ': tre svarsalternativ');
    villkor(r.alternativ.filter(v => v === r.svar).length === 1, id + ': exakt ett rätt alternativ');
    villkor(r.alternativ.every(v => v >= 0 && v <= 20), id + ': alternativ i rimligt intervall');
    if (r.typ === 'fler') villkor(va - vb >= 3, id + ': skillnaden ska vara minst 3');
    villkor(r.hint.includes(ordWord(va)) && r.hint.includes(ordWord(vb)),
      id + ': ledtråden nämner båda staplarnas värden');
    villkor(r.rattText.includes(ordWord(r.svar)), id + ': facittexten nämner ' + ordWord(r.svar));
  } else if (r.typ === 'tabellDiagram' || r.typ === 'diagramTabell') {
    villkor(r.alternativ.length === 3, id + ': tre alternativ');
    villkor(r.ratt >= 0 && r.ratt <= 2, id + ': ratt-index 0–2');
    const ratt = JSON.stringify(r.alternativ[r.ratt]);
    villkor(ratt === JSON.stringify(r.data), id + ': alternativ ' + (r.ratt + 1) + ' ska vara tabellen');
    const lika = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    for (let k = 0; k < 3; k += 1) {
      if (k === r.ratt) continue;
      const alt = r.alternativ[k];
      villkor(!lika(alt, r.data), id + ': alternativ ' + (k + 1) + ' ska skilja sig från tabellen');
      let olika = 0;
      for (let j = 0; j < 4; j += 1) {
        if (alt[j][0] !== r.data[j][0] || alt[j][1] !== r.data[j][1]) olika += 1;
      }
      villkor(olika >= 2, id + ': alternativ ' + (k + 1) + ' ska skilja sig i minst två värden (inte bara en förväxling)');
    }
    villkor(!lika(r.alternativ[0], r.alternativ[1]) && !lika(r.alternativ[1], r.alternativ[2]) && !lika(r.alternativ[0], r.alternativ[2]),
      id + ': alternativen ska vara olika');
  } else {
    villkor(false, id + ': okänd typ ' + r.typ);
  }
  villkor(!/<|>/.test(r.fraga), id + ': ingen html i frågetexten');
});

/* ---------- Lgr22 ordagrant ---------- */
const LGR = 'Tabeller och diagram för att beskriva resultat från undersökningar, såväl med som utan digitala verktyg. Tolkning av data i tabeller och diagram.';
villkor(D.LGR === LGR, 'Lgr22-citatet i data.js är ordagrant rätt');
const html = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8');
villkor(html.includes(LGR), 'Lgr22-citatet står ordagrant i index.html');
villkor(html.includes('MA.4-6.4.3'), 'kurriculum-id står i index.html');

/* ---------- röst: varje mening har en mp3, ingen talsyntes ---------- */
const linesSrc = fs.readFileSync(path.join(PUB, 'ljud', 'lines.js'), 'utf8');
const sandbox = {};
new Function('window', linesSrc)(sandbox);
const ROST = sandbox.__ROST || (sandbox.window && sandbox.window.__ROST);
villkor(Object.keys(ROST).length >= 35, 'lines.js har alla rader (' + Object.keys(ROST).length + ')');

const sagda = new Set([D.START, D.FEL1, D.SLUT]);
D.nivaer.forEach(n => sagda.add(n.tala));
D.rundor.forEach(r => { sagda.add(r.talaFraga); sagda.add(r.rattText); sagda.add(r.hint); });
sagda.forEach(function (text) {
  villkor(ROST[text], 'röst: "' + text.slice(0, 46) + '…" har en rad i lines.js');
});
Object.keys(ROST).forEach(function (text) {
  const id = ROST[text];
  const fil = path.join(PUB, 'ljud', id + '.mp3');
  villkor(fs.existsSync(fil) && fs.statSync(fil).size > 10000, 'mp3 finns: ' + id + '.mp3 (' + text.slice(0, 30) + '…)');
});

const appSrc = fs.readFileSync(path.join(PUB, 'app.js'), 'utf8');
villkor(!appSrc.includes('speechSynthesis'), 'app.js: ingen talsyntes');
const dataSrc = fs.readFileSync(path.join(PUB, 'data.js'), 'utf8');
villkor(!dataSrc.includes('speechSynthesis'), 'data.js: ingen talsyntes');
villkor(!html.includes('speechSynthesis'), 'index.html: ingen talsyntes');

/* ---------- filer och ordning ---------- */
villkor(html.includes('<html lang="sv">'), 'lang="sv"');
villkor(html.includes('viewport-fit=cover'), 'viewport-fit=cover');
['ljud/lines.js', 'ljud/rosten.js', 'data.js', 'app.js'].forEach(function (f) {
  const i = html.indexOf('src="' + f + '"');
  villkor(i >= 0, 'index.html laddar ' + f);
});
villkor(html.indexOf('ljud/lines.js') < html.indexOf('ljud/rosten.js') &&
  html.indexOf('ljud/rosten.js') < html.indexOf('data.js') &&
  html.indexOf('data.js') < html.indexOf('app.js'), 'script-ordningen är lines → rosten → data → app');
villkor(html.includes('https://www.skolappar.org/kotten.js" defer'), 'kotten.js laddas med defer');
villkor(fs.existsSync(path.join(PUB, 'site.webmanifest')), 'manifest finns');
villkor(fs.existsSync(path.join(PUB, 'icon-512.png')) && fs.existsSync(path.join(PUB, 'apple-touch-icon.png')),
  'ikoner finns');
['icon-192.png', 'icon-maskable-512.png', 'favicon-48.png'].forEach(f =>
  villkor(fs.existsSync(path.join(PUB, f)), 'ikonfil ' + f));

/* app.js: facitlogik och knappar */
villkor(appSrc.includes("window.__rost"), 'app.js spelar mp3 via __rost');
villkor(appSrc.includes("skolappar.event") || appSrc.includes('skolappar?.event'), 'skolappar-event skickas');
villkor(appSrc.includes("prefers-reduced-motion") === false, 'rörelser stängs av i css, inte js (information)');

console.log(koll + ' kontroller, ' + fel + ' fel');
process.exit(fel ? 1 : 0);
