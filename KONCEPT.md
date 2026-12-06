# Melodiformen – lyssna på låtens form

## Koncept (en sak per app)
Ett barn hör en kort melodi som spelas tre, fyra eller fem fraser lång och trycker på
det kort vars färger och bokstäver beskriver melodins form. A A B betyder att första
och andra frasen är lika och att den tredje är ny. Ingen text att läsa utöver
frågan; mekaniken är lyssna → jämföra → trycka.

- **Målgrupp:** åk 4–6 (10–12 år). Korten är läsbara men bokstäverna är också färger,
  så ett yngre syskon kan spela på färg.
- **Kärnmekanik (touch först):** stor Lyssna-knapp som spelar om melodin hur många
  gånger som helst; tre kort, ett tryck. Fraserna lyser ett i taget medan melodin spelas.
- **5-minuterssession:** 15 uppgifter i tre nivåer (3, 4 och 5 fraser), 15 stjärnor.
- **Belöning barnet kan berätta om:** "Jag hörde att första och sista frasen var
  samma — formen var A B B A."
- **Vad barnet lär:** att höra fraser, känna igen en fras som kommer tillbaka och
  skilja den från en ny — musikalisk form, inte notläsning och inte rytmräkning.
- **Lgr22:** MU.4-6.2.4 Musikaliska byggstenar: puls, rytm, tempo, taktarter, klang,
  tonhöjd, dynamik, fraser, perioder, musikalisk form och ackord.
- **Varför iPad:** allt skapas i WebAudio (tre motiv, fyra toner var), inga ljudfiler
  från nätet, inget att ladda, inget som kan hamna fel i en klassrumshögtalare.

## Varför just den här appen
Katalogen har notläsning (notkollen), rytm och taktart (rytmverkstan), instrument och
klang (instrumenten, ljudlabbet) — men ingen app där barnet lyssnar efter form.
Form är det musiklärare faktiskt förhör i åk 4–6: vilka delar är lika, vilka är nya
och i vilken ordning kommer de.

## Testplan (mätbara krav)
1. `node verify.cjs` = 0 fel: 15 uppgifter, 5 per nivå, exakt ett rätt kort per
   uppgift, tre unika kort, villkorten skiljer sig på 1–2 positioner, förklaringen
   börjar med formen, alla repliker har mp3, ingen talsyntes i koden.
2. Ryms utan scroll: `scrollHeight - innerHeight = 0` och `scrollWidth - innerWidth = 0`
   vid 1024×768, 768×1024, 390×844 och 1440×900.
3. Spelbart med bara fingrar: hela nivå 1–3 spelas med `Input.dispatchTouchEvent`.
4. Röst: mp3-filer faktiskt begärda (`performance.getEntriesByType('resource')`),
   ingen `speechSynthesis` i koden, frågan och förklaringen syns också som text.
5. Kottens hörn: inget inom 80×80 px uppe till vänster.
6. Kortbild: 1200×900, ett riktigt spelmoment, ingen pålagd text.

## Byggt och verifierat 2026-12-06
- 217 kontroller, 0 fel.
- Nivå 1–3 spelade med touch: 4/5 + 5/5 + 5/5 stjärnor, fel tryck ger text och tal
  utan att stjärnan försvinner, efter två fel pulserar rätt kort.
- Röst: 23 repliker, alla med mp3 (omni, OmniVoice CC BY-NC).
