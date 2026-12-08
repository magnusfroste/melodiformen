#!/usr/bin/env node
/* verify.cjs – kontrollerar Melodiformens data, röst och innehåll. Kör: node verify.cjs */
const fs = require("fs");
const path = require("path");
let fel = 0, n = 0;
function ok(namn, villkor, extra) {
  n++;
  if (!villkor) { fel++; console.log("FEL:", namn, extra === undefined ? "" : extra); }
}

global.window = {};
require("./public/data.js");
const D = window.MEL;
const S = D.UPPGIFTER;
const bokstav = f => f.split("");

ok("15 uppgifter", S.length === 15, S.length);
for (const niv of [1, 2, 3]) {
  ok("nivå " + niv + " har 5 uppgifter", S.filter(u => u.niva === niv).length === 5);
}
ok("unika former per nivå", new Set(S.map(u => u.niva + ":" + u.form)).size === 15);

/* varje uppgift: exakt ett rätt kort, tre olika, lagom nära fel */
S.forEach(u => {
  const id = "n" + u.niva + " " + u.form;
  ok("tre kort: " + id, Array.isArray(u.kort) && u.kort.length === 3);
  ok("korten är unika: " + id, new Set(u.kort).size === 3);
  ok("exakt ett rätt kort: " + id, u.kort.filter(k => k === u.form).length === 1);
  ok("kortlängd = formens: " + id, u.kort.every(k => k.length === u.form.length));
  ok("bara A B C: " + id, u.kort.every(k => /^[ABC]+$/.test(k)) && /^[ABC]+$/.test(u.form));
  ok("formens bokstäver finns som fraser: " + id,
    bokstav(u.form).every(t => D.FRASER[t] && D.FARG[t]));
  u.kort.filter(k => k !== u.form).forEach(k => {
    const olik = bokstav(k).filter((t, i) => t !== u.form[i]).length;
    ok("villkortet är nära men fel (" + k + "): " + id, olik >= 1 && olik <= 2, olik);
  });
  ok("förklaringen börjar med formen: " + id,
    u.forklaring.startsWith(bokstav(u.form).join(" ")), u.forklaring);
  ok("förklaringen säger något utöver formen: " + id,
    u.forklaring.length > u.form.length * 2 + 10);
});

/* nivåerna växer: 3, 4, 5 fraser */
const langd = niv => S.filter(u => u.niva === niv).map(u => u.form.length);
ok("nivå 1 är tre fraser", langd(1).every(x => x === 3), langd(1));
ok("nivå 2 är fyra fraser", langd(2).every(x => x === 4), langd(2));
ok("nivå 3 är fem fraser", langd(3).every(x => x === 5), langd(3));
ok("nivå 3 använder tre olika fraser någon gång",
  S.filter(u => u.niva === 3).some(u => new Set(bokstav(u.form)).size === 3));

/* fraserna: fyra toner, hörbart olika motiv */
Object.keys(D.FRASER).forEach(t => {
  const f = D.FRASER[t];
  ok("fyra toner i fras " + t, f.length === 4);
  ok("tonhöjder i spelbart läge: " + t, f.every(x => x[0] >= 60 && x[0] <= 84));
  ok("positiva notvärden: " + t, f.every(x => x[1] > 0 && x[1] <= 3));
});
const motiv = Object.keys(D.FRASER).map(t => JSON.stringify(D.FRASER[t]));
ok("fraserna är olika varandra", new Set(motiv).size === motiv.length);

/* rösten: varje replik appen säger har en mp3 */
global.window = {};
require("./public/ljud/lines.js");
const ROST = window.__ROST;
const repliker = [];
D.NIVAER.forEach(x => repliker.push(x.intro));
repliker.push(D.FRAGA);
S.forEach(u => repliker.push(u.forklaring));
D.FEL.forEach(x => repliker.push(x));
repliker.push(D.NIVA_KLAR, D.ALLA_KLARA);
const unika = [...new Set(repliker)];
ok("rösten har alla " + unika.length + " repliker", unika.every(t => ROST[t]), unika.filter(t => !ROST[t]));
ok("inga döda röstnycklar", Object.keys(ROST).length === unika.length, Object.keys(ROST).length);
Object.keys(ROST).forEach(t => {
  const f = path.join(__dirname, "public", "ljud", ROST[t] + ".mp3");
  ok("mp3 finns: " + t.slice(0, 24), fs.existsSync(f) && fs.statSync(f).size > 400);
});

/* koden */
const app = fs.readFileSync(path.join(__dirname, "public", "app.js"), "utf8");
const html = fs.readFileSync(path.join(__dirname, "public", "index.html"), "utf8");
const css = fs.readFileSync(path.join(__dirname, "public", "styles.css"), "utf8");
ok("ingen talsyntes i app.js", !/speechSynthesis|SpeechSynthesisUtterance/.test(app));
ok("ingen talsyntes i index.html", !/speechSynthesis/.test(html));
ok("appen talar bara via __rost", /window\.__rost\(text\)/.test(app));
ok("korten byggs ur uppgiftens data", /S\.kort\.forEach/.test(app) && /D\.FARG\[t\]/.test(app));
ok("rätt svar jämförs med uppgiftens form", /m !== S\.uppgift\.form/.test(app));
ok("melodin spelas ur FRASER", /D\.FRASER\[form\[i\]\]/.test(app));
ok("kodsnutten finns", /www\.skolappar\.org\/kotten\.js/.test(html));
ok("manifest finns", /site\.webmanifest/.test(html));
ok("lang=sv", /<html lang="sv">/.test(html));
ok("kotten-meta finns", /skolappar:kotten/.test(html));
ok("scriptordning: data, lines, rosten, app", (() => {
  const a = html.indexOf("data.js"), b = html.indexOf("ljud/lines.js"),
    c = html.indexOf("ljud/rosten.js"), d = html.indexOf("app.js");
  return a > -1 && a < b && b < c && c < d;
})());
ok("inga länkar ut", !/<a\s+href="https?:\/\/(?!www\.skolappar\.org\/)/.test(html));
ok("[hidden] vinner över klassregler", /\[hidden\]\{display:none !important;\}/.test(css));
ok("prefers-reduced-motion", /prefers-reduced-motion/.test(css));
ok("Lgr22-citatet ordagrant", html.includes("Musikaliska byggstenar: puls, rytm, tempo, taktarter, klang, tonhöjd, dynamik, fraser, perioder, musikalisk form och ackord."));
ok("frågan syns som text, inte bara som tal", /id="fragrad"/.test(html) && /Vilken form har melodin\?/.test(html));
["icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "favicon-48.png", "favicon.svg", "kort.png"].forEach(f => {
  ok("fil finns: " + f, fs.existsSync(path.join(__dirname, "public", f)));
});

console.log(n + " kontroller, " + fel + " fel");
process.exit(fel ? 1 : 0);
