# INSKICK — Diagramläsaren

**URL:** https://diagramlasaren.shipholm.dev
**Repo:** github.com/magnusfroste/diagramlasaren (main = det som byggs)
**Ämne:** Matematik · **Årskurs:** Årskurs 4–6 (innehållet ligger på åk 3–4-nivå) · **Typ:** Övningsapp · **Enhet:** Alla enheter

**Kort beskrivning:** Läs tabeller och diagram med Kotten! Tryck på längsta eller kortaste stapeln, räkna ut hur många fler och hur många tillsammans, och se till att tabellen och diagrammet stämmer. Tre nivåer, femton uppgifter, en stjärna per uppgift på första försöket.

**Long description:** Diagramläsaren tränar att läsa stapeldiagram, ritdiagram och tabeller — ett verkligt kunskapskrav i matematik årskurs 4–6 (MA.4-6.4.3). Barnet ser ett litet diagram: favoritfrukter, favoritdjur, favoritfärger eller antal träningar per dag. Nivå ett: tryck på stapeln som är längst eller kortast. Nivå två: räkna ut hur många fler en stapel är än en annan, eller hur många tillsammans — svara med sifferkort. Nivå tre: en tabell och ett diagram över samma data, barnet kontrollerar att de stämmer och svarar på frågan. Ett fel svar ger ett vänligt "Nästan! Titta igen." och pulsen visar var barnet ska titta; efter två försök visas talen ovanför staplarna så att uppgiften kan räknas ut. Alla instruktioner spelas in som röst på svenska (och står som text för det tysta klassrummet). Inga konton, ingen reklam, inga spårare — bara diagram.

**Lgr22:** MA.4-6.4.3, MA.4-6.1.6 (citat i KONCEPT.md).

## Testplan och utfall (alla mätta i riktig Chromium, inte bara byggt)
| Kontroll | Krav | Utfall |
|---|---|---|
| Spelbar med bara fingrar | hel runda via tryck | ✅ 15 uppgifter klickade igenom, nivåskiften 5→2→3 (auto), slutrutan ★ 14 av 15 när en uppgift tagit tre försök |
| Ryms på skärmen | scrollY/X = 0 | ✅ 1024×768, 768×1024, 390×844, 1440×900 — alla 0/0 |
| Tryckytor | ≥ 44 px | ✅ inga kontroller under 44 px i någon storlek (staplar 92 px+ höga) |
| Kottens hörn | tomt 80×80 | ✅ kontrollerat med rect-intersektion i tre storlekar (efter korrigering av #tema-marginal) |
| Röst | mp3 för varje replik, ingen talsyntes | ✅ `grep -c speechSynthesis` = 0 i app.js; 40 repliker i ljud/, fil d01.mp3 = 200 audio/mpeg 54 956 B, `__rostSpelar()` true vid uppspelning, tyst läge: text syns, ingen spelning |
| Korrekt fakta | facit stämmer | ✅ verify.cjs 281 kontroller, 0 fel (facit mot data, leddtrådar, skrivregler) |
| Ingen inloggning/reklam/länkar ut | — | ✅ inga formulär, ingen utgående länk, bara kotten.js + egna filer |

**Kortbild:** kort.png 1200×900 — nivå 2-uppgiften "Favoritfrukt / Hur många fler röster fick äpple än päron?" med tal på staplarna och sifferkort (rå skärmdump, ingen pålagt text).
