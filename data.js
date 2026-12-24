/* ===== Vul hier de gegevens in =====
   Alles met  // ECHT  komt uit jullie WhatsApp of cijfers die al bekend zijn.
   Alles met  // VOORBEELD  moet nog vervangen worden. */
window.DATA = {
  voorbeeld: false,                 // zet op false zodra de VOORBEELD-waarden vervangen zijn
  naam: "Jumbo Roemer × Doelkleur",
  klant: "Jumbo Roemer",
  sinds: "15 oktober",             // ECHT: eerste shoot (Doelkleur)
  sindsKort: "15 okt",

  videos: 9,                       // ECHT: 6 Jumbo Roemer + 3 Doelkleur
  perPlatform: { tiktok: 499457, instagram: 163140 },   // ECHT (23 dec)
  totaalViews: 662597,            // ECHT (23 dec): TikTok + Instagram, Jumbo Roemer (400.021) + Doelkleur (262.576)
  volgers: { tiktok: 14500, instagram: 5468 },   // ECHT (23 dec), Jumbo Roemer

  maanden: [0, 0, 0, 0, 0, 0, 0, 0, 0, 159600, 103000, 400021],   // ECHT: weergaven van onze video's per maand van plaatsing

  piek: { views: 154000, uren: 24, titel: "De influencer-video" },   // ECHT (14 dec)
  top: [ // [titel, weergaven, video, cover, tiktok, instagram, account]   TikTok + Instagram samen (23 dec)
    ["Influencer-producten bij Jumbo", 176700, "rInfl.mp4", "cov1.jpg", 93400, 83300, "Jumbo Roemer"],
    ["Hoeveel staat er op je rekening?", 159600, "", "dkcov1.jpg", 148200, 11400, "Doelkleur", "dk1.mp4"],
    ["Dubai Monster tierlist", 148800, "", "cov2.jpg", 122900, 25900, "Jumbo Roemer"],
    ["Wat waren jouw laatste 5 uitgaven?", 70614, "", "dkcov2.jpg", 62300, 8314, "Doelkleur", "dk2.mp4"],
    ["Wat kocht zij bij Zara?", 32362, "", "dkcov3.jpg", 29700, 2662, "Doelkleur"]
  ],

  doelkleur: { views: 262576, tiktok: 240200, instagram: 22376, videos: 3, kijktijd: 19 },             // ECHT (23 dec)

  award: ["De Q4 Sprinter van 2026", "Laat in het jaar begonnen, en de sterkste eindsprint neergezet."],
  // alternatieven: ["Rising Star van 2026", "Van nieuw account naar 154.000 weergaven in 24 uur."]
  //                ["De scherpste kijker van 2026", "Voor wie zelfs ziet dat de oven op 160 graden staat 😉"],

  awardTiers: [ ["1M","Brons","#C98A4B"], ["5M","Zilver","#C8CCD2"], ["10M","Goud","#E2B33C"] ],
  awards: [1000000, 5000000, 10000000],   // mijlpalen voor de Mister Socials Awards

  club: { tekst: "Sluit je aan bij de mensen die dit jaar al hun fysieke award in handen kregen. Tik op een gezicht.",
    leden: [   // [foto, naam, regel eronder]
      ["club1.jpg","Alex Chiniborch","@alexchiniborch"],
      ["club2.jpg","Erik Klopper","1M · feb 2026"],
      ["club4.jpg","Roland Kahn","@rolandkahn · aug 2026"],
      ["club9.jpg","Crypto Gerla","@cryptogerla · aug 2026"],
      ["club5.jpg","Panna Twins","@pannatwins · razendsnel"],
      ["club8.jpg","Sophia Meijer","@sophiameijr"]
    ] },

  cadeau: { titel: "1 gratis video in 2027",
    tekst: "Wij bedenken het concept, filmen en monteren. Jullie hoeven alleen maar te zeggen wanneer.",
    geldig: "Geldig t/m maart 2027",
    extra: "Ken je iemand die hier ook blij van wordt? Stuur je Wrapped door.",
    deel: "Kijk wat Mister Socials dit jaar voor ons deed 👀" },

  fotos: [],      // shootfoto's van 30 november, bv. "shoot1.jpg"  (max 5)
  muziek: { c: "muziek_gta6.mp3", a: "muziek_gta.mp3", b: "muziek_kat.mp3" },   // c = start + weergaven, a = vanaf terugspoelen, b = nostalgie (vanaf Zo zag jullie 2026 eruit)
  start: "2026-10-30",   // eerste video live (Doelkleur)
  peil: "2026-12-23",    // datum van de cijfers
  mijlpalen: [ ["2026-10-30","Eerste video live","30 okt · Doelkleur"], ["2026-11-30","Eerste shoot","30 nov · Jumbo Roemer","📷"], ["2026-12-08","Eerste Jumbo-video","8 dec · Dubai Pistache"], ["2026-12-12","De knaller","1 reel · 154.000 weergaven in 24 uur","🚀"] ],
  videoLijst: [ ["2026-10-30",159600],["2026-11-01",70614],["2026-11-03",32362],["2026-12-08",25929],["2026-12-10",20700],["2026-12-12",176700],["2026-12-16",148800],["2026-12-19",11200],["2026-12-22",16692] ],
  chest: "chest.mp3",   // zacht onder de award-slide
  covers: ["cov1.jpg","cov4.jpg","cov2.jpg","cov6.jpg","cov3.jpg","cov5.jpg","cov7.jpg"],
  wallVideos: ["rPist.mp4","rToko.mp4"]
};
