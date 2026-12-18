(function () {
  "use strict";
  var W = window.WORKS, D = window.DATES, C = window.CONFIG, R = window.RESEARCH, V = window.VIDEOS || {};
  var BY = {}; W.forEach(function (w) { BY[w.slug] = w; });
  var OLD = {}; W.forEach(function (w) { if (w.old) OLD[w.old] = w.slug; });

  /* ---------- Langue ---------- */
  var T = {
    fr: {
      hArtist: "Artiste", hScholar: "Professeure-chercheuse", works: "Projets artistiques", vj: "VJ", research: "Recherche", dates: "Dates", bio: "Bio", press: "Presse", read: "Lire l’article", clip: "Coupure", pressIntro: "Articles, critiques et entrevues, du plus récent au plus ancien.", reviews: "Critiques", contact: "Contact",
      role: "Compositrice sonore et visuelle<br>Professeure en musiques numériques",
      next: "Prochaine date", noNext: "Aucune date annoncée pour l’instant.", allDates: "Toutes les dates",
      selection: "Sélection", seeAll: "Voir tous les projets artistiques", index: "Projets artistiques", gAv: "Musique, vidéo et performance audiovisuelle", gEns: "Musique et vidéo pour ensemble/interprète", gAll: "Toutes, en liste", gMfm: "Music for Money", mfmIntro: "Groupe montréalais de post-rock instrumental, actif de 2007 à 2014.<br>Myriam Boucher (claviers, électronique), Pierre-Luc Lecours (guitare, électronique), Jérémie Jones (basse), Dominique Laguë (beatbox, 2007–2009) et François Girouard (batterie, 2010–2014).", tabs: "Types de projets",
      all: "Tout", perf: "Performance A/V", video: "Vidéomusique", install: "Installation", ensemble: "Ensemble & scène",
      other: "Autres pratiques", vjBlurb: "Visuels en direct pour la musique électronique, de la SAT à MUTEK Tokyo.",
      researchBlurb: "Professeure en musiques numériques à l’Université de Montréal, directrice du Laboratoire formes·ondes.",
      albumsBlurb: "Trois parutions sur Bandcamp, dont Marées et The Tuning of the Fields.",
      albums: "Albums", year: "Année", duration: "Durée", credits: "Crédits", members: "Membres", presentations: "Présentations",
      listen: "Écouter l’album", listenAll: "Écouter les albums", back: "Projets artistiques", prev: "Précédente", nextW: "Suivante",
      worksIntro: "Ma pratique de composition musicale et visuelle se déploie dans la performance audiovisuelle, la musique électronique et contemporaine, le VJing et la création in situ. J’explore les relations entre le son, l’image et l’espace, en traitant les lieux comme des composantes actives de l’œuvre. La lumière, la matière des surfaces, l’écoute et la spatialisation sont au centre de l’expérience. Chaque projet s’adapte à son contexte et interroge comment le lieu, le corps et notre vécu façonnent notre façon de vivre la musique.",
      vjWith: "A notamment joué avec", photo: "Photo",
      rProjects: "Projets", rTeaching: "Enseignement", rPubs: "Publications", rTalks: "Conférences", rAff: "Affiliations", rForget: "Stage en écologie sonore",
      forthcoming: "À PARAÎTRE",
      datesIntro: "Présentations, performances, conférences et soirées VJ depuis 2015.",
      upcoming: "À venir", kWork: "Création", kVj: "VJ", kTalk: "Conférence", kMfm: "Groupe", fWork: "Projets artistiques", fTalk: "Conférences & ateliers",
      events: "dates",
      bioTitle: "Bio", awards: "Prix", contactTitle: "Contact",
      contactIntro: "Hello world.",
      copy: "Copier l’adresse", show: "Afficher le courriel", copied: "Adresse copiée", based: "Basée à Montréal (Tiohtià:ke), Québec, Canada.",
      elsewhere: "Ailleurs", quoteBy: "à propos de son travail", minutes: "min", loop: "en boucle",
      rights: "Photos : © les photographes cités et Myriam Boucher.", noImg: "Image à venir", photos: "Photos",
      watch: "Regarder la vidéo", video: "vidéo", on: "sur", view: "Visionner", stills: "Images des créations", motionOn: "Mouvement : oui", motionOff: "Mouvement : non", menu: "Menu", close: "Fermer"
    },
    en: {
      hArtist: "Artist", hScholar: "Scholar", works: "Artistic projects", vj: "VJ", research: "Research", dates: "Dates", bio: "Bio", press: "Press", read: "Read the article", clip: "Clipping", pressIntro: "Articles, reviews and interviews, newest first.", reviews: "Reviews", contact: "Contact",
      role: "Sound and visual composer<br>Professor of Digital Music",
      next: "Next date", noNext: "No upcoming dates announced yet.", allDates: "All dates",
      selection: "Selection", seeAll: "See all artistic projects", index: "Artistic projects", gAv: "Music, video and audiovisual performance", gEns: "Music and video for ensemble/performer", gAll: "All, as a list", gMfm: "Music for Money", mfmIntro: "Montréal instrumental post-rock band, active from 2007 to 2014.<br>Myriam Boucher (keyboards, electronics), Pierre-Luc Lecours (guitar, electronics), Jérémie Jones (bass), Dominique Laguë (beatbox, 2007–2009) and François Girouard (drums, 2010–2014).", tabs: "Project types",
      all: "All", perf: "A/V performance", video: "Videomusic", install: "Installation", ensemble: "Ensemble & stage",
      other: "Other practices", vjBlurb: "Live visuals for electronic music, from the SAT to MUTEK Tokyo.",
      researchBlurb: "Professor of Digital Music at the Université de Montréal, director of the Laboratoire formes·ondes.",
      albumsBlurb: "Three releases on Bandcamp, including Marées and The Tuning of the Fields.",
      albums: "Albums", year: "Year", duration: "Duration", credits: "Credits", members: "Members", presentations: "Presentations",
      listen: "Listen to the album", listenAll: "Listen to the albums", back: "Artistic projects", prev: "Previous", nextW: "Next",
      worksIntro: "My practice as a musical and visual composer spans audiovisual performance, electronic and contemporary music, VJing and site-specific creation. I explore the relationships between sound, image and space, treating places as active components of the work. Light, the materiality of surfaces, listening and spatialization are central to the experience. Each project adapts to its context and questions how place, the body and lived experience shape the way we experience music.",
      vjWith: "Has performed with, among others", photo: "Photo",
      rProjects: "Projects", rTeaching: "Teaching", rPubs: "Publications", rTalks: "Talks", rAff: "Affiliations", rForget: "Sound ecology workshop",
      forthcoming: "FORTHCOMING",
      datesIntro: "Presentations, performances, talks and VJ nights since 2015.",
      upcoming: "Upcoming", kWork: "Work", kVj: "VJ", kTalk: "Talk", kMfm: "Band", fWork: "Artistic projects", fTalk: "Talks & workshops",
      events: "dates",
      bioTitle: "Bio", awards: "Awards", contactTitle: "Contact",
      contactIntro: "Hello world.",
      copy: "Copy address", show: "Show email", copied: "Address copied", based: "Based in Montréal (Tiohtià:ke), Quebec, Canada.",
      elsewhere: "Elsewhere", quoteBy: "on her work", minutes: "min", loop: "loop",
      rights: "Photos: © the credited photographers and Myriam Boucher.", noImg: "Image coming", photos: "Photos",
      watch: "Watch the video", video: "video", on: "on", view: "Watch", stills: "Images of the works", motionOn: "Motion: on", motionOff: "Motion: off", menu: "Menu", close: "Close"
    }
  };
  var MO = {
    fr: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."],
    en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
  };
  var MKEY = { jan: 0, janv: 0, fev: 1, "fév": 1, feb: 1, mar: 2, mars: 2, march: 2, avr: 3, avril: 3, apr: 3, mai: 4, may: 4, juin: 5, june: 5, jun: 5, juil: 6, jul: 6, "août": 7, aout: 7, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11, "déc": 11 };

  var state = { lang: "fr", cat: "all", dk: "all", grp: "av" };
  try { var sl = localStorage.getItem("mb-lang"); if (sl === "fr" || sl === "en") state.lang = sl; } catch (e) {}
  if (state.lang === "fr" && navigator.language && !/^fr/i.test(navigator.language)) {
    try { if (!localStorage.getItem("mb-lang")) state.lang = "en"; } catch (e) { state.lang = "en"; }
  }
  function t(k) { return T[state.lang][k] || k; }
  function L(o) { return o ? (o[state.lang] != null ? o[state.lang] : o.fr) : ""; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- Images ---------- */
  function localName(p) {
    var parts = p.split("/"), id = parts[0].slice(0, 8), name = decodeURIComponent(decodeURIComponent(parts[parts.length - 1]));
    name = name.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9._-]+/g, "-");
    return id + "-" + name;
  }
  var SMALL = {"1is4is10-1.webp":1,"birds-dream-1.webp":1,"birds-dream-2.webp":1,"birds-dream-3.webp":1,"capturer-des-silences-1.webp":1,"cites-1.webp":1,"cites-2.webp":1,"cites-3.webp":1,"cites-4.webp":1,"data-scape-1.webp":1,"desert-blanc-1.webp":1,"desert-blanc-2.webp":1,"desert-blanc-3.webp":1,"elements-1.webp":1,"empty-spaces-1.webp":1,"empty-spaces-2.webp":1,"empty-spaces-3.webp":1,"empty-spaces-4.webp":1,"empty-spaces-5.webp":1,"firmament-1.webp":1,"firmament-2.webp":1,"firmament-3.webp":1,"firmament-4.webp":1,"flore-temporelle-1.webp":1,"flore-temporelle-10.webp":1,"flore-temporelle-11.webp":1,"flore-temporelle-12.webp":1,"flore-temporelle-2.webp":1,"flore-temporelle-3.webp":1,"flore-temporelle-4.webp":1,"flore-temporelle-5.webp":1,"flore-temporelle-6.webp":1,"flore-temporelle-7.webp":1,"flore-temporelle-8.webp":1,"flore-temporelle-9.webp":1,"fragments-installation-1.webp":1,"fragments-installation-2.webp":1,"fragments-installation-3.webp":1,"fragments-performance-1.webp":1,"fragments-performance-2.webp":1,"fragments-performance-3.webp":1,"fragments-performance-4.webp":1,"gloria-1.webp":1,"gloria-2.webp":1,"gloria-3.webp":1,"gloria-4.webp":1,"gloria-5.webp":1,"heros-1.webp":1,"heros-10.webp":1,"heros-2.webp":1,"heros-3.webp":1,"heros-4.webp":1,"heros-5.webp":1,"heros-6.webp":1,"heros-7.webp":1,"heros-8.webp":1,"heros-9.webp":1,"imaginary-landscape-1.webp":1,"kabir-kouba-1.webp":1,"kabir-kouba-2.webp":1,"kabir-kouba-3.webp":1,"kabir-kouba-4.webp":1,"la-nostalgia-del-futuro-1.webp":1,"la-nostalgia-del-futuro-2.webp":1,"la-nostalgia-del-futuro-3.webp":1,"la-petite-sphere-1.webp":1,"la-petite-sphere-2.webp":1,"la-petite-sphere-3.webp":1,"les-formes-flottantes-1.webp":1,"les-formes-flottantes-2.webp":1,"les-formes-flottantes-3.webp":1,"les-formes-flottantes-4.webp":1,"littoral-1.webp":1,"littoral-2.webp":1,"littoral-3.webp":1,"littoral-4.webp":1,"lucioles-1.webp":1,"lucioles-2.webp":1,"lucioles-3.webp":1,"lucioles-4.webp":1,"lucioles-5.webp":1,"marees-1.webp":1,"marees-2.webp":1,"marees-3.webp":1,"marees-4.webp":1,"medusa-selfie-1.webp":1,"medusa-selfie-2.webp":1,"medusa-selfie-3.webp":1,"medusa-selfie-4.webp":1,"medusa-selfie-5.webp":1,"medusa-selfie-6.webp":1,"medusa-selfie-7.webp":1,"medusa-selfie-8.webp":1,"mirage-1.webp":1,"mirages-1.webp":1,"mirages-2.webp":1,"mirages-3.webp":1,"mutations-1.webp":1,"mutations-2.webp":1,"mutations-3.webp":1,"mutations-4.webp":1,"mutations-5.webp":1,"mutations-6.webp":1,"neige-1.webp":1,"neige-2.webp":1,"neige-3.webp":1,"neige-4.webp":1,"nuees-1.webp":1,"nuees-2.webp":1,"nuees-3.webp":1,"phases-1.webp":1,"phases-2.webp":1,"phases-3.webp":1,"phases-4.webp":1,"phases-5.webp":1,"phases-6.webp":1,"phases-7.webp":1,"pierre-et-le-loup-1.webp":1,"pierre-et-le-loup-2.webp":1,"pierre-et-le-loup-3.webp":1,"pierre-et-le-loup-4.webp":1,"pierre-et-le-loup-5.webp":1,"pulse-1.webp":1,"quadr-1.webp":1,"quadr-2.webp":1,"quadr-3.webp":1,"quadr-4.webp":1,"quelque-part-mon-jardin-1.webp":1,"quelque-part-mon-jardin-2.webp":1,"quelque-part-mon-jardin-3.webp":1,"quelque-part-mon-jardin-4.webp":1,"quelque-part-mon-jardin-5.webp":1,"quelque-part-mon-jardin-6.webp":1,"quelque-part-mon-jardin-7.webp":1,"quelque-part-mon-jardin-8.webp":1,"recommencement-1.webp":1,"recommencement-2.webp":1,"recommencement-3.webp":1,"recommencement-4.webp":1,"sailor-boy-ii-1.webp":1,"sailor-boy-ii-2.webp":1,"sailor-boy-ii-3.webp":1,"sailor-boy-ii-4.webp":1,"signature-sonore-de-poitiers-1.webp":1,"signature-sonore-de-poitiers-2.webp":1,"signature-sonore-de-poitiers-3.webp":1,"signature-sonore-de-poitiers-4.webp":1,"signature-sonore-de-poitiers-5.webp":1,"signature-sonore-de-poitiers-6.webp":1,"signature-sonore-de-poitiers-7.webp":1,"state-of-mind-1.webp":1,"state-of-mind-2.webp":1,"state-of-mind-3.webp":1,"state-of-mind-4.webp":1,"state-of-mind-5.webp":1,"state-of-mind-6.webp":1,"storm-1.webp":1,"storm-2.webp":1,"storm-3.webp":1,"storm-4.webp":1,"sur-ta-peau-1.webp":1,"sur-ta-peau-2.webp":1,"sur-ta-peau-3.webp":1,"sur-ta-peau-4.webp":1,"the-tuning-of-the-fields-1.webp":1,"the-tuning-of-the-fields-2.webp":1,"the-tuning-of-the-fields-3.webp":1,"the-tuning-of-the-fields-4.webp":1,"the-tuning-of-the-fields-5.webp":1,"vagues-1.webp":1,"vagues-2.webp":1,"vagues-3.webp":1,"vagues-4.webp":1,"vertiges-1.webp":1,"vertiges-2.webp":1,"vertiges-3.webp":1,"vertiges-4.webp":1,"vertiges-5.webp":1};
  function src(p, w) {
    if (!p) return "";
    if (p.indexOf("img/") === 0 && SMALL[p.slice(4)]) return "img/s/" + p.slice(4);
    if (p.indexOf("img/") === 0 || p.indexOf("images/") === 0) return p;
    if (C.images === "none") return "";
    if (C.images === "local") return "images/" + localName(p);
    return C.cdn + p + "?format=" + (w || 1500) + "w";
  }
  function media(p, seed, cat, alt, extra) {
    var s = src(p);
    return s ? '<div class="media"' + (extra || "") + '><img loading="lazy" decoding="async" src="' + esc(s) + '" alt="' + esc(alt || "") + '"></div>'
             : '<div class="media ph"' + (extra || "") + '><span>' + t("noImg") + "</span></div>";
  }

  /* ---------- Utilitaires ---------- */
  function tc(d) { if (!d) return "—"; var p = d.split(":"); if (p.length === 2 && p[0].length === 1) p[0] = "0" + p[0]; return p.join(":"); }
  function catName(c) { return t(c); }
  function dateLabel(r) {
    var lab = r.label.replace(/[A-Za-zÀ-ÿ]+\.?/g, function (m) { var k = m.toLowerCase().replace(".", ""); return MKEY[k] != null ? MO[state.lang][MKEY[k]] : m; });
    if (state.lang === "fr") lab = lab.replace(/^(\S+) (\d+)$/, "$2 $1");
    return lab;
  }
  function trEN(s) {
    if (state.lang !== "en") return s;
    return s.replace(/\bavec\b/gi, "with").replace(/\[en ligne\]/gi, "[online]").replace(/\[webdiffusion\]/gi, "[webcast]").replace(/\[première mondiale\]/gi, "[world premiere]")
      .replace(/^CONFÉRENCIÈRE/, "SPEAKER").replace(/^CONFÉRENCE/, "TALK").replace(/^FORMATRICE/, "INSTRUCTOR").replace(/^TABLE RONDE/, "PANEL").replace(/^CLASSE DE MAÎTRE/, "MASTERCLASS")
      .replace(/Exposition/g, "Exhibition").replace(/Résidence de création/g, "Creative residency").replace(/Lancement de l’album/, "Album launch").replace(/RÉSIDENCE/g, "RESIDENCY").replace(/^ATELIER/, "WORKSHOP");
  }
  function when(r) { return new Date(r.y, Math.max(0, r.m - 1), Math.max(1, r.d)); }
  function upcoming() { var now = new Date(); now.setHours(0, 0, 0, 0); return D.filter(function (r) { return when(r) >= now; }).sort(function (a, b) { return when(a) - when(b); }); }
  function counts() { var c = { all: W.length }; W.forEach(function (w) { c[w.cat] = (c[w.cat] || 0) + 1; }); return c; }
  /* Du plus récent au plus ancien : par année, puis par date de la première présentation connue */
  var FIRST = {}; D.forEach(function (r) { if (!r.slug) return; var k = r.y * 10000 + (r.m || 0) * 100 + (r.d || 0); if (r.y >= (BY[r.slug] || {}).year && (FIRST[r.slug] == null || k < FIRST[r.slug])) FIRST[r.slug] = k; });
  function chrono(a, b) { return (b.year - a.year) || ((FIRST[b.slug] || 0) - (FIRST[a.slug] || 0)); }
  function sorted() { return W.slice().sort(chrono); }
  function link(route, label, cls) { return '<a href="#' + route + '"' + (cls ? ' class="' + cls + '"' : "") + ">" + label + "</a>"; }

  /* ---------- Vues ---------- */
  /* Planche d’accueil : images tirées de ses vidéos, posées librement */
  var PLANCHE = [
    { s: "vertiges", img: "img/vertiges-4.webp", cls: "p1" },
    { s: "kabir-kouba", img: "img/kabir-kouba-3.webp", cls: "p2" },
    { s: "recommencement", img: "img/recommencement-1.webp", cls: "p3" },
    { s: "phases", img: "img/phases-4.webp", cls: "p4" },
    { s: "kabir-kouba", img: "img/kabir-kouba-1.webp", cls: "p5" }
  ];
  function nat(p, alt) { var s = src(p); return s ? '<img class="nat" loading="lazy" decoding="async" src="' + esc(s) + '" alt="' + esc(alt || "") + '">' : '<div class="media ph"><span>' + t("noImg") + "</span></div>"; }
  function vHome() {
    var up = upcoming()[0], feat = sorted().filter(function (w) { return w.featured; });
    var nx = up ? '<div class="next"><span class="label">' + t("next") + '</span><span class="when">' + dateLabel(up) + " " + up.y + '</span><span class="what">' + trEN(up.title) + '</span><span class="where">' + trEN(up.detail) + '</span>' + link("dates", t("allDates") + " →", "mono") + "</div>"
      : '<div class="next"><span class="label">' + t("next") + "</span><span class=\"where\">" + t("noNext") + "</span>" + link("dates", t("allDates") + " →", "mono") + "</div>";
    return '<section class="hero wrap"><div class="inner"><h1 class="sr">Myriam Boucher</h1><p class="role">' + t("role") + "</p></div></section>" +
      '<section class="wrap"><div class="inner"><div class="planche">' +
      PLANCHE.map(function (p) { var w = BY[p.s]; return '<a class="pl ' + p.cls + '" href="#' + p.s + '" title="' + esc(w.title) + " · " + w.year + '">' + media(p.img, "", "", w.title + ", " + w.year) + "</a>"; }).join("") +
      '</div><p class="plc">' + t("stills") + " : " + PLANCHE.filter(function (p, i, a) { return a.map(function (x) { return x.s; }).indexOf(p.s) === i; }).map(function (p) { return '<a href="#' + p.s + '">' + esc(BY[p.s].title) + "</a> (" + BY[p.s].year + ")"; }).join(", ") + "</p>" +
      '<div class="nextrow">' + nx + "</div></div></section>" +
      '<section class="section wrap"><div class="inner"><div class="shead"><h2>' + t("selection") + "</h2>" + link("oeuvres", t("seeAll") + " →") + '</div><div class="feat">' +
      feat.map(function (w) { return card(w); }).join("") + "</div></div></section>" +
      '<section class="section wrap" id="index"><div class="inner"><div class="shead"><h2>' + t("index") + "</h2></div>" + indexBlock() + "</div></section>" +
      '<section class="section wrap" style="padding-top:0"><div class="inner"><div class="trio">' +
      '<a class="card" href="#vj">' + media("img/vj-1.webp", "", "", "VJ") + '<div class="cap"><h3>VJ</h3><span class="tc">2015—</span></div></a>' +
      '<a class="card" href="#recherche-creation">' + media("img/r-mosaique.webp", "", "", t("research")) + '<div class="cap"><h3>' + t("research") + '</h3><span class="tc">UdeM · LFO</span></div></a>' +
      '<a class="card" href="#vj-albums">' + media("img/album-marees.webp", "", "", t("albums")) + '<div class="cap"><h3>' + t("albums") + '</h3><span class="tc">Bandcamp</span></div></a>' +
      "</div></div></section>";
  }
  function featRow(w, i) {
    return '<a class="frow' + (i % 2 ? " alt" : "") + '" href="#' + w.slug + '"><div class="fimg">' + nat(w.cover, w.title) + '</div><div class="ftx"><span class="label"><span class="dot c-' + w.cat + '"></span>' + L(w.type) + "</span><h3>" + esc(w.title) + '</h3><span class="tc">' + (w.dur ? tc(w.dur) + " · " : "") + w.year + "</span>" + (V[w.slug] ? '<span class="hasv">▶ ' + t("watch") + "</span>" : "") + "</div></a>";
  }
  function vids(w) {
    var list = V[w.slug]; if (!list) return "";
    return list.map(function (v) {
      var url, emb = "", host;
      if (v.k === "vimeo") { url = "https://vimeo.com/" + v.id; emb = "https://player.vimeo.com/video/" + v.id + "?dnt=1&autoplay=1"; host = "Vimeo"; }
      else if (v.k === "youtube") { url = "https://www.youtube.com/watch?v=" + v.id; emb = "https://www.youtube-nocookie.com/embed/" + v.id + "?autoplay=1"; host = "YouTube"; }
      else { url = v.url; host = v.label; }
      var poster = src(w.cover);
      var label = v.k === "link" ? t("view") + " " + t("on") + " " + host + " ↗" : t("watch") + (C.embed ? "" : " " + t("on") + " " + host + " ↗");
      return '<figure class="video"><a class="vposter" href="' + esc(url) + '" target="_blank" rel="noopener"' + (C.embed && emb ? ' data-embed="' + esc(emb) + '"' : "") + ">" +
        (poster ? '<img src="' + esc(poster) + '" alt="' + esc(w.title) + '">' : "") + '<span class="play"><span class="tri" aria-hidden="true"></span>' + label + "</span></a></figure>";
    }).join("");
  }
  function card(w) {
    return '<a class="card" href="#' + w.slug + '">' + media(w.cover, w.slug, w.cat, w.title) +
      '<div class="cap"><div><h3>' + esc(w.title) + '</h3><span class="meta">' + L(w.type) + (V[w.slug] ? ' · <span class="hasv">▶ ' + t("video") + "</span>" : "") + '</span></div><span class="tc">' + (w.dur ? tc(w.dur) + " · " : "") + w.year + "</span></div></a>";
  }
  var AV = ["music-for-money","les-formes-flottantes","marees","the-tuning-of-the-fields","lucioles","littoral","capturer-des-silences","recommencement","fragments-installation","fragments-performance","mirages","mutations","empty-spaces","phases","elements","vertiges","vagues","is-4-is-10","quadr","nuees","storm","sailor-boy-ii","kabir-kouba","state-of-mind","neige","cites"];
  function inGrp(w, g) { return g === "av" ? AV.indexOf(w.slug) >= 0 : (AV.indexOf(w.slug) < 0 || w.slug === "recommencement"); }
  function worksTabs() {
    var gs = [["av", "gAv"], ["ens", "gEns"], ["vj", "vj"], ["albums", "albums"], ["all", "gAll"]];
    var tabs = '<div class="tabs" role="tablist" aria-label="' + t("tabs") + '">' + gs.map(function (g) {
      return '<button type="button" role="tab" class="tab" data-grp="' + g[0] + '" aria-selected="' + (state.grp === g[0]) + '">' + t(g[1]) + "</button>";
    }).join("") + "</div>";
    if (state.grp === "all") return tabs + '<div role="tabpanel">' + indexBlock() + "</div>";
    if (state.grp === "vj") return tabs + '<div role="tabpanel">' + vjBody() + "</div>";
    if (state.grp === "albums") return tabs + '<div role="tabpanel">' + albumsBody() + "</div>";
    if (state.grp === "mfm") return tabs + '<div role="tabpanel"><p class="mfm">' + t("mfmIntro") + '</p><div class="albums">' + window.MFM.map(albumCard).join("") + '</div><h2 class="mfmq">' + t("reviews") + "</h2>" + quotes(window.MFM_QUOTES) + "</div>";
    return tabs + '<div role="tabpanel" class="feat">' + sorted().filter(function (w) { return inGrp(w, state.grp); }).map(card).join("") + "</div>";
  }
  function indexBlock() {
    var c = counts(), cats = ["all", "perf", "video", "install", "ensemble"];
    var list = sorted().filter(function (w) { return state.cat === "all" || w.cat === state.cat; });
    return '<div class="chips" role="group" aria-label="' + t("index") + '">' + cats.map(function (k) {
      return '<button type="button" class="chip" data-cat="' + k + '" aria-pressed="' + (state.cat === k) + '">' + (k !== "all" ? '<span class="dot c-' + k + '" style="width:7px;height:7px;border-radius:50%;display:inline-block"></span>' : "") + catName(k) + "</button>";
    }).join("") + '</div><ul class="idx">' + list.map(function (w) {
      return '<li><a href="#' + w.slug + '"><span class="yr">' + (w.yl || w.year) + '</span><span class="ti"><span class="dot c-' + w.cat + '" aria-hidden="true"></span>' + esc(w.title) + '</span><span class="ty">' + L(w.type) + '</span><span class="du">' + tc(w.dur) + "</span></a></li>";
    }).join("") + "</ul>";
  }
  function vWorks() {
    return '<section class="phead wrap"><div class="inner"><h1>' + t("index") + "</h1><p>" + t("worksIntro") + "</p></div></section>" + '<section class="section wrap" style="padding-top:36px"><div class="inner" id="index">' + worksTabs() + "</div></section>";
  }
  function vWork(w) {
    var list = sorted(), i = list.indexOf(w), prev = list[(i - 1 + list.length) % list.length], next = list[(i + 1) % list.length];
    var pres = D.filter(function (r) { return r.slug === w.slug; });
    var imgs = w.imgs.length ? w.imgs : [];
    var dur = w.dur ? tc(w.dur) : "—";
    var vb = vids(w);
    return (vb ? '<div class="wrap vwrap"><div class="inner">' + vb + "</div></div>" : '<div class="wrap" style="padding-inline:0">' + media(w.cover, w.slug, w.cat, w.title).replace('class="media"', 'class="media work-hero"') + "</div>") +
      '<section class="wrap"><div class="inner"><div class="work-head"><div><a class="label" href="#oeuvres">← ' + t("back") + '</a><h1 style="margin-top:14px">' + esc(w.title) + '</h1><p class="type"><span class="dot c-' + w.cat + '" style="width:8px;height:8px;border-radius:50%;display:inline-block;margin-right:10px"></span>' + L(w.type) + '</p></div><div class="tcbox"><div><span class="label">' + t("duration") + "</span><strong>" + dur + '</strong></div><div><span class="label">' + t("year") + "</span><strong>" + w.year + "</strong></div></div></div>" +
      '<div class="work-body"><div class="prose">' + L(w.text) + (w.mfm ? '<div class="albums">' + window.MFM.map(albumCard).join("") + "</div>" : "") + '</div><aside class="aside"><div><div class="label">' + t("credits") + '</div><div class="credits">' + L(w.credits) + "</div></div>" +
      (w.album ? '<a class="btn" href="' + w.album + '" target="_blank" rel="noopener">♪ ' + t(w.mfm ? "listenAll" : "listen") + "</a>" : "") +
      (pres.length ? '<div><div class="label">' + t("presentations") + " · " + pres.length + '</div><ul class="pres">' + pres.slice(0, 14).map(function (r) { return '<li><span class="d">' + dateLabel(r) + " " + r.y + "</span><span>" + trEN(r.detail || r.title) + "</span></li>"; }).join("") + "</ul>" + (pres.length > 14 ? '<p style="margin-top:10px">' + link("dates", t("allDates") + " →", "mono") + "</p>" : "") + "</div>" : "") +
      "</aside></div>" +
      (imgs.length ? '<div class="gallery">' + imgs.map(function (p, j) { return media(p, w.slug + j, w.cat, w.title + " " + (j + 1)); }).join("") + "</div>" : "") +
      (w.photo ? '<p class="photo-by">' + t("photos") + " : " + esc(w.photo) + "</p>" : "") +
      '<nav class="pager" aria-label="' + t("works") + '"><a href="#' + prev.slug + '"><span class="label">← ' + t("prev") + '</span><span class="ti">' + esc(prev.title) + '</span></a><a href="#' + next.slug + '"><span class="label">' + t("nextW") + ' →</span><span class="ti">' + esc(next.title) + "</span></a></nav></div></section>";
  }
  function vjBody() {
    var ars = ["4/3", "3/4", "16/10", "4/5", "3/2", "1/1"];
    return '<p class="mfm">' + L(VJ.intro) + '</p><div class="withlist"><span class="label" style="display:block;margin-bottom:12px">' + t("vjWith") + "</span>" + esc(VJ.with) + "</div>" +
      '<div class="masonry">' + VJ.photos.map(function (p, i) { return "<figure>" + media(p.src, "vj" + i, "", p.cap) + "<figcaption><span>" + esc(p.cap) + "</span>" + (p.by ? "<span>© " + esc(p.by) + "</span>" : "") + "</figcaption></figure>"; }).join("") + "</div>" +
      '<div class="section" id="vj-albums" style="border-top:1px solid var(--line);margin-top:48px"><div class="shead"><h2>' + t("albums") + '</h2></div><div class="albums">' +
      ALBUMS.concat(window.MFM.map(function (a) { return { title: a.title, cover: a.cover, url: a.url, label: "Music for Money · " + a.year }; })).map(albumCard).join("") + "</div></div>";
  }
  function vVJ() { state.grp = "vj"; return vWorks(); }
  function vAlbums() { state.grp = "albums"; return vWorks(); }
  function albumsBody() {
    return '<div class="albums">' + ALBUMS.concat(window.MFM.map(function (a) { return { title: a.title, cover: a.cover, url: a.url, label: "Music for Money · " + a.year }; })).map(albumCard).join("") + "</div>";
  }
  function albumCard(a) { var o = a.url ? '<a class="card" href="' + a.url + '" target="_blank" rel="noopener">' : '<div class="card">'; return o + media(a.cover, a.title, "video", a.title) + '<div class="cap"><h3>' + esc(a.title) + '</h3><span class="tc">' + esc(a.label ? (typeof a.label === "string" ? a.label : L(a.label)) : a.year) + "</span></div>" + (a.url ? "</a>" : "</div>"); }
  function strip(list, cols) {
    return '<div class="strip" style="--cols:' + (cols || 4) + '">' + list.map(function (x) { return "<figure>" + media(x.src, "", "", L(x.cap)) + '<figcaption>' + L(x.cap) + "</figcaption></figure>"; }).join("") + "</div>";
  }
  function tli(x) {
    var th = (x.img || []).map(function (p) { return media(p, "", "", x.t); }).join("");
    var g = x.forget ? '<div class="tgal"><p>' + L(R.forget) + '</p><div class="tgrid">' + R.pics.forget.map(function (p) { return media(p, "", "", x.t); }).join("") + "</div></div>" : "";
    return '<li class="tli"><div class="tx"><span class="t">' + (x.url ? '<a href="' + x.url + '" target="_blank" rel="noopener">' + esc(x.t) + "</a>" : esc(x.t)) + '</span><span class="r">' + L(x.w) + "</span></div>" + (th ? '<div class="th">' + th + "</div>" : "") + g + "</li>";
  }
  function pics(list, c) { return '<div class="strip ' + c + '">' + list.map(function (p) { return media(p, "", "", ""); }).join("") + "</div>"; }
  function vResearch() {
    function li(x) { return "<li><span class=\"t\">" + (x.url ? '<a href="' + x.url + '" target="_blank" rel="noopener">' + esc(x.t) + "</a>" : esc(x.t)) + '</span><span class="r">' + L(x.r || x.w) + '</span><span class="y">' + (x.y || "") + "</span>" + (x.sub ? '<ul class="subl">' + x.sub.map(function (u) { return '<li><span class="sh">' + L(u.h) + '</span><span class="sc">' + L(u.c) + "</span></li>"; }).join("") + "</ul>" : "") + "</li>"; }
    return '<section class="phead wrap"><div class="inner"><span class="label">Université de Montréal · Laboratoire formes·ondes</span><h1 style="margin-top:12px">' + t("research") + "</h1><p>" + L(R.intro) + '</p><nav class="jump" aria-label="' + t("research") + '">' + RC.map(function (x) { return '<a href="#' + x[0] + '">' + t(x[1]) + "</a>"; }).join("") + "</nav></div></section>" +
      '<section class="wrap"><div class="inner">' +
      '<div class="cols" id="rc-projets"><h2>' + t("rProjects") + '</h2><ul class="list">' + R.projects.map(li).join("") + "</ul></div>" + strip(R.pics.projects) +
      '<div class="cols" id="rc-enseignement"><h2>' + t("rTeaching") + '</h2><ul class="list">' + R.teaching.filter(function (x) { return !x.forget; }).map(li).join("") + "</ul></div>" + pics(R.teaching.reduce(function (o, x) { return o.concat(x.img || []); }, []), "c5") +
      R.teaching.filter(function (x) { return x.forget; }).map(function (x) { return '<div class="cols" id="rc-stage"><h2>' + t("rForget") + '</h2><div style="display:grid;gap:14px"><span class="r" style="color:var(--mute);font-size:var(--s2)">' + L(x.w) + '</span><p style="margin:0;max-width:62ch">' + L(R.forget) + "</p></div></div>" + pics(R.pics.forget, "c6"); }).join("") +
      '<div class="cols" id="rc-publications"><h2>' + t("rPubs") + '</h2><ul class="list pubs">' + R.publications.map(function (p) { return '<li><span class="y">' + p.y + '</span><span class="c">' + p.c + (p.s ? '<span class="soon">' + t("forthcoming") + "</span>" : "") + "</span></li>"; }).join("") + "</ul></div>" +
      '<div class="cols" id="rc-conferences"><h2>' + t("rTalks") + '</h2><ul class="list pubs">' + R.talks.map(function (x) { return '<li><span class="y">' + x.d.slice(0, 4) + '</span><span class="c"><span class="t">' + esc(x.t) + '</span><br><span style="color:var(--mute)">' + esc(x.w) + "</span></span></li>"; }).join("") + "</ul></div>" + strip(R.pics.talks, 3) +
      '<div class="cols" style="border-bottom:0"><h2>' + t("rAff") + '</h2><ul class="list">' + R.affiliations.map(function (a) { return '<li><span class="t" style="font-weight:400"><a href="' + a.url + '" target="_blank" rel="noopener">' + L(a) + "</a></span></li>"; }).join("") + "</ul></div>" +
      "</div></section>";
  }
  function vDates() {
    var ks = [["all", t("all")], ["work", t("fWork")], ["vj", "VJ"], ["talk", t("fTalk")], ["mfm", "Music for Money"]];
    var rows = D.filter(function (r) { return state.dk === "all" || r.kind === state.dk; });
    var up = upcoming().filter(function (r) { return state.dk === "all" || r.kind === state.dk; });
    var years = {}; rows.forEach(function (r) { (years[r.y] = years[r.y] || []).push(r); });
    var ys = Object.keys(years).sort(function (a, b) { return b - a; });
    var now = new Date(); now.setHours(0, 0, 0, 0);
    function row(r) {
      var k = { work: t("kWork"), vj: t("kVj"), talk: t("kTalk"), mfm: t("kMfm") }[r.kind];
      var title = r.slug ? '<a href="#' + r.slug + '">' + trEN(r.title) + "</a>" : trEN(r.title);
      return '<div class="drow ' + r.kind + (when(r) >= now ? " up" : "") + '"><span class="dl">' + dateLabel(r) + '</span><span class="k ' + r.kind + '">' + k + '</span><span class="tx"><span class="tt">' + title + '</span>' + (r.detail ? ' <span class="dd">· ' + trEN(r.detail) + "</span>" : "") + "</span></div>";
    }
    return '<section class="phead wrap"><div class="inner"><span class="label">2007 — ' + new Date().getFullYear() + '</span><h1 style="margin-top:12px">' + t("dates") + "</h1></div></section>" +
      '<section class="wrap"><div class="inner"><div class="chips" style="margin-top:28px" role="group" aria-label="' + t("dates") + '">' + ks.map(function (k) { return '<button type="button" class="chip" data-dk="' + k[0] + '" aria-pressed="' + (state.dk === k[0]) + '">' + k[1] + "</button>"; }).join("") + "</div>" +
      (up.length ? '<div class="upcoming"><span class="label"><span class="pulse"></span>' + t("upcoming") + "</span>" + up.map(row).join("") + "</div>" : "") +
      ys.map(function (y, i) { return '<details class="yr"' + (i < 2 ? " open" : "") + '><summary><h2>' + y + '</h2><span class="pm" aria-hidden="true">+</span></summary>' + years[y].map(row).join("") + "</details>"; }).join("") +
      '<div style="height:56px"></div></div></section>';
  }
  function quotes(Q) {
    return '<div class="quotes">' + (Q || []).map(function (q) { return '<blockquote><p>' + (q.l === "en" ? "“" + esc(q.q) + "”" : "« " + esc(q.q) + " »") + '</p><footer>' + (q.by ? esc(q.by) + ", " : "") + "<em>" + esc(q.out) + "</em>, " + q.y + (q.w ? " · " + esc(q.w) : "") + "</footer></blockquote>"; }).join("") + "</div>";
  }
  function vPresse() {
    var P = window.PRESS || [];
    function lab(p) { var a = p.d.split("-"); if (a.length < 2) return a[0]; var m = MO[state.lang][+a[1] - 1]; return a[2] ? (state.lang === "fr" ? +a[2] + " " + m + " " + a[0] : m + " " + (+a[2]) + ", " + a[0]) : m + " " + a[0]; }
    function row(p) {
      var links = [];
      if (p.url) links.push('<a href="' + p.url + '" target="_blank" rel="noopener">' + t("read") + " ↗</a>");
      p.clips.forEach(function (c, i) { links.push('<a href="img/presse/' + c + '" target="_blank" rel="noopener">' + t("clip") + (p.clips.length > 1 ? " " + (i + 1) : "") + " ↗</a>"); });
      var note = state.lang === "en" ? p.en : p.fr;
      return '<div class="prow"><span class="dl">' + lab(p) + '</span><span class="tx"><span class="tt">' + esc(p.out) + "</span>" + (p.by ? ' <span class="by">· ' + esc(p.by) + "</span>" : "") + (note ? '<span class="nt">' + esc(note) + "</span>" : "") + (links.length ? '<span class="lk">' + links.join("") + "</span>" : "") + "</span></div>";
    }
    return '<section class="phead wrap"><div class="inner"><span class="label">' + P[P.length - 1].d.slice(0, 4) + " — " + P[0].d.slice(0, 4) + '</span><h1 style="margin-top:12px">' + t("press") + "</h1></div></section>" +
      '<section class="wrap"><div class="inner">' + quotes(window.PRESS_QUOTES) + '<div class="plist">' + P.map(row).join("") + "</div>" +
      '<div style="height:56px"></div></div></section>';
  }
  function vBio() {
    return '<section class="phead wrap"><div class="inner"><span class="label">FR · EN</span><h1 style="margin-top:12px">' + t("bioTitle") + "</h1></div></section>" +
      '<section class="wrap"><div class="inner bio"><div style="display:grid;gap:12px;align-content:start">' + media(BIO.portrait, "portrait", "perf", "Myriam Boucher") + (BIO.portraitBy ? '<span class="photo-by">' + t("photo") + " : " + esc(BIO.portraitBy) + "</span>" : "") + '</div><div style="display:grid;gap:40px"><div class="prose">' + BIO[state.lang].map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + '</div></div></div></section>';
  }
  function mail() { return (C.em || "").split("").reverse().join(""); }
  function vContact() {
    return '<section class="phead wrap"><div class="inner"><span class="label">Montréal</span><h1 style="margin-top:12px">' + t("contactTitle") + "</h1><p>" + t("contactIntro") + "</p></div></section>" +
      '<section class="wrap"><div class="inner contact"><div><span class="label">Courriel · Email</span><p class="mail" id="mail" style="margin-top:12px" hidden></p><div class="mailrow"><button type="button" class="btn" id="show">' + t("show") + '</button><button type="button" class="btn" id="copy" hidden>' + t("copy") + '</button><span class="copied" id="copied" aria-live="polite"></span></div><p style="margin-top:32px;color:var(--mute)">' + t("based") + "</p></div>" +
      '<div><div class="label" style="margin-bottom:12px">' + t("elsewhere") + '</div><ul class="list">' + C.links.map(function (l) { return '<li><span class="t" style="font-weight:400"><a href="' + l.url + '" target="_blank" rel="noopener">' + esc(l.label) + ' ↗</a></span></li>'; }).join("") + "</ul>" +
      '<div style="margin-top:28px">' + nat("img/contact-2.webp", "Myriam Boucher") + '<span class="photo-by">' + t("photo") + " : Pierre-Luc Lecours</span>" + "</div></div></div></section>";
  }

  /* ---------- Version expérimentale : strates ---------- */
  // Chaque œuvre devient une strate horizontale. Sa hauteur suit la durée de l'œuvre,
  // l'image glisse lentement, d'elle-même, au rythme de cette durée.
  function mins(d) { if (!d) return 8; var p = d.split(":").map(Number); var s = p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + (p[1] || 0); return Math.max(4, s / 60); }
  function hsh(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
  function small(p) { return src(p); }
  var BANDY = { "les-formes-flottantes": 100 };
  function band(w, p, i, extra) {
    var k = hsh(w.slug + (p || "")), y = (!p && BANDY[w.slug] != null) ? BANDY[w.slug] : 18 + (k % 64), m = mins(w.dur);
    var dur = Math.round(Math.min(160, Math.max(38, m * 3.2)));
    var st = "--y:" + y + "%;--t:" + dur + "s;--g:" + m.toFixed(1) + ";--dl:-" + (k % dur) + "s";
    return '<a class="band' + (i % 2 ? " rev" : "") + (extra || "") + '" href="#' + w.slug + '" style="' + st + '">' +
      '<img src="' + esc(small(p || w.cover)) + '"' + "" + ' alt="" decoding="async">' +
      '<span class="cap"><span class="ti">' + esc(w.title) + '</span><span class="mt">' + [w.yl || w.year, w.dur ? tc(w.dur) : ""].filter(Boolean).join(" · ") + "</span></span></a>";
  }
  function frow(w, p, i, meta, href) {
    var b = band(w, p, i).replace('<a class="band', '<span class="band').replace(/ href="[^"]*"/, "").replace(/<\/a>$/, "</span>");
    return '<a class="frow" href="#' + (href || w.slug) + '" style="--g:' + mins(w.dur).toFixed(1) + '"><span class="fl"><span class="ti">' + esc(w.title) + '</span><span class="mt">' + esc(meta) + "</span></span>" + b + "</a>";
  }
  var STP_D = "M233 249.1 L241 249.5 L249 250.2 L257 250.8 L265 251.5 L273 252.2 L281 252.9 L289 253.7 L297 254.4 L305 255.2 L313 255.9 L321 256.7 L329 257.4 L337 258.2 L345 259.0 L353 259.8 L361 260.6 L369 261.3 L377 262.0 L385 262.7 L393 263.4 L401 264.1 L409 264.7 L417 265.3 L425 266.0 L433 266.6 L441 267.1 L449 267.7 L457 268.2 L465 268.7 L473 269.1 L481 269.4 L489 269.7 L497 270.1 L505 270.4 L513 270.5 L521 270.5 L529 270.5 L537 270.5 L545 270.5 L553 270.5 L561 270.5 L569 270.5 L577 270.3 L585 269.9 L593 269.5 L601 269.1 L609 268.7 L617 268.3 L625 267.9 L633 267.3 L641 266.7 L649 266.1 L657 265.6 L665 265.0 L673 264.3 L681 263.7 L689 263.1 L697 262.5 L705 261.8 L713 261.2 L721 260.5 L729 259.9 L737 259.3 L745 258.7 L753 258.0 L761 257.3 L769 256.7 L777 256.1 L785 255.5 L793 254.8 L801 254.2 L809 253.6 L817 253.0 L825 252.4 L833 251.9 L841 251.4 L849 250.9 L857 250.6 L865 250.4 L873 250.2 L881 250.2 L889 250.4 L897 250.6 L905 251.1 L913 251.8 L921 252.6 L929 253.6 L937 254.7 L945 255.9 L953 257.3 L961 258.6 L969 260.0 L977 261.4 L985 262.6 L993 263.9 L1001 265.0 L1009 266.0 L1017 266.9 L1025 267.7 L1033 268.2 L1041 268.5 L1049 268.4 L1057 268.1 L1065 267.4 L1073 266.5 L1081 265.4 L1089 264.0 L1097 262.6 L1105 261.5 L1113 260.8 L1121 260.6 L1129 261.4 L1137 262.8", STP_T = "M1177 282.0 L1181 283.0";
  function stp(cls, flip) {
    return '<svg class="stp ' + cls + '" viewBox="140 160 1380 760" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><g' + (flip ? ' transform="translate(1600 0) scale(-1 1)"' : "") + '><path class="ln" pathLength="1" d="' + STP_D + '"/><path class="tk" d="' + STP_T + '"/><circle class="dt" cx="1478" cy="745" r="3.2"/></g></svg>';
  }
  function stpMark() { return '<svg class="stp-mark" viewBox="230 240 960 50" aria-hidden="true"><path d="' + STP_D + '"/></svg>'; }
  function vHome() {
    var up = upcoming()[0];
    function strip(x) { return String(x || "").replace(/<[^>]*>/g, ""); }
    function col(n, key, img, txt, links) {
      return '<article class="role-col ' + img + '"><a class="role-img" href="#' + links[0][0] + '" tabindex="-1" aria-hidden="true">' + stp(img, img === "r-prof") + '</a>' +
        '<h2 class="role-h"><span class="n">' + n + '</span>' + stpMark() + t(key) + '</h2><p class="role-p">' + L(txt) + '</p><ul class="role-l">' +
        links.map(function (l) { var ext = /^https?:/.test(l[0]); return '<li><a href="' + (ext ? l[0] + '" target="_blank" rel="noopener' : "#" + l[0]) + '"><span>' + l[1] + '</span><span class="ar">' + (ext ? "↗" : "→") + "</span></a></li>"; }).join("") + "</ul></article>";
    }
    var nx = up ? '<a class="home-next" href="#dates"><span class="label">' + t("upcoming") + '</span><span class="w">' + dateLabel(up) + " " + up.y + '</span><span class="x">' + strip(trEN(up.title)) + (up.detail ? " · " + strip(trEN(up.detail)) : "") + '</span><span class="ar">→</span></a>' : "";
    return '<h1 class="sr">Myriam Boucher</h1><div class="home wrap"><div class="inner">' +
      '<p class="home-lede">' + L({ fr: "Compositrice musicale et visuelle,<br>professeure et chercheuse.", en: "Musical and visual composer,<br>professor and researcher." }) + '</p>' +
      '<div class="roles">' +
      col("01", "hArtist", "r-art", { fr: "Performances audiovisuelles, vidéomusiques, œuvres in situ et VJing, où le son et l’image forment une seule matière.", en: "Audiovisual performance, videomusic, site-specific works and VJing, where sound and image form a single material." },
        [["oeuvres", t("works")], ["albums", t("albums")], ["vj", "VJ"], ["dates", t("dates")]]) +
      col("02", "hScholar", "r-prof", { fr: "Recherche-création sur l’écoute, l’immersion et l’écologie sonore, à la Faculté de musique de l’Université de Montréal.", en: "Research-creation on listening, immersion and sound ecology, at the Université de Montréal Faculty of Music." },
        [["rc-projets", L({ fr: "Projets de recherche-création", en: "Research-creation projects" })], ["rc-enseignement", t("rTeaching")], ["rc-publications", t("rPubs")], ["https://lfo-lab.ca/", "Laboratoire formes·ondes"]]) +
      "</div>" + nx + "</div></div>";
  }
  function rows(list) {
    return '<div class="rows">' + list.map(function (w, i) {
      return '<div class="row"><a class="rl" href="#' + w.slug + '"><span class="ti">' + esc(w.title) + '</span><span class="mt">' + L(w.type) + "</span><span class=\"mt\">" + [w.yl || w.year, w.dur ? tc(w.dur) : ""].filter(Boolean).join(" · ") + (V[w.slug] ? ' · ▶' : "") + "</span></a>" + band(w, null, i, " inrow") + "</div>";
    }).join("") + "</div>";
  }
  function worksTabs() {
    var gs = [["av", "gAv"], ["ens", "gEns"], ["vj", "vj"], ["albums", "albums"], ["all", "gAll"]];
    var tabs = '<div class="tabs" role="tablist" aria-label="' + t("tabs") + '">' + gs.map(function (g) {
      return '<button type="button" role="tab" class="tab" data-grp="' + g[0] + '" aria-selected="' + (state.grp === g[0]) + '">' + t(g[1]) + "</button>";
    }).join("") + "</div>";
    if (state.grp === "all") return tabs + '<div role="tabpanel">' + indexBlock() + "</div>";
    if (state.grp === "vj") return tabs + '<div role="tabpanel">' + vjBody() + "</div>";
    if (state.grp === "albums") return tabs + '<div role="tabpanel">' + albumsBody() + "</div>";
    if (state.grp === "mfm") return tabs + '<div role="tabpanel"><p class="mfm">' + t("mfmIntro") + '</p><div class="albums">' + window.MFM.map(albumCard).join("") + '</div><h2 class="mfmq">' + t("reviews") + "</h2>" + quotes(window.MFM_QUOTES) + "</div>";
    return tabs + '<div role="tabpanel">' + rows(sorted().filter(function (w) { return inGrp(w, state.grp); })) + "</div>";
  }
  function vWork(w) {
    var list = sorted(), i = list.indexOf(w), prev = list[(i - 1 + list.length) % list.length], next = list[(i + 1) % list.length];
    var pres = D.filter(function (r) { return r.slug === w.slug; });
    var all = [w.cover].concat(w.imgs || []).filter(function (p, j, a) { return p && a.indexOf(p) === j; });
    var hero = all.length > 1 ? all : [w.cover, w.cover, w.cover];
    var vb = vids(w);
    return '<section class="wrap"><div class="inner"><div class="work-head"><div><a class="label" href="#oeuvres">← ' + t("back") + '</a><h1>' + esc(w.title) + '</h1><p class="type">' + L(w.type) + '</p></div><div class="tcbox"><div><span class="label">' + t("year") + '</span><strong>' + (w.yl || w.year) + '</strong></div>' + (w.dur ? '<div><span class="label">' + t("duration") + '</span><strong>' + tc(w.dur) + "</strong></div>" : "") + "</div></div>" +
      (vb ? '<div class="wvid">' + vb + "</div>" : "") +
      '<div class="work-body"><div class="prose">' + L(w.text) + (w.mfm ? '<div class="albums">' + window.MFM.map(albumCard).join("") + "</div>" : "") + '</div><aside class="aside"><div><div class="label">' + t(w.mfm ? "members" : "credits") + '</div><div class="credits">' + L(w.credits) + "</div></div>" +
      (w.album ? '<a class="btn" href="' + w.album + '" target="_blank" rel="noopener">♪ ' + t(w.mfm ? "listenAll" : "listen") + "</a>" : "") +
      (pres.length ? '<div><div class="label">' + t("presentations") + '</div><ul class="pres">' + pres.slice(0, 14).map(function (r) { return '<li><span class="d">' + dateLabel(r) + " " + r.y + "</span><span>" + trEN(r.detail || r.title) + "</span></li>"; }).join("") + "</ul>" + (pres.length > 14 ? '<p style="margin-top:10px">' + link("dates", t("allDates") + " →", "mono") + "</p>" : "") + "</div>" : "") +
      "</aside></div>" +
      (w.mfm ? '<h2 class="mfmq">' + t("reviews") + "</h2>" + quotes(window.MFM_QUOTES) :
      (all.length ? '<div class="plates">' + all.map(function (p, j) { return '<figure>' + nat(p, w.title + " " + (j + 1)) + "</figure>"; }).join("") + "</div>" : "")) +
      (w.photo ? '<p class="photo-by">' + t("photos") + " : " + esc(w.photo) + "</p>" : "") +
      '<nav class="pager" aria-label="' + t("works") + '"><a href="#' + prev.slug + '"><span class="label">← ' + t("prev") + '</span><span class="ti">' + esc(prev.title) + '</span></a><a href="#' + next.slug + '"><span class="label">' + t("nextW") + ' →</span><span class="ti">' + esc(next.title) + "</span></a></nav></div></section>";
  }
  function ribbon(seed) {
    var list = sorted(), out = [], k = hsh(seed || "x");
    for (var j = 0; j < 9; j++) out.push(list[(k + j * 7) % list.length]);
    return '<div class="ribbon" aria-hidden="true">' + out.map(function (w, j) { return band(w, null, j, " thin"); }).join("") + "</div>";
  }
  function decorate(r, w) {
    var kind = w ? "is-work" : (!r || !ROUTES[r] ? "is-home" : "is-page");
    document.body.classList.remove("is-home", "is-work", "is-page");
    document.body.classList.add(kind);
    document.body.classList.toggle("t-dark", !!w || ["oeuvres", "vj", "albums", "vj-albums"].indexOf(r) > -1);
    document.body.classList.toggle("t-blue", r === "bio");
    if (kind === "is-page") { var app = document.getElementById("app"); app.insertAdjacentHTML("afterbegin", ribbon(r)); }
    var up = upcoming()[0], nx = document.getElementById("menu-next");
    if (nx) nx.innerHTML = up ? '<span class="label">' + t("next") + "</span><span>" + dateLabel(up) + " " + up.y + "</span><span>" + trEN(up.title) + "</span>" : "";
    var mv = document.getElementById("motion");
    if (mv) mv.textContent = t(document.documentElement.classList.contains("still") ? "motionOff" : "motionOn");
    closeMenu();
  }
  function closeMenu() { var m = document.getElementById("menu"), b = document.getElementById("menu-btn"); if (m) m.hidden = true; if (b) b.setAttribute("aria-expanded", "false"); document.body.classList.remove("menu-open"); }
  try { if (localStorage.getItem("mb-still") === "1") document.documentElement.classList.add("still"); } catch (e) {}
  document.addEventListener("click", function (e) {
    if (e.target.closest("#menu-btn")) { var m = document.getElementById("menu"), open = m.hidden; m.hidden = !open; e.target.closest("#menu-btn").setAttribute("aria-expanded", String(open)); document.body.classList.toggle("menu-open", open); return; }
    if (e.target.closest("#motion")) { var still = document.documentElement.classList.toggle("still"); try { localStorage.setItem("mb-still", still ? "1" : "0"); } catch (x) {} e.target.closest("#motion").textContent = t(still ? "motionOff" : "motionOn"); }
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
  document.addEventListener("click", function (e) { if (e.target.closest("#menu a")) closeMenu(); });
  function showCap(b) {
    var fc = document.getElementById("fieldcap"); if (!fc) return;
    if (!b) { fc.innerHTML = '<span class="mt">' + esc(fc.dataset.d) + "</span>"; return; }
    var c = b.querySelector(".cap"); if (c) fc.innerHTML = c.innerHTML;
  }
  document.addEventListener("mouseover", function (e) { var f = e.target.closest && e.target.closest(".frow"); document.querySelectorAll(".frow.on").forEach(function (x) { if (x !== f) x.classList.remove("on"); }); if (f) f.classList.add("on"); });
  document.addEventListener("mouseleave", function () { document.querySelectorAll(".frow.on").forEach(function (x) { x.classList.remove("on"); }); });
  ["mouseover", "focusin"].forEach(function (ev) { document.addEventListener(ev, function (e) { var b = e.target.closest && e.target.closest(".field .band"); if (b) showCap(b); }); });
  ["mouseout", "focusout"].forEach(function (ev) { document.addEventListener(ev, function (e) { var b = e.target.closest && e.target.closest(".field .band"); if (b && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(".field"))) showCap(null); }); });

  /* ---------- Routeur ---------- */
  var ROUTES = { "": vHome, oeuvres: vWorks, vj: vVJ, albums: vAlbums, "recherche-creation": vResearch, dates: vDates, bio: vBio, presse: vPresse, contact: vContact };
  var RC = [["rc-projets", "rProjects"], ["rc-enseignement", "rTeaching"], ["rc-stage", "rForget"], ["rc-publications", "rPubs"], ["rc-conferences", "rTalks"]];
  var NAV = [["oeuvres", "works"], ["recherche-creation", "research"], ["dates", "dates"], ["bio", "bio"], ["presse", "press"], ["contact", "contact"]];
  function current() { var h = (location.hash || "").replace(/^#/, ""); if (h === "vj-albums") return "vj"; if (h === "recherche" || /^rc-/.test(h)) return "recherche-creation"; if (OLD[h]) return OLD[h]; return h; }
  function render(keepScroll) {
    var r = current(), app = document.getElementById("app"), w = BY[r];
    var view = w ? function () { return vWork(w); } : (ROUTES[r] || vHome);
    app.innerHTML = view();
    decorate(r, w);
    document.documentElement.lang = state.lang;
    document.title = (w ? w.title + " · " : (r === "vj" ? "VJ · " : r === "albums" ? t("albums") + " · " : ROUTES[r] && r ? t(NAV.filter(function (n) { return n[0] === r; })[0][1]) + " · " : "")) + "Myriam Boucher";
    document.getElementById("nav").innerHTML = NAV.map(function (n) { var on = r === n[0] || (n[0] === "oeuvres" && (w || r === "vj" || r === "albums")); var a = '<a href="#' + n[0] + '"' + (on ? ' aria-current="page"' : "") + ">" + t(n[1]) + "</a>"; if (n[0] === "oeuvres") return '<span class="dd">' + a + '<span class="sub"><a href="#albums">' + t("albums") + "</a></span></span>"; return n[0] === "recherche-creation" ? '<span class="dd">' + a + '<span class="sub">' + RC.map(function (x) { return '<a href="#' + x[0] + '">' + t(x[1]) + "</a>"; }).join("") + "</span></span>" : a; }).join("");
    ["fr", "en"].forEach(function (l) { document.getElementById("lang-" + l).setAttribute("aria-pressed", state.lang === l); });
    document.getElementById("foot").innerHTML = '<span>© ' + new Date().getFullYear() + " Myriam Boucher</span><nav>" + NAV.map(function (n) { return '<a href="#' + n[0] + '">' + t(n[1]) + "</a>"; }).join("") + '</nav><span style="width:100%;font-size:var(--s1)">' + t("rights") + "</span>";
    if (!keepScroll) { var hid = location.hash.slice(1); if (hid === "vj-albums" || /^rc-/.test(hid)) { var el = document.getElementById(hid); if (el) el.scrollIntoView(); else window.scrollTo(0, 0); } else window.scrollTo(0, 0); var ae = document.activeElement; if (ae && ae.closest && ae.closest(".dd")) ae.blur(); }
  }
  window.addEventListener("hashchange", function () { render(false); });

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-lang]");
    if (b) { state.lang = b.dataset.lang; try { localStorage.setItem("mb-lang", state.lang); } catch (x) {} render(true); return; }
    var g = e.target.closest(".tab[data-grp]");
    if (g) { state.grp = g.dataset.grp; if (/^#(vj|albums)/.test(location.hash)) { try { history.replaceState(null, "", "#oeuvres"); } catch (x) { location.hash = "#oeuvres"; } } var y0 = window.scrollY; render(true); window.scrollTo(0, y0); return; }
    var c = e.target.closest(".chip[data-cat]");
    if (c) { state.cat = c.dataset.cat; var y = window.scrollY; render(true); window.scrollTo(0, y); return; }
    var d = e.target.closest(".chip[data-dk]");
    if (d) { state.dk = d.dataset.dk; var y2 = window.scrollY; render(true); window.scrollTo(0, y2); return; }
    var vp = e.target.closest(".vposter[data-embed]");
    if (vp) { e.preventDefault(); var f = document.createElement("iframe"); f.src = vp.dataset.embed; f.allow = "autoplay; fullscreen; picture-in-picture"; f.allowFullscreen = true; f.title = document.title; vp.replaceWith(f); return; }
    if (e.target.closest("#show")) { var m = document.getElementById("mail"); m.textContent = mail(); m.hidden = false; e.target.closest("#show").hidden = true; document.getElementById("copy").hidden = false; return; }
    if (e.target.closest("#copy")) {
      var out = document.getElementById("copied");
      function sel() { var rg = document.createRange(); rg.selectNodeContents(document.getElementById("mail")); var s = getSelection(); s.removeAllRanges(); s.addRange(rg); }
      try { navigator.clipboard.writeText(mail()).then(function () { out.textContent = t("copied"); }, function () { sel(); }); } catch (x) { sel(); }
    }
  });

  render(false);
})();
