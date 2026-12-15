(function () {
  "use strict";
  var W = window.WORKS, D = window.DATES, C = window.CONFIG, R = window.RESEARCH, V = window.VIDEOS || {};
  var BY = {}; W.forEach(function (w) { BY[w.slug] = w; });
  var OLD = {}; W.forEach(function (w) { if (w.old) OLD[w.old] = w.slug; });

  /* ---------- Langue ---------- */
  var T = {
    fr: {
      works: "Œuvres", vj: "VJ", research: "Recherche-création", dates: "Dates", bio: "Bio", press: "Presse", read: "Lire l’article", clip: "Coupure", pressIntro: "Articles, critiques et entrevues, du plus récent au plus ancien.", reviews: "Critiques", contact: "Contact",
      role: "Compositrice sonore et visuelle<br>Professeure en musiques numériques",
      next: "Prochaine date", noNext: "Aucune date annoncée pour l’instant.", allDates: "Toutes les dates",
      selection: "Sélection", seeAll: "Voir toutes les œuvres", index: "Œuvres", gAv: "Musique, vidéo et performance audiovisuelle", gEns: "Musique et vidéo pour ensemble/interprète", gAll: "Toutes, en liste", gMfm: "Music for Money", mfmIntro: "Groupe montréalais de post-rock instrumental et de musique électronique, actif de 2007 à 2014.<br>Myriam Boucher (claviers, électronique), Pierre-Luc Lecours (guitare, électronique), Jérémie Jones (basse), Dominique Laguë (beatbox, 2007–2009) et François Girouard (batterie, 2010–2014).", tabs: "Types de projets",
      all: "Tout", perf: "Performance A/V", video: "Vidéomusique", install: "Installation", ensemble: "Ensemble & scène",
      other: "Autres pratiques", vjBlurb: "Visuels en direct pour la musique électronique, de la SAT à MUTEK Tokyo.",
      researchBlurb: "Professeure en musiques numériques à l’Université de Montréal, directrice du Laboratoire formes·ondes.",
      albumsBlurb: "Trois parutions sur Bandcamp, dont Marées et The Tuning of the Fields.",
      albums: "Albums", year: "Année", duration: "Durée", credits: "Crédits", presentations: "Présentations",
      listen: "Écouter l’album", back: "Index des œuvres", prev: "Précédente", nextW: "Suivante",
      worksIntro: "Ma pratique de composition musicale et visuelle se déploie dans la performance audiovisuelle, la musique électronique et contemporaine, le VJing et la création in situ. J’explore les relations entre le son, l’image et l’espace, en traitant les lieux comme des composantes actives de l’œuvre. La lumière, la matière des surfaces, l’écoute et la spatialisation sont au centre de l’expérience. Chaque performance s’adapte à son contexte et interroge comment le lieu, le corps et notre vécu façonnent notre façon de vivre la musique.",
      vjWith: "A notamment joué avec", photo: "Photo",
      rProjects: "Projets", rTeaching: "Enseignement", rPubs: "Publications", rTalks: "Conférences", rAff: "Affiliations", rForget: "Stage en écologie sonore",
      forthcoming: "À PARAÎTRE",
      datesIntro: "Présentations, performances, conférences et soirées VJ depuis 2015.",
      upcoming: "À venir", kWork: "Œuvre", kVj: "VJ", kTalk: "Conférence", kMfm: "Groupe", fWork: "Œuvres", fTalk: "Conférences & ateliers",
      events: "dates",
      bioTitle: "Bio", awards: "Prix", contactTitle: "Contact",
      contactIntro: "Hello world.",
      copy: "Copier l’adresse", show: "Afficher le courriel", copied: "Adresse copiée", based: "Basée à Montréal (Tiohtià:ke), Québec, Canada.",
      elsewhere: "Ailleurs", quoteBy: "à propos de son travail", minutes: "min", loop: "en boucle",
      rights: "Photos : © les photographes cités et Myriam Boucher.", noImg: "Image à venir", photos: "Photos",
      watch: "Regarder la vidéo", video: "vidéo", on: "sur", view: "Visionner", stills: "Images des œuvres"
    },
    en: {
      works: "Works", vj: "VJ", research: "Research-creation", dates: "Dates", bio: "Bio", press: "Press", read: "Read the article", clip: "Clipping", pressIntro: "Articles, reviews and interviews, newest first.", reviews: "Reviews", contact: "Contact",
      role: "Sound and visual composer<br>Professor of Digital Music",
      next: "Next date", noNext: "No upcoming dates announced yet.", allDates: "All dates",
      selection: "Selection", seeAll: "See all works", index: "Works", gAv: "Music, video and audiovisual performance", gEns: "Music and video for ensemble/performer", gAll: "All, as a list", gMfm: "Music for Money", mfmIntro: "Montréal band playing instrumental post-rock and electronic music, active from 2007 to 2014.<br>Myriam Boucher (keyboards, electronics), Pierre-Luc Lecours (guitar, electronics), Jérémie Jones (bass), Dominique Laguë (beatbox, 2007–2009) and François Girouard (drums, 2010–2014).", tabs: "Project types",
      all: "All", perf: "A/V performance", video: "Videomusic", install: "Installation", ensemble: "Ensemble & stage",
      other: "Other practices", vjBlurb: "Live visuals for electronic music, from the SAT to MUTEK Tokyo.",
      researchBlurb: "Professor of Digital Music at the Université de Montréal, director of the Laboratoire formes·ondes.",
      albumsBlurb: "Three releases on Bandcamp, including Marées and The Tuning of the Fields.",
      albums: "Albums", year: "Year", duration: "Duration", credits: "Credits", presentations: "Presentations",
      listen: "Listen to the album", back: "Index of works", prev: "Previous", nextW: "Next",
      worksIntro: "My practice as a musical and visual composer spans audiovisual performance, electronic and contemporary music, VJing and site-specific creation. I explore the relationships between sound, image and space, treating places as active components of the work. Light, the materiality of surfaces, listening and spatialization are central to the experience. Each performance adapts to its context and questions how place, the body and lived experience shape the way we experience music.",
      vjWith: "Has performed with, among others", photo: "Photo",
      rProjects: "Projects", rTeaching: "Teaching", rPubs: "Publications", rTalks: "Talks", rAff: "Affiliations", rForget: "Sound ecology workshop",
      forthcoming: "FORTHCOMING",
      datesIntro: "Presentations, performances, talks and VJ nights since 2015.",
      upcoming: "Upcoming", kWork: "Work", kVj: "VJ", kTalk: "Talk", kMfm: "Band", fWork: "Works", fTalk: "Talks & workshops",
      events: "dates",
      bioTitle: "Bio", awards: "Awards", contactTitle: "Contact",
      contactIntro: "Hello world.",
      copy: "Copy address", show: "Show email", copied: "Address copied", based: "Based in Montréal (Tiohtià:ke), Quebec, Canada.",
      elsewhere: "Elsewhere", quoteBy: "on her work", minutes: "min", loop: "loop",
      rights: "Photos: © the credited photographers and Myriam Boucher.", noImg: "Image coming", photos: "Photos",
      watch: "Watch the video", video: "video", on: "on", view: "Watch", stills: "Images of the works"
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
  function src(p, w) {
    if (!p) return "";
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
  var AV = ["les-formes-flottantes","marees","the-tuning-of-the-fields","lucioles","littoral","capturer-des-silences","recommencement","fragments-installation","fragments-performance","mirages","mutations","empty-spaces","phases","elements","vertiges","vagues","is-4-is-10","quadr","nuees","storm","sailor-boy-ii","kabir-kouba","state-of-mind","neige","cites"];
  function inGrp(w, g) { return g === "av" ? AV.indexOf(w.slug) >= 0 : (AV.indexOf(w.slug) < 0 || w.slug === "recommencement"); }
  function worksTabs() {
    var gs = [["av", "gAv"], ["ens", "gEns"], ["vj", "vj"], ["mfm", "gMfm"], ["all", "gAll"]];
    var tabs = '<div class="tabs" role="tablist" aria-label="' + t("tabs") + '">' + gs.map(function (g) {
      return '<button type="button" role="tab" class="tab" data-grp="' + g[0] + '" aria-selected="' + (state.grp === g[0]) + '">' + t(g[1]) + "</button>";
    }).join("") + "</div>";
    if (state.grp === "all") return tabs + '<div role="tabpanel">' + indexBlock() + "</div>";
    if (state.grp === "vj") return tabs + '<div role="tabpanel">' + vjBody() + "</div>";
    if (state.grp === "mfm") return tabs + '<div role="tabpanel"><p class="mfm">' + t("mfmIntro") + '</p><div class="albums">' + window.MFM.map(albumCard).join("") + '</div><h2 class="mfmq">' + t("reviews") + "</h2>" + quotes(window.MFM_QUOTES) + "</div>";
    return tabs + '<div role="tabpanel" class="feat">' + sorted().filter(function (w) { return inGrp(w, state.grp); }).map(card).join("") + "</div>";
  }
  function indexBlock() {
    var c = counts(), cats = ["all", "perf", "video", "install", "ensemble"];
    var list = sorted().filter(function (w) { return state.cat === "all" || w.cat === state.cat; });
    return '<div class="chips" role="group" aria-label="' + t("index") + '">' + cats.map(function (k) {
      return '<button type="button" class="chip" data-cat="' + k + '" aria-pressed="' + (state.cat === k) + '">' + (k !== "all" ? '<span class="dot c-' + k + '" style="width:7px;height:7px;border-radius:50%;display:inline-block"></span>' : "") + catName(k) + "</button>";
    }).join("") + '</div><ul class="idx">' + list.map(function (w) {
      return '<li><a href="#' + w.slug + '"><span class="yr">' + w.year + '</span><span class="ti"><span class="dot c-' + w.cat + '" aria-hidden="true"></span>' + esc(w.title) + '</span><span class="ty">' + L(w.type) + '</span><span class="du">' + tc(w.dur) + "</span></a></li>";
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
      '<div class="work-body"><div class="prose">' + L(w.text) + '</div><aside class="aside"><div><div class="label">' + t("credits") + '</div><div class="credits">' + L(w.credits) + "</div></div>" +
      (w.album ? '<a class="btn" href="' + w.album + '" target="_blank" rel="noopener">♪ ' + t("listen") + "</a>" : "") +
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
  function albumCard(a) { var o = a.url ? '<a class="card" href="' + a.url + '" target="_blank" rel="noopener">' : '<div class="card">'; return o + media(a.cover, a.title, "video", a.title) + '<div class="cap"><h3>' + esc(a.title) + '</h3><span class="tc">' + esc(a.label || a.year) + "</span></div>" + (a.url ? "</a>" : "</div>"); }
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
    function li(x) { return "<li><span class=\"t\">" + (x.url ? '<a href="' + x.url + '" target="_blank" rel="noopener">' + esc(x.t) + "</a>" : esc(x.t)) + '</span><span class="r">' + L(x.r || x.w) + '</span><span class="y">' + (x.y || "") + "</span></li>"; }
    return '<section class="phead wrap"><div class="inner"><span class="label">Université de Montréal · Laboratoire formes·ondes</span><h1 style="margin-top:12px">' + t("research") + "</h1><p>" + L(R.intro) + '</p><nav class="jump" aria-label="' + t("research") + '">' + RC.map(function (x) { return '<a href="#' + x[0] + '">' + t(x[1]) + "</a>"; }).join("") + "</nav></div></section>" +
      '<section class="wrap"><div class="inner">' +
      '<div class="cols" id="rc-projets"><h2>' + t("rProjects") + '</h2><ul class="list">' + R.projects.map(li).join("") + "</ul></div>" + strip(R.pics.projects) +
      '<div class="cols" id="rc-enseignement"><h2>' + t("rTeaching") + '</h2><ul class="list">' + R.teaching.filter(function (x) { return !x.forget; }).map(li).join("") + "</ul></div>" + pics(R.teaching.reduce(function (o, x) { return o.concat(x.img || []); }, []), "c5") +
      R.teaching.filter(function (x) { return x.forget; }).map(function (x) { return '<div class="cols" id="rc-stage"><h2>' + t("rForget") + '</h2><div style="display:grid;gap:14px"><span class="r" style="color:var(--mute);font-size:var(--s2)">' + L(x.w) + '</span><p style="margin:0;max-width:62ch">' + L(R.forget) + "</p></div></div>" + pics(R.pics.forget, "c6"); }).join("") +
      '<div class="cols" id="rc-publications"><h2>' + t("rPubs") + '</h2><ul class="list pubs">' + R.publications.map(function (p) { return '<li><span class="y">' + p.y + '</span><span class="c">' + p.c + (p.s ? '<span class="soon">' + t("forthcoming") + "</span>" : "") + "</span></li>"; }).join("") + "</ul></div>" + strip(R.pics.pubs, 4) +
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
      return '<div class="drow' + (when(r) >= now ? " up" : "") + '"><span class="dl">' + dateLabel(r) + '</span><span class="k ' + r.kind + '">' + k + '</span><span class="tx"><span class="tt">' + title + '</span>' + (r.detail ? ' <span class="dd">· ' + trEN(r.detail) + "</span>" : "") + "</span></div>";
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

  /* ---------- Routeur ---------- */
  var ROUTES = { "": vHome, oeuvres: vWorks, vj: vVJ, "recherche-creation": vResearch, dates: vDates, bio: vBio, presse: vPresse, contact: vContact };
  var RC = [["rc-projets", "rProjects"], ["rc-enseignement", "rTeaching"], ["rc-stage", "rForget"], ["rc-publications", "rPubs"], ["rc-conferences", "rTalks"]];
  var NAV = [["oeuvres", "works"], ["recherche-creation", "research"], ["dates", "dates"], ["bio", "bio"], ["presse", "press"], ["contact", "contact"]];
  function current() { var h = (location.hash || "").replace(/^#/, ""); if (h === "vj-albums") return "vj"; if (h === "recherche" || /^rc-/.test(h)) return "recherche-creation"; if (OLD[h]) return OLD[h]; return h; }
  function render(keepScroll) {
    var r = current(), app = document.getElementById("app"), w = BY[r];
    var view = w ? function () { return vWork(w); } : (ROUTES[r] || vHome);
    app.innerHTML = view();
    document.documentElement.lang = state.lang;
    document.title = (w ? w.title + " · " : (r === "vj" ? "VJ · " : ROUTES[r] && r ? t(NAV.filter(function (n) { return n[0] === r; })[0][1]) + " · " : "")) + "Myriam Boucher";
    document.getElementById("nav").innerHTML = NAV.map(function (n) { var on = r === n[0] || (n[0] === "oeuvres" && (w || r === "vj")); var a = '<a href="#' + n[0] + '"' + (on ? ' aria-current="page"' : "") + ">" + t(n[1]) + "</a>"; return n[0] === "recherche-creation" ? '<span class="dd">' + a + '<span class="sub">' + RC.map(function (x) { return '<a href="#' + x[0] + '">' + t(x[1]) + "</a>"; }).join("") + "</span></span>" : a; }).join("");
    ["fr", "en"].forEach(function (l) { document.getElementById("lang-" + l).setAttribute("aria-pressed", state.lang === l); });
    document.getElementById("foot").innerHTML = '<span>© ' + new Date().getFullYear() + " Myriam Boucher</span><nav>" + NAV.map(function (n) { return '<a href="#' + n[0] + '">' + t(n[1]) + "</a>"; }).join("") + '</nav><span style="width:100%;font-size:var(--s1)">' + t("rights") + "</span>";
    if (!keepScroll) { var hid = location.hash.slice(1); if (hid === "vj-albums" || /^rc-/.test(hid)) { var el = document.getElementById(hid); if (el) el.scrollIntoView(); else window.scrollTo(0, 0); } else window.scrollTo(0, 0); var ae = document.activeElement; if (ae && ae.closest && ae.closest(".dd")) ae.blur(); }
  }
  window.addEventListener("hashchange", function () { render(false); });

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-lang]");
    if (b) { state.lang = b.dataset.lang; try { localStorage.setItem("mb-lang", state.lang); } catch (x) {} render(true); return; }
    var g = e.target.closest(".tab[data-grp]");
    if (g) { state.grp = g.dataset.grp; if (/^#vj/.test(location.hash)) { try { history.replaceState(null, "", "#oeuvres"); } catch (x) { location.hash = "#oeuvres"; } } var y0 = window.scrollY; render(true); window.scrollTo(0, y0); return; }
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
