// Réglages et contenus généraux du site.
window.CONFIG = {
  // Adresse affichée sur la page Contact et en pied de page.
  em: "ac.laertnomu@rehcuob.mairym",
  // Images : "cdn" = chargées depuis Squarespace (tant que le compte existe)
  //          "local" = dossier images/ (après avoir lancé recuperer-images.sh)
  images: "none",
  // Vidéos : false = l’affiche ouvre la vidéo sur Vimeo ou YouTube (aperçu privé)
  //          true  = la vidéo joue dans la page au clic (site en ligne)
  embed: false,
  cdn: "https://images.squarespace-cdn.com/content/v1/5fd8d0953da4173829b50f8b/",
  links: [
    { label: "Bandcamp", url: "https://myriamboucher.bandcamp.com" },
    { label: "Laboratoire formes·ondes", url: "https://lfo-lab.ca" },
  ]
};

window.QUOTE = {
  text: "Her work, evocative in its dynamism, brings its audience close to something akin to feeling multiple emotions all at once. Forms within her pieces will shift from solid to liquid, fragment to wave, their digital origins easily forgotten.",
  source: "Taliesin Herb, The Link",
  url: "https://thelinknewspaper.ca/blogs/entry/matter-and-emotion-myriam-bouchers-waves-of-sound-and-light"
};

window.BIO = {
  portrait: "img/portrait.webp", portraitBy: "Sarah Seene",
  short: {
    fr: "Compositrice musicale et visuelle. Performance audiovisuelle, musique électronique et contemporaine, VJing, création in situ. Professeure en musiques numériques à l’Université de Montréal.",
    en: "Musical and visual composer. Audiovisual performance, electronic and contemporary music, VJing, site-specific creation. Professor of Digital Music at the Université de Montréal."
  },
  fr: [
      "Compositrice, musicienne et artiste visuelle, Myriam Boucher crée des vidéomusiques, des performances audiovisuelles et des œuvres in situ qui interrogent nos relations au monde, humain et plus qu’humain, à travers le ressenti et la mémoire.",
      "Claviériste autodidacte, elle est passée du piano classique au post-rock avant d’embrasser l’électroacoustique. Elle travaille la matière, la texture et le fluide, dans des formes en mouvement et en perpétuelle transformation. En performance, elle joue le son et l’image en direct, comme les deux voix d’un même instrument.",
      {
          "q": "Her work, evocative in its dynamism, brings its audience close to something akin to feeling multiple emotions all at once.",
          "by": "Taliesin Herb",
          "out": "The Link",
          "y": "2016",
          "l": "en"
      },
      "Nourrie par les théories non représentationnelles et la pensée posthumaniste, elle envisage l’œuvre comme un évènement qui prend forme dans l’expérience. Elle compose avec ce qui l’entoure, des corps rassemblés à l’acoustique d’une salle, de la lumière d’un lieu au débit d’une rivière, avec une attention à leurs matières et à leurs rythmes. Sa musique multisensorielle ouvre un espace d’intimité qui transforme notre façon de percevoir et d’être ensemble.",
      {
          "q": "La talentueuse artiste propose toujours des performances qui se refusent à la catégorisation.",
          "by": "",
          "out": "Le canal auditif",
          "y": "2021",
          "l": "fr"
      },
      "Présentées dans plus d’une centaine d’évènements, de MUTEK (Montréal, Mexico, Barcelone, Tokyo, Dubaï) à Kontakte (Berlin), au Musée d’art moderne et contemporain de Strasbourg et à Sonica (Glasgow), ses œuvres ont été primées dans cinq pays. Elle a reçu de nombreuses commandes, notamment de l’Orchestre symphonique de Montréal, de l’ECM+, d’Ars Nova, du Nouvel Ensemble Moderne et de collectif9. Comme VJ, elle a accompagné des artistes comme Shackleton, POLE, Ayesha et DJ Lag.",
      "Professeure agrégée à la Faculté de musique de l’Université de Montréal, elle y enseigne la composition audiovisuelle et dirige le Laboratoire formes·ondes. Sa recherche-création porte sur la perception audiovisuelle, l’immersion et l’écologie sonore, au cœur du projet Son, écologie et environnement soutenu par le FRQSC. Avec Jean Piché, elle a proposé une typologie des relations son/image en vidéomusique, et ses écrits paraissent dans Organised Sound ainsi que chez Routledge et Palgrave Macmillan."
    ],
  en: [
      "A composer, musician and visual artist, Myriam Boucher creates videomusic, audiovisual performances and site-specific works that question our relationships with the world, human and more-than-human, through feeling and memory.",
      "A self-taught keyboardist, she moved from classical piano to post-rock before embracing electroacoustic music. She works with matter, texture and fluidity, in forms that are always moving and constantly transforming. In performance, she plays sound and image live, like the two voices of a single instrument.",
      {
          "q": "Her work, evocative in its dynamism, brings its audience close to something akin to feeling multiple emotions all at once.",
          "by": "Taliesin Herb",
          "out": "The Link",
          "y": "2016",
          "l": "en"
      },
      "Drawing on non-representational theories and posthumanist thought, she approaches the work as an event that takes shape in experience. She composes with what surrounds her, from gathered bodies to the acoustics of a room, from the light of a place to the flow of a river, attentive to their materials and rhythms. Her multisensory music opens a space of intimacy that transforms how we perceive and how we are together.",
      {
          "q": "La talentueuse artiste propose toujours des performances qui se refusent à la catégorisation.",
          "by": "",
          "out": "Le canal auditif",
          "y": "2021",
          "l": "fr"
      },
      "Presented at more than a hundred events, from MUTEK (Montréal, Mexico City, Barcelona, Tokyo, Dubai) to Kontakte (Berlin), the Musée d’art moderne et contemporain de Strasbourg and Sonica (Glasgow), her works have won awards in five countries. She has received many commissions, notably from the Orchestre symphonique de Montréal, ECM+, Ars Nova, the Nouvel Ensemble Moderne and collectif9. As a VJ, she has accompanied artists such as Shackleton, POLE, Ayesha and DJ Lag.",
      "Associate Professor at the Université de Montréal Faculty of Music, she teaches audiovisual composition and directs the Laboratoire formes·ondes. Her research-creation focuses on audiovisual perception, immersion and sound ecology, at the heart of the project Son, écologie et environnement, supported by the FRQSC. With Jean Piché, she proposed a typology of sound/image relationships in videomusic, and her writing appears in Organised Sound and with Routledge and Palgrave Macmillan."
    ],
  awards: [
    { fr: "1er prix, JTTP Competition, CMMAS (2017) · Nuées", en: "First Prize, JTTP Competition, CMMAS (2017) · Nuées" },
    { fr: "Meilleur court métrage expérimental, LUFF Lausanne (2017) · Nuées", en: "Best Experimental Short, LUFF Lausanne (2017) · Nuées" },
    { fr: "Mention spéciale du jury, Vidéoformes (2017) · Nuées", en: "Special Jury Mention, Vidéoformes (2017) · Nuées" },
    { fr: "3e prix, Sounds of Silences, RomaEuropa (2017) · Paleface", en: "Third Prize, Sounds of Silences, RomaEuropa (2017) · Paleface" },
    { fr: "3e prix, concours JIM (2015) · Cités", en: "Third Prize, JIM competition (2015) · Cités" },
    { fr: "4e prix, JTTP Competition, Kontakte (2015) · Cités", en: "Fourth Prize, JTTP Competition, Kontakte (2015) · Cités" }
  ]
};

window.VJ = {
  intro: {
    fr: "Visuels en direct pour la musique électronique, dans les clubs, les dômes et les festivals. Une centaine de soirées depuis 2015, de la Satosphère de la SAT à MUTEK Tokyo.",
    en: "Live visuals for electronic music in clubs, domes and festivals. Around a hundred nights since 2015, from the SAT’s Satosphère to MUTEK Tokyo."
  },
  with: "Shackleton · Mind Against · POLE · Ayesha · Bana Haffar · Automatisme · Equiknoxx · DJ Lag · Kyle Hall · Yu Su · Sakura Tsuruta · Gene Tellem · Desert Bloom · Salamanda · Sapphire Slows · Medasin",
  photos: [{"src": "img/vj-1.webp", "cap": "MUTEK Japan 2024", "by": ""},
    {"src": "img/vj-2.webp", "cap": "Salamanda · MUTEK Montréal 2023", "by": "Frédérique Ménard-Aubin"},
    {"src": "img/vj-3.webp", "cap": "Desert Bloom · MUTEK 2020", "by": "Catherine Turp"},
    {"src": "img/vj-4.webp", "cap": "MUTEK Mexico 2024", "by": ""},
    {"src": "img/vj-5.webp", "cap": "Gene Tellem · HELLERAU / MUTEK 2021", "by": "Bruno Destombes"},
    {"src": "img/vj-6.webp", "cap": "Sakura Tsuruta · MUTEK Tokyo 2022", "by": ""},
    {"src": "img/vj-7.webp", "cap": "Sapphire Slows · MUTEK Montréal 2023", "by": "Frédérique Ménard-Aubin"},
    {"src": "img/vj-8.webp", "cap": "Equiknoxx · MUTEK 2018", "by": "Bruno Destombes"},
    {"src": "img/vj-9.webp", "cap": "Igloofest 2016", "by": "April Yablonovitch"},
    {"src": "img/vj-10.webp", "cap": "Medasin · Igloofest 2018", "by": "Djalma Vuong-De Ramos"},
    {"src": "img/vj-11.webp", "cap": "Igloofest", "by": "Charles Prot"},
    {"src": "img/vj-12.webp", "cap": "Le Vent du Nord · 2020", "by": ""},
    {"src": "img/vj-13.webp", "cap": "20 ans de la SAT", "by": ""},
    {"src": "img/vj-14.webp", "cap": "DJ Lag · MUTEK 2018", "by": "Bruno Destombes"},
    {"src": "img/vj-15.webp", "cap": "Igloofest 2017", "by": "Asgutosh Gupta"},
    {"src": "img/vj-16.webp", "cap": "MUTEK 2020", "by": "Bruno Destombes"},
    {"src": "img/vj-17.webp", "cap": "Salamanda · MUTEK Montréal 2023", "by": "Frédérique Ménard-Aubin"},
    {"src": "img/vj-18.webp", "cap": "MUTEK Mexico 2024", "by": ""},
    {"src": "img/vj-19.webp", "cap": "Igloofest", "by": "Ulysse Lemerise"},
    {"src": "img/vj-20.webp", "cap": "Gene Tellem · HELLERAU / MUTEK 2021", "by": "Bruno Destombes"},
    {"src": "img/vj-21.webp", "cap": "VJ", "by": "Julien Champagne"},
    {"src": "img/vj-29.webp", "cap": "VJ", "by": "Julien Compagne"},
    {"src": "img/vj-22.webp", "cap": "20 ans de la SAT", "by": ""},
    {"src": "img/vj-23.webp", "cap": "Igloofest", "by": "Charles Prot"},
    {"src": "img/vj-24.webp", "cap": "Le Vent du Nord · 2020", "by": ""},
    {"src": "img/vj-25.webp", "cap": "VJ", "by": ""},
    {"src": "img/vj-26.webp", "cap": "Equiknoxx · MUTEK 2018", "by": "Bruno Destombes"},
    {"src": "img/vj-27.webp", "cap": "Salamanda · MUTEK Montréal 2023", "by": "Frédérique Ménard-Aubin"},
    {"src": "img/vj-28.webp", "cap": "Igloofest 2016", "by": ""}]
};

window.ALBUMS = [
  { title: "The Tuning of the Fields", year: "", cover: "img/album-tuning.webp", url: "https://myriamboucher.bandcamp.com/album/the-tuning-of-the-fields", label: "Bandcamp" },
  { title: "Marées", year: "", cover: "img/album-marees.webp", url: "https://myriamboucher.bandcamp.com/album/mar-es", label: "Bandcamp" },
  { title: "Montréal rivières", year: "2025", cover: "img/album-montreal-rivieres.webp", url: "https://lfo-lab.bandcamp.com/album/montr-al-rivi-res", label: "LFO" },
  { title: "Distorted Visions", year: "2024", cover: "img/album-distorted-visions.webp", url: "https://redshiftmusicsociety.bandcamp.com/album/distorted-visions", label: { fr: "projet iso · Redshift Records · Désert blanc", en: "projet iso · Redshift Records · Désert blanc" } },
  { title: "Rêve", year: "2012", cover: "img/album-reve.webp", url: "", label: "Miss My · 2012" },
  { title: "Casiotone Compilation Ten", year: "2023", cover: "img/album-casiotone-ten.webp", url: "https://www.discogs.com/release/27849888", label: "Ao To Ao · SA-76" },
  { title: "Golden Classics", year: "2011", cover: "img/album-golden-classics.webp", url: "https://www.discogs.com/release/2781352-Various-Golden-Classics", label: "Chat Blanc Records · Encre blanche" },
  { title: "Transports: A Trip On Quebec Supersonic Railroads", year: "2010", cover: "img/album-transports.webp", url: "https://www.discogs.com/release/3175281-Various-Transports-A-Trip-On-Quebec-Supersonic-Railroads", label: "Chez Kito Kat · My · Jackshit" }
];

// Music for Money : albums sur Bandcamp (crédits vérifiés sur Bandcamp et Discogs)
window.MFM = [
  { title: "Toro", year: "2014", cover: "img/album-mfm-toro.webp", url: "https://musicformoney.bandcamp.com/album/toro" },
  { title: "Flying Birds", year: "2011", cover: "img/album-mfm-flying-birds.webp", url: "https://musicformoney.bandcamp.com/album/flying-birds" },
  { title: "X", year: "2009", cover: "img/album-mfm-x.webp", url: "https://musicformoney.bandcamp.com/album/x" },
  { title: "EP", year: "2007", cover: "img/album-mfm-ep.webp", url: "" }
];

window.RESEARCH = {
  intro: {
    fr: "Mes projets de recherche-création intègrent la composition musicale et audiovisuelle, la performance, l’improvisation, le deep listening, l’immersion, la corporéité, l’écologie du son, la création collaborative et in situ, ainsi que les arts croisés au sein de groupes interdisciplinaires. S’inscrivant dans les théories non représentationnelles (Thrift), ils s’intéressent au corps, aux affects et à l’événement dans la perception des œuvres audiovisuelles et des concerts multidisciplinaires. Ils partent de l’idée que l’art peut transformer notre rapport au monde et ouvrir de nouvelles formes d’expérience sensible.",
    en: "My research-creation projects bring together musical and audiovisual composition, performance, improvisation, deep listening, immersion, embodiment, sound ecology, collaborative and site-specific creation, and interdisciplinary work. Grounded in non-representational theory (Thrift), they focus on the body, affect and the event in the perception of audiovisual works and multidisciplinary concerts. They start from the idea that art can transform our relationship to the world and open new forms of sensory experience."
  },
  projects: [
    { t: "Son, écologie et environnement : explorer la création sonore par la participation", r: { fr: "Chercheuse principale · FRQSC", en: "Principal investigator · FRQSC" }, y: "2025–2028", url: "https://lfo-lab.ca/son-cologie-environnement-recherche", sub: [
      { h: { fr: "Albums", en: "Albums" }, c: { fr: "<a href='https://lfo-lab.bandcamp.com/album/montr-al-rivi-res' target='_blank' rel='noopener'>Montréal rivières</a> · <em>latence</em> (à venir) · <em>Jeu formes•ondes</em> (à venir)", en: "<a href='https://lfo-lab.bandcamp.com/album/montr-al-rivi-res' target='_blank' rel='noopener'>Montréal rivières</a> · <em>latence</em> (forthcoming) · <em>Jeu formes•ondes</em> (forthcoming)" } },
      { h: { fr: "Œuvre in situ", en: "Site-specific work" }, c: { fr: "<em>Échos du vivant</em>, Concerts aux Îles du Bic, été 2026", en: "<em>Échos du vivant</em>, Concerts aux Îles du Bic, summer 2026" } },
      { h: { fr: "Séminaire", en: "Seminar" }, c: { fr: "<a href='https://lfo-lab.ca/son-ecologie-environnement' target='_blank' rel='noopener'>Son, écologie, environnement</a>, Faculté de musique, UdeM", en: "<a href='https://lfo-lab.ca/son-ecologie-environnement' target='_blank' rel='noopener'>Son, écologie, environnement</a>, Faculty of Music, UdeM" } }
    ] },
    { t: "Espaces connectés (série #1, #2 et #3)", r: { fr: "Série de recherche-création sur les performances connectées et l’hybridation des espaces", en: "Research-creation series on connected performance and hybrid spaces" }, y: "2024–", sub: [
      { h: { fr: "#1", en: "#1" }, c: { fr: "<a href='https://forum.mutek.org/fr/performances/2024/atelier-espaces-connectes-explorer-le-futur-des-performances-collaboratives-demo' target='_blank' rel='noopener'>Explorer le futur des performances connectées à travers l’hybridation des espaces</a>, co-chercheuse avec le Metalab de la SAT et Moment Factory, MUTEK Forum 2024", en: "<a href='https://forum.mutek.org/fr/performances/2024/atelier-espaces-connectes-explorer-le-futur-des-performances-collaboratives-demo' target='_blank' rel='noopener'>Exploring the future of connected performance through hybrid spaces</a>, co-researcher with the SAT Metalab and Moment Factory, MUTEK Forum 2024" } },
      { h: { fr: "#2", en: "#2" }, c: { fr: "Résidence et performance, MMR, <a href='https://www.cirmmt.org/en/events/live-cirmmt/24-oct-2025' target='_blank' rel='noopener'>live@CIRMMT</a>, octobre 2025", en: "Residency and performance, MMR, <a href='https://www.cirmmt.org/en/events/live-cirmmt/24-oct-2025' target='_blank' rel='noopener'>live@CIRMMT</a>, October 2025" } },
      { h: { fr: "#3", en: "#3" }, c: { fr: "Espace formes·ondes, Faculté de musique, UdeM", en: "Espace formes·ondes, Faculty of Music, UdeM" } }
    ], pics: ["img/r-ec3-8.webp", "img/r-ec3-1.webp", "img/r-ec3-2.webp", "img/r-ec3-3.webp", "img/r-ec3-4.webp", "img/r-ec3-5.webp", "img/r-ec3-6.webp", "img/r-ec3-7.webp"] },
    { t: "Jeu formes•ondes : soirées de jam mensuelles", r: { fr: "La Cale, Montréal · <a href='https://jeuformesondes.bandcamp.com/album/jf-o-1' target='_blank' rel='noopener'>mix tapes sur Bandcamp</a>", en: "La Cale, Montréal · <a href='https://jeuformesondes.bandcamp.com/album/jf-o-1' target='_blank' rel='noopener'>mix tapes on Bandcamp</a>" }, y: "", url: "https://lfo-lab.ca/activites/2026/9/8/jeu-formes-ondes-jam" },
    { t: "TRAMES : journée de recherche-création sur la création son/image", r: { fr: "Co-chercheuse · Faculté de musique, UdeM, avec Richard Bégin (chercheur principal), Nicolas Bernier, André Habib et Frédéric Dallaire-Tremblay", en: "Co-researcher · Faculty of Music, UdeM, with Richard Bégin (principal investigator), Nicolas Bernier, André Habib and Frédéric Dallaire-Tremblay" }, y: "2026" },
    { t: "Tasiujaq 93 : interpréter la distance et le changement", r: { fr: "Co-chercheuse · Chaire CREAT, avec Olivier Beauchet, Jean-Michaël Lavoie, Simon Chioini et Antonin Gougeon-Moisan", en: "Co-researcher · CREAT Chair, with Olivier Beauchet, Jean-Michaël Lavoie, Simon Chioini and Antonin Gougeon-Moisan" }, y: "2025", url: "https://chairecreat.ca/projet/tasiujaq-93-une-symphonie-arctique/" },
    { t: "Mosaïque : synthèse concaténative par corpus", r: { fr: "Chercheuse associée · FRQSC, chercheur principal Dominic Thibault", en: "Associate researcher · FRQSC, PI Dominic Thibault" }, y: "2022–2026", url: "https://lfo-lab.ca/mosaique" },
    { t: "Interférences : murmures d’une supernova", r: { fr: "Chercheuse associée · PRISME (FRQNT, FRQSC), avec l’astrophysique de l’Université Laval", en: "Associate researcher · PRISME (FRQNT, FRQSC), with Université Laval astrophysics" }, y: "2021–2023", url: "https://lfo-lab.ca/interferences" },
    { t: "Nuages", r: { fr: "Chercheuse associée · ÉTS, CRSH, UQAC, avec Yan Breuleux, Marie-Ève Bilodeau et Ghyslain Gagnon", en: "Associate researcher · ÉTS, SSHRC, UQAC, with Yan Breuleux, Marie-Ève Bilodeau and Ghyslain Gagnon" }, y: "" },
    { t: "Le son du futur / Le futur du son", r: { fr: "Collaboratrice · conférence CIRMMT, subvention Connexion (CRSH)", en: "Collaborator · CIRMMT conference, SSHRC Connection grant" }, y: "2022", url: "https://www.cirmmt.org/fr/events/special/futur-du-son" },
    { t: "Du concert virtuel au film-concert : aperçu d’un changement de paradigme", r: { fr: "Chercheuse principale · OICRM", en: "Principal investigator · OICRM" }, y: "2021–2024", url: "https://lfo-lab.ca/filmconcert" },
    { t: "Préserver la santé auditive des étudiant·es en musique", r: { fr: "Co-chercheuse · Université de Montréal", en: "Co-researcher · Université de Montréal" }, y: "2021–2022" },
    { t: "Polytope XXI", r: { fr: "Co-chercheuse · CIRMMT Agile Seed Funding, avec Sixtrum et Dominic Thibault", en: "Co-researcher · CIRMMT Agile Seed Funding, with Sixtrum and Dominic Thibault" }, y: "2021–2022", url: "https://sixtrum.com/saison-2021-2022/polytope-xxi/" },
    { t: "eMusicorps : immersion numérique dans le corps du musicien", r: { fr: "Collaboratrice · PLAN, Collège Montmorency et Université de Montréal", en: "Collaborator · PLAN, Collège Montmorency and Université de Montréal" }, y: "2020–2021", url: "https://polelavalartnumerique.com/projets/emusicorps/" }
  ],
  teaching: [
    { t: "Son, écologie et environnement", w: { fr: "Depuis 2024", en: "Since 2024" }, url: "https://lfo-lab.ca/son-ecologie-environnement", img: ["img/r-son-ecologie-1.webp", "img/r-son-ecologie-2.webp"] },
    { t: "Séminaire de musique visuelle immersive", w: { fr: "Avec la SAT et David Ledoux · depuis 2024", en: "With the SAT and David Ledoux · since 2024" }, url: "https://lfo-lab.ca/musique-visuelle-immersive", img: ["img/r-seminaire-mvi.webp"] },
    { t: "Collectif pop expérimental", w: { fr: "Avec Nicolas Bernier et Dominic Thibault · hiver 2024", en: "With Nicolas Bernier and Dominic Thibault · winter 2024" }, url: "https://lfo-lab.ca/collectif-pop-experimental", img: ["img/r-collectif-pop.webp"] },
    { t: "Musique visuelle 1 et 2", w: { fr: "Depuis 2021", en: "Since 2021" }, img: ["img/r-musique-visuelle-1.webp", "img/r-musique-visuelle-2.webp"] },
    { t: "Stage en écologie sonore", w: { fr: "Domaine Forget de Charlevoix · 2023–2025", en: "Domaine Forget de Charlevoix · 2023–2025" }, forget: true }
  ],
  forget: {
    fr: "À mi-chemin entre le stage de formation et la résidence de création, ce stage intensif de deux semaines (2023–2025) s’adressait aux artistes intéressé·es par la création sonore, la composition collaborative, la vidéo et les pratiques in situ liées à l’environnement et à l’écologie du son : création multisensorielle, écoute, attention, performances, marches et explorations sonores.",
    en: "Halfway between a training workshop and a creative residency, this intensive two-week program (2023–2025) was aimed at artists interested in sound creation, collaborative composition, video and site-specific practices linked to sound ecology: multisensory creation, listening, attention, performance, soundwalks and sonic explorations."
  },
  affiliations: [
    { fr: "Directrice, Laboratoire formes·ondes (LFO), Faculté de musique, Université de Montréal", en: "Director, Laboratoire formes·ondes (LFO), Faculty of Music, Université de Montréal", url: "https://lfo-lab.ca/" },
    { fr: "Membre régulière, CIRMMT", en: "Regular member, CIRMMT", url: "https://www.cirmmt.org/fr" },
    { fr: "Membre régulière, RCMS", en: "Regular member, RCMS", url: "https://regroupement-rcms.org/" },
    { fr: "Collaboratrice, Hexagram", en: "Collaborator, Hexagram", url: "https://hexagram.ca/fr/" },
    { fr: "Co-chercheuse, Chaire CREAT", en: "Co-researcher, CREAT Chair", url: "https://chairecreat.ca/" },
    { fr: "Comité artistique, Akousma", en: "Artistic committee, Akousma", url: "https://akousma.ca/" },
    { fr: "Conseil d’administration, Totem", en: "Board of directors, Totem", url: "https://totemcontemporain.com/fr" },
    { fr: "Membre invitée, Perte de Signal", en: "Guest member, Perte de Signal", url: "https://perte-de-signal.org/" },
    { fr: "Réseau canadien pour les musiques nouvelles · Réseau Keychange", en: "Canadian New Music Network · Keychange network", url: "https://www.reseaumusiquesnouvelles.ca/" }
  ],
  publications: [
    { y: "2027", c: "« Discourse and Meta-Narration in Videomusic: Towards an Ecology of Audiovisual Composition », in J. Weinel (ed.), <em>The Palgrave Handbook of Sound and Music Visualisation</em>, Palgrave Macmillan.", s: true },
    { y: "2027", c: "« Listening as an Act of Relation in an Ecology of Music », in A. Couture & Z. Cochran (eds.), <em>Posthuman Perspectives on Music and Spirituality</em>, Routledge.", s: true },
    { y: "2027", c: "M. Boucher (dir.), <em>Pratiques musicales pour lieux spécifiques</em>, Revue musicale OICRM.", s: true },
    { y: "2026", c: "« <a href='https://www.cambridge.org/core/journals/organised-sound/article/touching-audiovisuality-through-texture-embodiment-and-immersion/66EBAB6DBDCA89DF68444247ABA74ABD' target='_blank' rel='noopener'>Touching Audiovisuality Through Texture: Embodiment and Immersion</a> », <em>Organised Sound</em>, vol. 31, no 3, p. 489–496. <a href='https://doi.org/10.1017/S1355771826101381' target='_blank' rel='noopener'>doi:10.1017/S1355771826101381</a>" },
    { y: "2025", c: "S. Chioini, M. Boucher, « <a href='https://ijmm.world/ijmm/article/view/21/81' target='_blank' rel='noopener'>Exploration-Collection-Assemblage: Proposal for a Mediation of Place Through Sound Creation</a> », <em>International Journal of Music Mediation</em>, 2(1)." },
    { y: "2024", c: "F. Marandola, M. Boucher, D. Thibault, « Polytope XXI: A Tribute to Iannis Xenakis », in S. Kanach & P. Nelson (eds.), <a href='https://www.openbookpublishers.com/books/10.11647/obp.0390' target='_blank' rel='noopener'><em>Meta-Xenakis</em></a>, Open Book Publishers, p. 729–732." },
    { y: "2023", c: "J. Martineau, M. Boucher, J. Leblanc, « <a href='https://creaa.unistra.fr/websites/gream/Publications/Musique_en_acte_Numero_4_-_Jeremie_Martineau__Myriam_Boucher_et_Jimmie_Leblanc_-_Weekly_Meditations.pdf' target='_blank' rel='noopener'>Weekly Meditations : redéfinir la performance musicale à travers l’immersion</a> », <em>Musique en acte</em>, no 4, p. 31–44." },
    { y: "2023", c: "D. Arsenault, J. Aidyn, M. Boucher, « <a href='https://creaa.unistra.fr/publications/revues/revue-musique-en-acte/revue-musique-en-acte/musique-en-acte-4-2023/' target='_blank' rel='noopener'>Partitions virtuelles ludomusicales (PVL) : recherche-création vers une fusion entre musique et jeu</a> », <em>Musique en acte</em>, no 4, p. 17–29." },
    { y: "2021", c: "Entretien avec Vanessa Massera, in <a href='https://www.on-curating.org/book/taking-the-temperature-crisis-curating-and-musical-diversity.html' target='_blank' rel='noopener'><em>Taking the Temperature: Crisis, Curating, and Musical Diversity</em></a> (2e éd.), OnCurating.org." },
    { y: "2020", c: "« Capturing Movement: A Videomusical Approach Sourced in the Natural Environment », in A. Knight-Hill (ed.), <a href='https://www.routledge.com/Sound-and-Image-Aesthetics-and-Practices/Knight-Hill/p/book/9780367271466' target='_blank' rel='noopener'><em>Sound and Image: Aesthetics and Practices</em></a>, Routledge, p. 226–239." },
    { y: "2020", c: "M. Boucher, J. Piché, « Sound/Image Relations in Videomusic: A Typological Proposition », in A. Knight-Hill (ed.), <a href='https://www.routledge.com/Sound-and-Image-Aesthetics-and-Practices/Knight-Hill/p/book/9780367271466' target='_blank' rel='noopener'><em>Sound and Image: Aesthetics and Practices</em></a>, Routledge, p. 13–29." }
  ],
  talks: [
    { d: "2026-12-04", t: "Des voix composées", w: "Atelier et table ronde, La Cenne, Montréal" },
    { d: "2026-11-06", t: "Composition sonore et visuelle immersive – Une pensée écologique du sensible", w: "FORUM de composition, Faculté de musique, Université de Montréal" },
    { d: "2026-10-21", t: "Séminaire Son, écologie, environnement", w: "Journée d’étude Écologies sonores, Université de Montréal" },
    { d: "2026-08-28", t: "Écologies de l’écoute", w: "Table ronde, MUTEK Forum, Montréal" },
    { d: "2026-06-04", t: "Vers un protocole de prévention auditive adapté aux musiciens", w: "16e colloque de l’AFREPA (avec M. Yeung, P. Patie Pelicaut et al.)" },
    { d: "2025-12-06", t: "Immersive Audiovisual Creation: A Multisensory and Ecological Approach", w: "Punto y Raya, Sofia (BG)" },
    { d: "2025-11-05", t: "Immersive Sound/Image Creation: A Multi-Sensory and Non-Representational Approach", w: "Conservatoire de Florence (IT)" },
    { d: "2025-11-04", t: "Sound, Ecology, Environment: Exploring Sound Creation Through Participation", w: "Conservatoire de Bologne (IT)" },
    { d: "2025-09-25", t: "Écoute.s au pluriel-singulier", w: "Forum de composition, Université de Montréal" },
    { d: "2025-08-26", t: "Tasiujaq 93 : interpréter la distance et le changement", w: "École d’été ACSS, CRIUGM, Montréal (avec A. Gougeon-Moisan)" },
    { d: "2025-05-27", t: "Reducing Technical Requirements for Remote Collaboration of Audiences and Performers", w: "ISEA, Séoul (KR)" },
    { d: "2025-03-19", t: "Immersive Sound/Image Creation", w: "Labos immersifs de la SAT, Montréal" },
    { d: "2023-10-06", t: "Journée d’étude sur la musique concrète (co-organisation)", w: "Avec Akousma, Montréal" },
    { d: "2023-03-30", t: "Performance audiovisuelle : de l’écran à la scène", w: "Vivier Inter-Universitaire, Montréal" },
    { d: "2023-03-08", t: "Presentation of an Environment-Oriented Audiovisual Approach", w: "Visiones Sonoras 19, Morelia (MX)" },
    { d: "2022-11-28", t: "Seeing Sound: Toward a Unified Sensory Expression", w: "University of Winnipeg (CA)" },
    { d: "2022-09-30", t: "Polytope XXI", w: "Symposium Xenakis, New York (USA)" },
    { d: "2022-03-12", t: "Guest speaker", w: "Women in Music, Liverpool (UK)" },
    { d: "2021-05-04", t: "La vidéomusique comme matière en mouvement", w: "Interact@CIRMMT" },
    { d: "2019-09-28", t: "Capturing Movement to Create Musical Gesture and Meaning", w: "Visiones Sonoras, Morelia (MX)" },
    { d: "2018-03-23", t: "Keynote · Sound/Image Relationships in the Context of Abstraction", w: "Seeing Sound, Bath Spa University (UK)" },
    { d: "2017-11-10", t: "Sound/Image Relationships in the Context of Abstraction", w: "Sound/Image, University of Greenwich, Londres (UK)" }
  ]
};

window.RESEARCH.pics = {
  projects: [
    { src: "img/r-son-ecologie-echo.webp", cap: { fr: "Son, écologie et environnement", en: "Sound, ecology and environment" } },
    { src: "img/r-mosaique.webp", cap: { fr: "Mosaïque", en: "Mosaïque" } },
    { src: "img/r-interferences.webp", cap: { fr: "Interférences", en: "Interférences" } },
    { src: "img/r-nuages.webp", cap: { fr: "Nuages", en: "Nuages" } },
    { src: "img/r-espaces-connectes.webp", cap: { fr: "Espaces connectés #1, SAT", en: "Connected spaces #1, SAT" } },
    { src: "img/r-espaces-connectes-2.webp", cap: { fr: "Espaces connectés #2, MMR", en: "Connected spaces #2, MMR" } },
    { src: "img/r-polytope.webp", cap: { fr: "Polytope XXI", en: "Polytope XXI" } },
    { src: "img/r-film-concert.webp", cap: { fr: "Film-concert", en: "Film-concert" } }
  ],
  teaching: [
    { src: "img/r-son-ecologie-1.webp", cap: { fr: "Son, écologie et environnement", en: "Sound, ecology and environment" } },
    { src: "img/r-musique-visuelle-1.webp", cap: { fr: "Musique visuelle 1", en: "Visual music 1" } },
    { src: "img/r-musique-visuelle-2.webp", cap: { fr: "Musique visuelle 2", en: "Visual music 2" } },
    { src: "img/r-collectif-pop.webp", cap: { fr: "Collectif pop expérimental", en: "Experimental pop collective" } }
  ],
  forget: ["img/forget-2025-2.webp", "img/forget-2025-11.webp", "img/forget-2025-12.webp", "img/forget-2025-13.webp", "img/forget-2025-14.webp", "img/forget-2025-21.webp", "img/forget-2024-2.webp", "img/forget-2024-7.webp", "img/forget-2024-14.webp", "img/forget-2024-18.webp", "img/forget-2024-21.webp", "img/forget-2024-26.webp", "img/forget-2023-2.webp", "img/forget-2023-5.webp", "img/forget-2023-13.webp", "img/forget-2023-14.webp", "img/forget-2023-24.webp", "img/forget-2023-27.webp"],
  talks: [
    { src: "img/r-mutek-forum-2026.webp", cap: { fr: "MUTEK Forum, 2026 (photo Katya Kounioukhova)", en: "MUTEK Forum, 2026 (photo Katya Kounioukhova)" } },
    { src: "img/r-mutek-forum-2019.webp", cap: { fr: "MUTEK Forum, 2019", en: "MUTEK Forum, 2019" } },
    { src: "img/r-visiones-sonoras.webp", cap: { fr: "Visiones Sonoras, Morelia", en: "Visiones Sonoras, Morelia" } },
    { src: "img/r-table-ronde.webp", cap: { fr: "Table ronde", en: "Round table" } }
  ],
  pubs: []
};
