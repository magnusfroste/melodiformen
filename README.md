# Melodiformen – lyssna på låtens form

Lyssna på en kort melodi och hitta dess form. Är det A A B, A B B A eller något annat? Musik åk 4–6.

![Melodiformen – lyssna på låtens form](public/kort.png)

**Spela:** https://melodiformen.skolappar.org · **På Skolappar:** [skolappar.org/app/melodiformen](https://www.skolappar.org/app/melodiformen) · öppen källkod (MIT)

## Om appen

Melodiformen spelar en kort melodi som är tre, fyra eller fem fraser lång. Barnet lyssnar, jämför fraserna och trycker på det kort vars färger och bokstäver beskriver melodin: A A B betyder att första och andra frasen är lika och att den tredje är ny. Melodin kan spelas om hur många gånger som helst, och fraserna lyser ett i taget medan den spelas. Rätt svar ger en stjärna och en förklaring som sätts ord på formen; ett fel kostar ingen stjärna, och efter två fel pulserar rätt kort.

15 uppgifter i tre nivåer: tre fraser (AAB, ABB, ABA), fyra fraser (ABAB, ABBA, AABB) och fem fraser med tre olika motiv (AABAB, ABCAB). Musiken skapas i webbläsaren med tre korta motiv, så appen fungerar utan ljudfiler från nätet, utan konto och utan reklam. Fungerar även med ljudet avstängt – frågan och förklaringen står också som text.

Tränar att höra fraser och musikalisk form: vilka delar som är lika, vilka som är nya och i vilken ordning de kommer. Koppling till Lgr22, musik åk 4–6: musikaliska byggstenar, fraser och musikalisk form.

## Läroplanen

Melodiformen följer Lgr22 och tränar det här centrala innehållet:

- **Musik, åk 4–6 – Musikens verktyg:** Musikaliska byggstenar: puls, rytm, tempo, taktarter, klang, tonhöjd, dynamik, fraser, perioder, musikalisk form och ackord. (MU.4-6.2.4)

## Om Skolappar

Melodiformen är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Melodiformen körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
