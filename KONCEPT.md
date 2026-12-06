# Diagramläsaren — KONCEPT

- **En sak per app:** läsa stapeldiagram, ritdiagram och tabeller — välja längst/kortast, räkna ut "hur många fler" och "hur många tillsammans", och se att tabell och diagram stämmer.
- **Målgrupp:** årskurs 3–6 (huvudsakligen 3–4), matematik.
- **Kärnmekanik (touch först):** tryck på den stapel som svarar på frågan (nivå 1); på nivå 2–3 tre sifferkort (92 px). Ett fel → "Nästan! Titta igen." + puls på rätt stapel; två fel → talen på staplarna visas så frågan kan räknas ut. Ingen tredje chans krävs — tredje trycket svarar med hjälp på.
- **5-minuterssession:** 15 uppgifter i tre nivåer (5+5+5), auto-avancering efter rätt svar, spelar igen-knapp på slutrutan.
- **Belöning barnet kan berätta om:** "Jag fick 15 stjärnor!" — en stjärna per uppgift som löses på första försöket, räknare i HUD:n, kotten hoppar på slutrutan.
- **Vad barnet lär:** avläsa diagram ( längst/kortast), koppla tal till staplar (vågrätsaxel 0–10), läsa tabell + ritdiagram och räkna differens/summa, och se att tabell och diagram beskriver samma data.
- **Lgr22-punkter (matematik 4–6, citerade ordagrant från Skolverket via katalogens `get_curriculum`):**
  1. MA.4-6.4.3 — "Tabeller och diagram för att beskriva resultat från undersökningar, såväl med som utan digitala verktyg. Tolkning av data i tabeller och diagram."
  2. MA.4-6.1.6 — "De fyra räknesätten och regler för deras användning vid beräkningar med naturliga tal." (nivå 2–3: differenser och summor mellan värden i diagrammet)
- **Varför det funkar på iPad:** hela spelfältet på en skärm i både liggande och stående, stora tryckytor (staplar > 90 px höga, kort 92 px), ingen sidscroll, röst på svenska (mp3, `omni`, attribution) + text som fallback i tyst klassrum.
- **Scaffoldning utan läsning (childrens-game-design):** nivåinstruktionen talas och skrivs samtidigt; rätt stapel pulserar efter två försök; talen på staplarna dyker upp i stället för en textförklaring; alla ledtrådar är bilder/tal, inte text att läsa.
- **Källor:** Riksdagens kursplan Lgr22 (matematik åk 3–6, citat kopierat ordagrant från `get_curriculum`), inspiration till mekaniken: Seterra/Marianne Wartoft (ren fråga–svar-loop utan dekoration) och PappasAppars kategori Matteappar (diagramapparna som barn faktiskt spelar är frågebaserade).
- **Validering:** `delegate_task`-steg kunde inte köras i den här sessionen (inget delegeringsverktyg tillgängligt). Självkritik enligt de tre frågorna: (a) ja — plock+antal är en bekant loop, 15 snabba rundor; (b) ja — tolkning av tabeller/diagram är ett verkligt kunskapskrav åk 3–6; (c) låg risk — ingen motor, ingen fysik, bara DOM + förrenderad röst.
- **Testplan:** se INSKICK.md — spelbar med bara fingrar, 0 px scroll i fyra storlekar, alla tryckytor ≥ 44 px, röstfil för varje replik (0 träffar på speechSynthesis), kottens hörn tomt i tre storlekar × tre lägen.
