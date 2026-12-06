/* Melodiformen – lyssna på låtens form.
   Musik åk 4–6: musikaliska byggstenar, fraser och musikalisk form (MU.4-6.2.4, MU.4-6.2.5).

   FRASER: varje fras är fyra toner [midi, slag]. A, B och C skiljer sig åt i
   riktning och rytm så att ett barn hör vilka fraser som är samma. */
window.MEL = {
  FRASER: {
    A: [[72, 1], [76, 1], [79, 1], [76, 2]],      // upp och tillbaka
    B: [[79, 0.5], [77, 0.5], [76, 1], [74, 2]],  // trappan ner
    C: [[76, 1], [76, 0.5], [81, 0.5], [79, 2]]   // samma ton, sedan hopp upp
  },
  FARG: { A: "#2f7d6d", B: "#e8b53a", C: "#c96a4a" },
  NIVAER: [
    { n: 1, intro: "Nivå ett. Lyssna på melodin och hitta formen." },
    { n: 2, intro: "Nivå två. Nu är melodin fyra fraser lång." },
    { n: 3, intro: "Nivå tre. Fem fraser och tre olika." }
  ],
  FRAGA: "Vilken form har melodin?",
  FEL: [
    "Lyssna en gång till och jämför fraserna.",
    "Nästan. Titta på korten och lyssna igen."
  ],
  NIVA_KLAR: "Nivån är klar!",
  ALLA_KLARA: "Alla nivåer är klara!",
  UPPGIFTER: [
    { niva: 1, form: "AAB", kort: ["AAB", "ABB", "ABA"],
      forklaring: "A A B. Första och andra frasen är lika. Den tredje är ny." },
    { niva: 1, form: "ABB", kort: ["ABB", "AAB", "BAB"],
      forklaring: "A B B. Först en fras, sedan två lika." },
    { niva: 1, form: "ABA", kort: ["ABA", "AAB", "ABB"],
      forklaring: "A B A. Den första frasen kommer tillbaka sist." },
    { niva: 1, form: "BBA", kort: ["BBA", "BAB", "ABB"],
      forklaring: "B B A. Två lika först, sedan en annan." },
    { niva: 1, form: "BAB", kort: ["BAB", "BBA", "AAB"],
      forklaring: "B A B. Den nya frasen står i mitten." },

    { niva: 2, form: "ABAB", kort: ["ABAB", "ABBA", "AABB"],
      forklaring: "A B A B. Två fraser som turas om." },
    { niva: 2, form: "ABBA", kort: ["ABBA", "ABAB", "ABAA"],
      forklaring: "A B B A. Samma fras först och sist, som i en spegel." },
    { niva: 2, form: "AABB", kort: ["AABB", "ABAB", "ABBA"],
      forklaring: "A A B B. Två lika, sedan två andra lika." },
    { niva: 2, form: "ABAA", kort: ["ABAA", "ABAB", "AABA"],
      forklaring: "A B A A. Den första frasen kommer tillbaka två gånger." },
    { niva: 2, form: "ABBB", kort: ["ABBB", "ABBA", "AABB"],
      forklaring: "A B B B. En fras först, sedan samma fras tre gånger." },

    { niva: 3, form: "AABAB", kort: ["AABAB", "AABBA", "ABBAB"],
      forklaring: "A A B A B. Paret först, sedan turas A och B om." },
    { niva: 3, form: "ABABA", kort: ["ABABA", "ABBAA", "ABBBA"],
      forklaring: "A B A B A. A och B turas om hela tiden." },
    { niva: 3, form: "AABBA", kort: ["AABBA", "AABAB", "ABBAA"],
      forklaring: "A A B B A. Paret först, paret i mitten, och A sist." },
    { niva: 3, form: "ABBAB", kort: ["ABBAB", "ABABB", "AABAB"],
      forklaring: "A B B A B. B kommer igen i mitten och sist." },
    { niva: 3, form: "ABCAB", kort: ["ABCAB", "ABCBA", "ABACB"],
      forklaring: "A B C A B. Tre olika fraser först, sedan börjar melodin om." }
  ]
};
