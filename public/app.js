/* Melodiformen – lyssna på låtens form.
   Musik åk 4–6: fraser och musikalisk form (MU.4-6.2.4). */
(function () {
  "use strict";

  var D = window.MEL;
  var S = {
    lage: "start",        // start | spela | vila | nivaklar | slut
    niva: 1,
    i: 0,
    stjarnor: 0,
    nivaStjarnor: 0,
    ljud: true,
    uppgift: null,
    fel: 0,
    spelar: false,
    kort: []              // korten i visad ordning
  };

  var els = {};
  ["startskarm", "spela", "hudniva", "hudupg", "hudstjarnor", "fragrad", "frasrad",
   "lyssnaknapp", "svar", "kortrad", "nivaklar", "niva-titel", "niva-stjarnor",
   "niva-vidare", "niva-kott", "slutskarm", "slut-stjarnor", "spela-igen", "slut-kott",
   "ljudknapp"].forEach(function (id) { els[id] = document.getElementById(id); });

  /* ---------- rösten: bara mp3, aldrig talsyntes ---------- */
  function sag(text) {
    if (!S.ljud || !text) return;
    if (!window.__rost(text)) console.warn("saknar mp3:", text);
  }
  function event(namn, varde) {
    if (window.skolappar && window.skolappar.event) {
      try { window.skolappar.event(namn, varde); } catch (e) { /* kodsnutten saknas lokalt */ }
    }
  }

  /* ---------- Kotten ---------- */
  function kottSVG(humor) {
    humor = humor || "glad";
    var mun = humor === "tänker" ? "M40 70 L60 70"
      : humor === "firar" ? "M34 64 C42 80 58 80 66 64"
      : "M38 66 C44 74 56 74 62 66";
    var ogon = humor === "firar"
      ? '<path d="M33 46 Q38 41 43 46" fill="none" stroke="#6b4423" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M57 46 Q62 41 67 46" fill="none" stroke="#6b4423" stroke-width="3" stroke-linecap="round"/>'
      : '<circle cx="38" cy="46" r="7" fill="#fff" stroke="#6b4423" stroke-width="2"/>' +
        '<circle cx="62" cy="46" r="7" fill="#fff" stroke="#6b4423" stroke-width="2"/>' +
        '<circle cx="' + (humor === "tänker" ? 40 : 38) + '" cy="47" r="3" fill="#2b2b2b"/>' +
        '<circle cx="' + (humor === "tänker" ? 64 : 62) + '" cy="47" r="3" fill="#2b2b2b"/>';
    return '<svg viewBox="0 0 100 104" role="img" aria-label="Kotten">' +
      '<path d="M50 8 C20 8 8 30 8 58 C8 86 24 96 50 96 C76 96 92 86 92 58 C92 30 80 8 50 8 Z" fill="#a97142" stroke="#6b4423" stroke-width="3"/>' +
      '<path d="M28 34 L50 12 L72 34 Z" fill="#5b8c4a" stroke="#3e6134" stroke-width="2"/>' +
      ogon +
      '<path d="' + mun + '" fill="none" stroke="#6b4423" stroke-width="3" stroke-linecap="round"/>' +
      '</svg>';
  }

  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function uppgifterFor(n) {
    return D.UPPGIFTER.filter(function (u) { return u.niva === n; });
  }

  /* ---------- ljudet: fraserna spelas som korta motiv ---------- */
  var AC = null, SLUT = [], TIDER = [], BEAT = 0.42;

  function ctx() {
    if (!AC) {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      try { AC = new C(); } catch (e) { return null; }
    }
    if (AC.state === "suspended") { try { AC.resume(); } catch (e) {} }
    return AC;
  }

  function ton(c, midi, start, langd) {
    var o = c.createOscillator(), g = c.createGain();
    o.type = "triangle";
    o.frequency.value = 440 * Math.pow(2, (midi - 69) / 12);
    var slut = start + langd;
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(0.22, start + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, slut);
    o.connect(g); g.connect(c.destination);
    o.start(start); o.stop(slut + 0.02);
    SLUT.push(o);
  }

  function stoppa() {
    TIDER.forEach(clearTimeout); TIDER = [];
    SLUT.forEach(function (o) { try { o.stop(0); } catch (e) {} });
    SLUT = [];
    S.spelar = false;
    els.lyssnaknapp.classList.remove("spelar");
    els.lyssnaknapp.querySelector("span:last-child").textContent = "Lyssna";
    Array.prototype.forEach.call(els.frasrad.children, function (b) {
      b.classList.remove("talar"); b.classList.add("spelad");
    });
  }

  function spelaMelodi() {
    if (S.lage !== "spela" && S.lage !== "vila") return;
    if (!S.uppgift) return;
    stoppa();
    var c = ctx();
    if (!c) return;
    var form = S.uppgift.form.split("");
    var t = c.currentTime + 0.08, i, j;
    S.spelar = true;
    els.lyssnaknapp.classList.add("spelar");
    els.lyssnaknapp.querySelector("span:last-child").textContent = "Spelar";

    var block = els.frasrad.children;
    for (i = 0; i < form.length; i++) {
      (function (idx, start, form) {
        TIDER.push(setTimeout(function () {
          Array.prototype.forEach.call(block, function (b, k) {
            b.classList.toggle("talar", k === idx);
          });
        }, Math.max(0, (start - c.currentTime) * 1000)));
      })(i, t, form);
      var fras = D.FRASER[form[i]];
      var frasLangd = 0;
      for (j = 0; j < fras.length; j++) {
        ton(c, fras[j][0], t + frasLangd, fras[j][1] * BEAT * 0.92);
        frasLangd += fras[j][1] * BEAT;
      }
      t += frasLangd + 0.30;
    }
    var slutTid = t;
    TIDER.push(setTimeout(function () {
      Array.prototype.forEach.call(block, function (b) {
        b.classList.remove("talar"); b.classList.add("spelad");
      });
      S.spelar = false;
      els.lyssnaknapp.classList.remove("spelar");
      els.lyssnaknapp.querySelector("span:last-child").textContent = "Lyssna";
    }, Math.max(200, (slutTid - c.currentTime) * 1000)));
  }

  /* ---------- spela ---------- */
  function startaNiva(n) {
    S.niva = n; S.i = 0; S.nivaStjarnor = 0; S.lage = "spela";
    els.startskarm.hidden = true;
    els.nivaklar.hidden = true;
    els.slutskarm.hidden = true;
    els.spela.hidden = false;
    els.hudniva.textContent = "Nivå " + n;
    visaUppgift();
  }

  function visaUppgift() {
    var lista = uppgifterFor(S.niva);
    var u = lista[S.i];
    S.uppgift = u;
    S.fel = 0;
    S.kort = shuffle(u.kort);
    stoppa();

    els.fragrad.textContent = D.FRAGA;
    els.svar.hidden = true;
    els.svar.className = "svar";
    els.svar.textContent = "";
    document.getElementById("nastarad").hidden = true;
    els.hudupg.textContent = (S.i + 1) + "/" + lista.length;
    els.hudstjarnor.textContent = S.stjarnor + " ★";

    ritaFraser(u.form);
    ritaKort();
    sag(D.FRAGA);
    event("round_start", S.i + 1);
    TIDER.push(setTimeout(function () { if (S.lage === "spela") spelaMelodi(); }, 900));
  }

  function ritaFraser(form) {
    els.frasrad.innerHTML = "";
    form.split("").forEach(function (_, k) {
      var d = document.createElement("div");
      d.className = "fras";
      d.textContent = String(k + 1);
      d.setAttribute("aria-hidden", "true");
      els.frasrad.appendChild(d);
    });
    els.frasrad.setAttribute("aria-label", "Melodin har " + form.length + " fraser");
  }

  function ritaKort() {
    els.kortrad.innerHTML = "";
    S.kort.forEach(function (m, idx) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "kort";
      b.setAttribute("aria-label", "Formen " + m.split("").join(" ") + ". " +
        (m === S.uppgift.form ? "" : ""));
      var h = '<span class="monster">';
      m.split("").forEach(function (t) {
        h += '<span class="bit" style="background:' + D.FARG[t] + '">' + t + '</span>';
      });
      h += '</span><span class="namn">' + m.split("").join(" ") + '</span>';
      b.innerHTML = h;
      b.addEventListener("click", function () { valj(idx); });
      els.kortrad.appendChild(b);
    });
  }

  function valj(idx) {
    if (S.lage !== "spela" || !S.uppgift) return;
    var m = S.kort[idx];
    if (m === undefined) return;
    if (S.spelar) stoppa();

    if (m !== S.uppgift.form) {
      S.fel++;
      var knapp = els.kortrad.children[idx];
      if (knapp) {
        knapp.classList.remove("skaka");
        void knapp.offsetWidth;
        knapp.classList.add("skaka");
      }
      var rad = D.FEL[Math.min(S.fel - 1, D.FEL.length - 1)];
      els.svar.hidden = false;
      els.svar.className = "svar fel";
      els.svar.textContent = rad;
      sag(rad);
      if (S.fel >= 2) pulsaRatt();
      return;
    }

    var forstaForsok = S.fel === 0;
    if (forstaForsok) { S.stjarnor++; S.nivaStjarnor++; }
    els.hudstjarnor.textContent = S.stjarnor + " ★";
    els.svar.hidden = false;
    els.svar.className = "svar ratt";
    els.svar.textContent = S.uppgift.forklaring;
    Array.prototype.forEach.call(els.kortrad.children, function (b, k) {
      b.classList.remove("puls");
      if (k !== idx) b.classList.add("borta");
    });
    sag(S.uppgift.forklaring);
    event("round_done", Math.round((S.i + 1) / uppgifterFor(S.niva).length * 100));
    S.lage = "vila";
    visaNasta();
  }

  /* Nästa: rösten får läsa klart förklaringen tills eleven trycker. Ingen klocka går vidare. */
  function visaNasta() {
    document.getElementById("nastarad").hidden = false;
    document.getElementById("nasta").scrollIntoView({ block: "nearest" });
  }

  function nasta() {
    if (S.lage !== "vila") return;
    if (window.__rostStopp) window.__rostStopp();
    document.getElementById("nastarad").hidden = true;
    S.lage = "spela";
    S.i++;
    if (S.i >= uppgifterFor(S.niva).length) nivaKlar();
    else visaUppgift();
  }

  function pulsaRatt() {
    Array.prototype.forEach.call(els.kortrad.children, function (b, k) {
      if (S.kort[k] === S.uppgift.form) b.classList.add("puls");
    });
  }

  function nivaKlar() {
    S.lage = "nivaklar";
    stoppa();
    els["niva-kott"].innerHTML = kottSVG("firar");
    els["niva-titel"].textContent = S.niva === 3 ? D.ALLA_KLARA : D.NIVA_KLAR;
    els["niva-stjarnor"].textContent = S.nivaStjarnor + " av 5 stjärnor";
    els["niva-vidare"].textContent = S.niva === 3 ? "Se resultatet" : "Nästa nivå";
    els.nivaklar.hidden = false;
    event("level", S.niva);
    sag(S.niva === 3 ? D.ALLA_KLARA : D.NIVA_KLAR);
  }

  function slut() {
    S.lage = "slut";
    stoppa();
    els.nivaklar.hidden = true;
    els.spela.hidden = true;
    els["slut-kott"].innerHTML = kottSVG("firar");
    els["slut-stjarnor"].textContent = "★ " + S.stjarnor + " av 15";
    els.slutskarm.hidden = false;
  }

  /* ---------- knappar ---------- */
  document.querySelector("#startskarm .play").addEventListener("click", function () {
    ctx();
    S.stjarnor = 0;
    els.startskarm.hidden = true;
    startaNiva(1);
    sag(D.NIVAER[0].intro);
  });
  document.getElementById("nasta").addEventListener("click", nasta);
  els.lyssnaknapp.addEventListener("click", function () {
    event("hint");
    spelaMelodi();
  });
  els["niva-vidare"].addEventListener("click", function () {
    if (S.niva >= 3) { slut(); return; }
    startaNiva(S.niva + 1);
    sag(D.NIVAER[S.niva - 1].intro);
  });
  els["spela-igen"].addEventListener("click", function () {
    S.stjarnor = 0;
    els.slutskarm.hidden = true;
    startaNiva(1);
  });
  els.ljudknapp.addEventListener("click", function () {
    S.ljud = !S.ljud;
    els.ljudknapp.textContent = S.ljud ? "🔊" : "🔇";
    els.ljudknapp.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud) {
      if (window.__rostStopp) window.__rostStopp();
      stoppa();
      event("sound_off");
    }
  });

  document.getElementById("start-kott").innerHTML = kottSVG("glad");

  window.__game = {
    S: S, D: D,
    startaNiva: startaNiva,
    visaUppgift: visaUppgift,
    valj: valj,
    spelaMelodi: spelaMelodi,
    stoppa: stoppa,
    uppgifterFor: uppgifterFor
  };
})();
