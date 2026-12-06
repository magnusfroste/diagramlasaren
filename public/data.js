/* data.js – Diagramläsaren.
   Tabeller och diagram, matematik åk 4–6 (Lgr22 MA.4-6.4.3, ordagrant i index.html).
   Alla data är påhittade klassrumdata: Kottens klass har röstat.
   Facit är handskrivet per uppgift; verify.cjs räknar om det från data. */
(function () {
'use strict';

const ORD = ['noll', 'en', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio', 'elva', 'tolv'];

const rundor = [
  /* ---------- Nivå 1: vilket är mest, vilket är minst ---------- */
  { niva: 1, typ: 'mest', tema: 'Favoritfrukt',
    data: [['äpple', 7], ['banan', 5], ['päron', 3], ['apelsin', 6]],
    ratt: 'äpple', visSiffror: false,
    fraga: 'Vilken är mest?',
    rattText: 'Äpple är mest med sju röster.',
    hint: 'Äpple är mest med sju röster.' },
  { niva: 1, typ: 'mest', tema: 'Favoritdjur',
    data: [['katt', 8], ['hund', 4], ['häst', 2], ['kanin', 6]],
    ratt: 'katt', visSiffror: false,
    fraga: 'Vilken är mest?',
    rattText: 'Katt är mest med åtta röster.',
    hint: 'Katt är mest med åtta röster.' },
  { niva: 1, typ: 'minst', tema: 'Favoritfärg',
    data: [['blå', 9], ['grön', 4], ['röd', 2], ['gul', 5]],
    ratt: 'röd', visSiffror: false,
    fraga: 'Vilken är minst?',
    rattText: 'Röd är minst med två röster.',
    hint: 'Röd är minst med två röster.' },
  { niva: 1, typ: 'minst', tema: 'Favoritbär',
    data: [['blåbär', 6], ['lingon', 2], ['hallon', 5], ['hjortron', 3]],
    ratt: 'lingon', visSiffror: false,
    fraga: 'Vilken är minst?',
    rattText: 'Lingon är minst med två röster.',
    hint: 'Lingon är minst med två röster.' },
  { niva: 1, typ: 'mest', tema: 'Favoritleksak',
    data: [['boll', 7], ['byggbitar', 4], ['docka', 8], ['bil', 3]],
    ratt: 'docka', visSiffror: false,
    fraga: 'Vilken är mest?',
    rattText: 'Docka är mest med åtta röster.',
    hint: 'Docka är mest med åtta röster.' },

  /* ---------- Nivå 2: läsa av staplarna, räkna ---------- */
  { niva: 2, typ: 'fler', tema: 'Favoritfrukt',
    data: [['äpple', 8], ['banan', 6], ['päron', 4], ['apelsin', 3]],
    a: 'äpple', b: 'päron', svar: 4, alternativ: [4, 3, 5], visSiffror: true,
    fraga: 'Hur många fler röster fick äpple än päron?',
    rattText: 'Äpple fick åtta och päron fick fyra, alltså fyra fler.',
    hint: 'Äpplestapeln når åtta och päronstapeln når fyra. Åtta minus fyra är fyra.' },
  { niva: 2, typ: 'sum', tema: 'Favoritdjur',
    data: [['katt', 5], ['hund', 9], ['häst', 3], ['kanin', 6]],
    a: 'hund', b: 'häst', svar: 12, alternativ: [12, 10, 13], visSiffror: true,
    fraga: 'Hur många röster fick hund och häst tillsammans?',
    rattText: 'Hund fick nio och häst fick tre. Nio och tre är tolv.',
    hint: 'Hundstapeln når nio och häststapeln når tre. Nio och tre blir tolv.' },
  { niva: 2, typ: 'fler', tema: 'Favoritfärg',
    data: [['blå', 6], ['grön', 9], ['röd', 4], ['gul', 2]],
    a: 'grön', b: 'gul', svar: 7, alternativ: [7, 5, 6], visSiffror: true,
    fraga: 'Hur många fler röster fick grön än gul?',
    rattText: 'Grön fick nio och gul fick två, alltså sju fler.',
    hint: 'Den gröna stapeln når nio och den gula når två. Nio minus två är sju.' },
  { niva: 2, typ: 'sum', tema: 'Favoritbär',
    data: [['blåbär', 8], ['lingon', 5], ['hallon', 3], ['hjortron', 4]],
    a: 'blåbär', b: 'hallon', svar: 11, alternativ: [11, 10, 12], visSiffror: true,
    fraga: 'Hur många röster fick blåbär och hallon tillsammans?',
    rattText: 'Blåbär fick åtta och hallon fick tre. Åtta och tre är elva.',
    hint: 'Blåbären når åtta och hallonen når tre. Tillsammans blir det elva.' },
  { niva: 2, typ: 'fler', tema: 'Favoritleksak',
    data: [['boll', 6], ['byggbitar', 9], ['docka', 2], ['bil', 5]],
    a: 'byggbitar', b: 'docka', svar: 7, alternativ: [7, 6, 8], visSiffror: true,
    fraga: 'Hur många fler röster fick byggbitar än docka?',
    rattText: 'Byggbitar fick nio och docka fick två, alltså sju fler.',
    hint: 'Byggbitarna når nio och dockan når två. Nio minus två är sju.' },

  /* ---------- Nivå 3: tabell och diagram ska stämma ---------- */
  { niva: 3, typ: 'tabellDiagram', tema: 'Träning i veckan', dagar: true,
    data: [['måndag', 5], ['tisdag', 8], ['onsdag', 3], ['torsdag', 6]],
    ratt: 1,
    alternativ: [
      [['måndag', 5], ['tisdag', 3], ['onsdag', 8], ['torsdag', 6]],
      [['måndag', 5], ['tisdag', 8], ['onsdag', 3], ['torsdag', 6]],
      [['måndag', 8], ['tisdag', 5], ['onsdag', 3], ['torsdag', 6]]
    ],
    fraga: 'Vilket diagram stämmer med tabellen?',
    rattText: 'Tisdag var mest med åtta, onsdag minst med tre. Diagram ett och tre byter plats.',
    hint: 'Tabellen säger tisdag åtta och onsdag tre. Välj diagrammet där tisdag är längst.' },
  { niva: 3, typ: 'tabellDiagram', tema: 'Bilar vi såg', dagar: false,
    data: [['röd', 7], ['blå', 2], ['grön', 5], ['svart', 4]],
    ratt: 0,
    alternativ: [
      [['röd', 7], ['blå', 2], ['grön', 5], ['svart', 4]],
      [['röd', 7], ['blå', 5], ['grön', 2], ['svart', 4]],
      [['röd', 4], ['blå', 2], ['grön', 5], ['svart', 7]]
    ],
    fraga: 'Vilket diagram stämmer med tabellen?',
    rattText: 'Röd var mest med sju, blå minst med två. Diagram två och tre byter plats.',
    hint: 'Röd ska vara längst: sju. Blå kortast: två.' },
  { niva: 3, typ: 'tabellDiagram', tema: 'Böcker i veckan', dagar: true,
    data: [['måndag', 3], ['tisdag', 6], ['onsdag', 9], ['torsdag', 2]],
    ratt: 2,
    alternativ: [
      [['måndag', 3], ['tisdag', 9], ['onsdag', 6], ['torsdag', 2]],
      [['måndag', 2], ['tisdag', 6], ['onsdag', 9], ['torsdag', 3]],
      [['måndag', 3], ['tisdag', 6], ['onsdag', 9], ['torsdag', 2]]
    ],
    fraga: 'Vilket diagram stämmer med tabellen?',
    rattText: 'Onsdag var mest med nio, torsdag minst med två. Diagram ett och två byter plats.',
    hint: 'Onsdag ska vara längst: nio. Torsdag kortast: två.' },
  { niva: 3, typ: 'diagramTabell', tema: 'Nötter per dag', dagar: true, visSiffror: true,
    data: [['måndag', 4], ['tisdag', 7], ['onsdag', 2], ['torsdag', 8]],
    ratt: 2,
    alternativ: [
      [['måndag', 4], ['tisdag', 2], ['onsdag', 7], ['torsdag', 8]],
      [['måndag', 8], ['tisdag', 7], ['onsdag', 2], ['torsdag', 4]],
      [['måndag', 4], ['tisdag', 7], ['onsdag', 2], ['torsdag', 8]]
    ],
    fraga: 'Vilken tabell stämmer med diagrammet?',
    rattText: 'Torsdag var mest med åtta, onsdag minst med två. Tabell ett och två byter plats.',
    hint: 'Torsdag ska stå åtta och onsdag två. Välj tabellen med åtta på torsdag.' },
  { niva: 3, typ: 'diagramTabell', tema: 'Fiskar i dammen', dagar: false, visSiffror: true,
    data: [['abborre', 6], ['gös', 3], ['gädda', 5], ['mört', 9]],
    ratt: 1,
    alternativ: [
      [['abborre', 9], ['gös', 3], ['gädda', 5], ['mört', 6]],
      [['abborre', 6], ['gös', 3], ['gädda', 5], ['mört', 9]],
      [['abborre', 6], ['gös', 5], ['gädda', 3], ['mört', 9]]
    ],
    fraga: 'Vilken tabell stämmer med diagrammet?',
    rattText: 'Mört var mest med nio, gös minst med tre. Tabell ett och tre byter plats.',
    hint: 'Mörten ska stå nio och gösen tre. Välj tabellen med nio på mört.' }
];

window.DL = {
  ORD: ORD,
  rundor: rundor,
  nivaer: [
    { namn: 'Mest och minst',
      tala: 'Nivå ett. Titta på staplarna. Tryck på den som är längst, eller kortast.' },
    { namn: 'Hur många fler?',
      tala: 'Nivå två. Läs vad staplarna når. Hur många fler, och hur många tillsammans?' },
    { namn: 'Tabell och diagram',
      tala: 'Nivå tre. Tabellen och diagrammet ska stämma med varandra.' }
  ],
  START: 'Kottens klass har röstat. Låt oss läsa tabeller och diagram!',
  FEL1: 'Nästan! Titta igen.',
  SLUT: 'Alla uppgifter klara! Du kan tabeller och diagram!',
  LGR: 'Tabeller och diagram för att beskriva resultat från undersökningar, såväl med som utan digitala verktyg. Tolkning av data i tabeller och diagram.'
};

/* Frågan som sägs per uppgift – komponerad, alltid samma som visas. */
window.DL.rundor.forEach(function (r) { if (!r.talaFraga) r.talaFraga = r.fraga; });

})();
