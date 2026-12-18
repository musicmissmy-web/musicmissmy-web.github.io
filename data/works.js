// Œuvres — chaque entrée génère sa propre page (#slug).
// cat : perf (performance A/V) · video (vidéomusique) · install (installation) · ensemble (ensemble & scène)
// img : chemins relatifs au CDN Squarespace (voir CONFIG.cdn) — ou fichiers locaux après téléchargement.
window.WORKS = [
{
  slug: "les-formes-flottantes", old: "lesformesflottantes", cat: "video", year: 2025, dur: "9:05",
  title: "Les formes flottantes",
  type: { fr: "Vidéomusique", en: "Videomusic" },
  
  cover: "img/les-formes-flottantes-1.webp", featured: true,
  imgs: ["img/les-formes-flottantes-2.webp", "img/les-formes-flottantes-3.webp", "img/les-formes-flottantes-4.webp"],
  text: {
    fr: "<p class='verse'>S'attarder aux objets lourds comme s’ils pouvaient flotter.<br>Chercher la poésie dans la géométrie du béton.<br>Bouger, danser dans l'inéluctable.</p>",
    en: "<p class='verse'>To show heavy objects as if they could float.<br>To find a poetic of geometry in concrete.<br>To move or dance within inescapability.</p>"
  },
  credits: { fr: "Musique et vidéo : Nicolas Bernier et Myriam Boucher", en: "Music and video: Nicolas Bernier and Myriam Boucher" }
},
{
  slug: "marees", cat: "perf", year: 2025, dur: "23:00",
  title: "Marées",
  type: { fr: "Performance audiovisuelle", en: "Audiovisual performance" },
  
  cover: "img/marees-1.webp", featured: true,
  imgs: ["img/marees-2.webp", "img/marees-3.webp", "img/marees-4.webp"],
  text: {
    fr: "<p><em>Marées</em> s’inspire du rythme des marées océaniques et des cycles de transformation et d’équilibre qui traversent nos écosystèmes. L’œuvre explore l’interconnexion profonde entre notre environnement et notre vie intérieure, et nous invite à ressentir la résonance qui fait partie intégrante de l’existence.</p>",
    en: "<p><em>Marées</em> draws inspiration from the rhythm of ocean tides, reflecting the cyclical patterns of change and balance that permeate our ecosystems. This composition explores the profound interconnection between our environment and our inner lives, inviting us to experience the resonance that is an intrinsic part of existence.</p>"
  },
  credits: { fr: "Musique et vidéo : Myriam Boucher<br>Création mondiale : BEAST FEaST, Birmingham (UK), 2 mai 2025", en: "Music and video: Myriam Boucher<br>World premiere: BEAST FEaST, Birmingham (UK), May 2, 2025" },
  album: "https://myriamboucher.bandcamp.com/album/mar-es"
},
{
  slug: "sur-ta-peau", old: "surtapeau", cat: "ensemble", year: 2025, dur: "9:00",
  title: "Sur ta peau",
  type: { fr: "Pièce pour l’Ensemble Modulaire", en: "Piece for Ensemble Modulaire" },
  
  cover: "img/sur-ta-peau-1.webp", featured: true,
  imgs: ["img/sur-ta-peau-2.webp", "img/sur-ta-peau-3.webp", "img/sur-ta-peau-4.webp"], photo: "Super Club Vidéo 12",
  text: {
    fr: "<p class='verse'>entre les sons...<br>je retiens mon souffle<br>la pensée la plus longue<br>immobiles<br>avec elle, puis silence<br>... il y a une sensible retenue des hauteurs<br>plus je m'éloigne, plus la beauté craque dans les ondes<br>résonner, encore<br>l'espace d'un moment<br>où le son n'a pas lieu.</p><p class='verse'>résonner, encore<br>entre les sons<br>je retiens mon souffle.</p><p class='small'>Pièce et note de programme librement inspirées du recueil <a href='https://www.editionsdupassage.com/poesie/un-degre-de-la-fugue/' target='_blank' rel='noopener'><em>Un degré de la fugue</em></a> de Francis Bastien.</p><p>L’Ensemble Modulaire se consacre à l’interprétation de musique électronique contemporaine sur synthétiseurs modulaires. Il est dirigé par Pierre-Luc Lecours.</p>",
    en: "<p>A piece for four modular synthesizers, freely inspired by Francis Bastien’s poetry collection <a href='https://www.editionsdupassage.com/poesie/un-degre-de-la-fugue/' target='_blank' rel='noopener'><em>Un degré de la fugue</em></a>. The program note, in French:</p><p class='verse'>entre les sons...<br>je retiens mon souffle<br>la pensée la plus longue<br>immobiles<br>avec elle, puis silence<br>... il y a une sensible retenue des hauteurs<br>plus je m'éloigne, plus la beauté craque dans les ondes<br>résonner, encore<br>l'espace d'un moment<br>où le son n'a pas lieu.</p><p>Ensemble Modulaire is dedicated to performing contemporary electronic music on modular synthesizers. It is directed by Pierre-Luc Lecours.</p>"
  },
  credits: { fr: "Interprètes : Daniel Áñez, Pierre-Luc Lecours, Maryse Legault, David Piazza<br>Création : live@CIRMMT, MMR, Montréal, 28 février 2025", en: "Performers: Daniel Áñez, Pierre-Luc Lecours, Maryse Legault, David Piazza<br>Premiere: live@CIRMMT, MMR, Montréal, February 28, 2025" }
},
{
  slug: "the-tuning-of-the-fields", cat: "perf", year: 2022, dur: "",
  title: "The Tuning of the Fields",
  type: { fr: "Performance audiovisuelle", en: "Audiovisual performance" },
  
  cover: "img/the-tuning-of-the-fields-1.webp",
  imgs: ["img/the-tuning-of-the-fields-2.webp", "img/the-tuning-of-the-fields-3.webp", "img/the-tuning-of-the-fields-4.webp", "img/the-tuning-of-the-fields-5.webp"], photo: "Caroline Campeau",
  text: {
    fr: "<p><em>The Tuning of the Fields</em> est une performance audiovisuelle cherchant à évoquer ces moments de solitude et d’émerveillement, et ce sentiment de temps suspendu qui nous habite à l’écoute du chant des grillons, les yeux fermés, la nuit, étendu dans un champ.</p>",
    en: "<p><em>The Tuning of the Fields</em> tends to evoke those moments of solitude and wonder, and that feeling of suspended time that inhabits us when listening to the song of the crickets, eyes closed, at night, lying in a field.</p>"
  },
  credits: { fr: "Musique et vidéo : Myriam Boucher<br>Présentée notamment à Akousma (Montréal), GAS Festival (Göteborg), Sound/Image (Londres), Visiones Sonoras (Morelia) et Punto y Raya (Sofia)", en: "Music and video: Myriam Boucher<br>Presented at Akousma (Montréal), GAS Festival (Göteborg), Sound/Image (London), Visiones Sonoras (Morelia) and Punto y Raya (Sofia), among others" },
  album: "https://myriamboucher.bandcamp.com/album/the-tuning-of-the-fields"
},
{
  slug: "lucioles", old: "lucioles-1", cat: "install", year: 2022, dur: "8:00",
  title: "Lucioles",
  type: { fr: "Installation audiovisuelle pour 3 écrans", en: "Audiovisual installation for 3 screens" },
  
  cover: "img/lucioles-1.webp", featured: true,
  imgs: ["img/lucioles-2.webp", "img/lucioles-3.webp", "img/lucioles-4.webp", "img/lucioles-5.webp"],
  text: {
    fr: "<p><em>Lucioles</em> est une installation audiovisuelle qui explore l’émerveillement et la magie d’un paysage nocturne animé de ces insectes lumineux communément appelés « mouches à feu ». L’œuvre propose une expérience composée de reflets, de lumières et d’arcs-en-ciel créés à l’aide de différents matériaux, de lumières et d’écrans.</p><p>Une commande des Grands Feux de Gatineau. Durée : 8 minutes en boucle.</p>",
    en: "<p><em>Lucioles</em> is an audiovisual installation exploring the wonder and magic of a night landscape alive with fireflies. The work offers an experience made of reflections, lights and rainbows, created with various materials, lights and screens.</p><p>Commissioned by the Grands Feux de Gatineau. Duration: 8-minute loop.</p>"
  },
  credits: { fr: "Direction artistique, musique et vidéo : Myriam Boucher<br>Assistant vidéo, caméra : Tristan Alantar<br>Effets sonores, mixage audio : Pauline Patie<br>Mastering : Antoine Lussier<br>Production : Studio Mirari", en: "Artistic direction, music and video: Myriam Boucher<br>Video assistant, camera: Tristan Alantar<br>Sound effects, mixing: Pauline Patie<br>Mastering: Antoine Lussier<br>Production: Studio Mirari" }
},
{
  slug: "littoral", cat: "perf", year: 2021, dur: "30:00",
  title: "Littoral",
  type: { fr: "Performance audiovisuelle", en: "Audiovisual performance" },
  
  cover: "img/littoral-1.webp", featured: true,
  imgs: ["img/littoral-2.webp", "img/littoral-3.webp", "img/littoral-4.webp"], photo: "Bruno Destombes",
  text: {
    fr: "<p class='lede'>Littoral : la zone du rivage comprise entre la marée haute et la marée basse.</p><p><em>Littoral</em> est une performance audiovisuelle alliant objets sculpturaux, son et lumière. Elle explore les concepts liés à l’élévation du niveau de la mer en incorporant des données scientifiques sur l’érosion côtière, l’expansion thermique, le compactage des sédiments et les effets accélérateurs du changement climatique. Fusionnant le virtuel et le réel, le physique et l’imaginaire, les deux artistes performent sur scène avec des objets, des enregistrements de terrain, des lumières, des lentilles et de l’eau, pour explorer la réfraction du son et de la lumière intégrée aux abstractions et aux manipulations numériques. La pièce explore les frontières et les bords en habitant les espaces intermédiaires.</p>",
    en: "<p class='lede'>Littoral: the shore zone between high tide and low tide points.</p><p><em>Littoral</em> is an audiovisual performance combining sculptural objects, sound and light. It explores concepts concerned with rising sea levels by incorporating scientific data around coastal erosion, thermal expansion, sediment compaction, and the accelerating effects of climate change. Fusing the virtual and the real, the physical and the imaginary, the two artists perform live with objects, field recordings, lights, lenses and water, to explore the refraction of sound and light integrated with digital abstractions and manipulations. The piece seeks to explore boundaries and edges by inhabiting the spaces in between.</p>"
  },
  credits: { fr: "Un projet de Myriam Boucher et Kathy Hinde<br>Une commande de MUTEK Montréal (CA) et Cryptic (Glasgow, UK)<br>Création mondiale : 24 août 2021, Cinquième salle de la Place des Arts, MUTEK Montréal<br>Avec le soutien du CALQ et du Conseil des arts du Canada", en: "A project by Myriam Boucher and Kathy Hinde<br>Commissioned by MUTEK Montréal (CA) and Cryptic (Glasgow, UK)<br>World premiere: August 24, 2021, Cinquième salle, Place des Arts, MUTEK Montréal<br>Supported by the CALQ and the Canada Council for the Arts" }
},
{
  slug: "capturer-des-silences", cat: "install", year: 2021, dur: "12:00",
  title: "Capturer des silences",
  type: { fr: "Conte audiovisuel, exposition", en: "Audiovisual tale, exhibition" },
  cover: "img/capturer-des-silences-1.webp", imgs: [],
  text: {
    fr: "<p>Au village d’autrefois, pendant que la jeune Mariette verse son ennui dans les pots de conserves de l’épicerie familiale, son voisin Victor chasse et collectionne des silences. Cet été-là, leur rencontre chargera leur mémoire du poids d’un regret qui hantera la forêt pour l’éternité. Jusqu’au jour où Victor viendra libérer le plus précieux des silences.</p><p>À écouter comme si vous étiez allongé·e dans l’herbe les yeux mi-clos, ce conte original d’Arleen Thibault, porté par un univers sonore de Robin Servant et une mise en images de Myriam Boucher, se veut une expérience sensorielle et poétique où vos images intérieures deviennent les maîtres d’œuvre du récit.</p><p>Pour la Maison de la littérature de Québec.</p>",
    en: "<p>In a village of long ago, while young Mariette pours her boredom into the preserve jars of the family grocery, her neighbour Victor hunts and collects silences. That summer, their meeting leaves them with a regret that will haunt the forest forever, until the day Victor sets free the most precious silence of all.</p><p>Meant to be heard as if lying in the grass with eyes half closed, this original tale by Arleen Thibault, carried by Robin Servant’s sound world and Myriam Boucher’s images, is a sensory and poetic experience in which the listener’s inner images shape the story.</p><p>For the Maison de la littérature de Québec.</p>"
  },
  credits: { fr: "Texte et voix : Arleen Thibault<br>Prise de son, conception sonore et musique : Robin Servant<br>Vidéo : Myriam Boucher<br>Avec le soutien de l’Entente de développement culturel de la Ville de Québec", en: "Text and voice: Arleen Thibault<br>Recording, sound design and music: Robin Servant<br>Video: Myriam Boucher<br>Supported by the Ville de Québec cultural development agreement" }
},
{
  slug: "recommencement", cat: "video", year: 2021, dur: "15:29",
  title: "Recommencement",
  type: { fr: "Vidéomusique pour saxophone", en: "Videomusic for saxophone" },
  cover: "img/recommencement-1.webp",
  imgs: ["img/recommencement-2.webp", "img/recommencement-3.webp", "img/recommencement-4.webp"],
  text: {
    fr: "<p class='verse'>Louve que j’aime<br><br>sous mon dos arqué<br>tu revêts un manteau de peau<br>une écorce<br>mon double insupportable<br><br>la violence tu en renifles<br>l’intimité<br>en échange de signes en blanc<br>continents friables<br>— Symon Henry</p><p>Une commande de l’Ensemble contemporain de Montréal (ECM+) pour le concert <em>L’Outre-Rêve</em>, basée sur le texte poétique et autobiographique <em>L’amour des oiseaux moches</em> du compositeur et poète Symon Henry.</p>",
    en: "<p>Commissioned by the Ensemble contemporain de Montréal (ECM+) for the concert <em>L’Outre-Rêve</em>, based on <em>L’amour des oiseaux moches</em>, a poetic and autobiographical text by composer and poet Symon Henry. An excerpt, in French:</p><p class='verse'>Louve que j’aime<br><br>sous mon dos arqué<br>tu revêts un manteau de peau<br>une écorce<br>mon double insupportable<br>— Symon Henry</p>"
  },
  credits: { fr: "Musique et vidéo : Myriam Boucher<br>Avec Geneviève D’Ortun (saxophone)<br>Création : 8 septembre 2021, Salle Pierre-Mercure, Montréal", en: "Music and video: Myriam Boucher<br>With Geneviève D’Ortun (saxophone)<br>Premiere: September 8, 2021, Salle Pierre-Mercure, Montréal" }
},
{
  slug: "fragments-installation", old: "fragments", cat: "install", year: 2021, dur: "12:00",
  title: "Fragments [installation]",
  type: { fr: "Installation audiovisuelle", en: "Audiovisual installation" },
  cover: "img/fragments-installation-1.webp",
  imgs: ["img/fragments-installation-2.webp", "img/fragments-installation-3.webp"],
  text: {
    fr: "<p><em>Fragments</em> est une installation audiovisuelle constituée de trois courts métrages. Le duo Myriam Boucher et Pierre-Luc Lecours a fragmenté des images et des sons captés sur le territoire québécois durant l’été 2020 afin de créer un voyage à travers différents sons et environnements.</p><ol class='parts'><li><strong>I.</strong> Chute d’Archambault au Lac-Supérieur et chute de Kabir Kouba à Wendake. Collage d’improvisations sur synthétiseurs.</li><li><strong>II.</strong> Feuilles d’arbres des Laurentides et nuages filmés à Montréal. Collage d’improvisations sur synthétiseurs.</li><li><strong>III.</strong> Chute d’Archambault et forêt de Tewkesbury. Synthétiseurs et guitare improvisée, enregistrement d’eau de la rivière Jacques-Cartier (en innu-aimun : akutakanitsh-uiash shipu ou kaishkuatetsh shipu ; en wyandot : Lahdaweoole).</li></ol>",
    en: "<p>The audiovisual installation <em>Fragments</em> is made of three short films. The duo Myriam Boucher and Pierre-Luc Lecours fragmented images and sounds captured on Quebec territory during the summer of 2020 to create a journey through different sounds and abstract visual environments.</p><ol class='parts'><li><strong>I.</strong> Archambault’s waterfall in Lac-Supérieur and Kabir Kouba’s waterfall in Wendake. Collage of improvised synthesizer performances.</li><li><strong>II.</strong> Tree leaves from the Laurentides and clouds filmed in Montréal. Collage of improvised synthesizer performances.</li><li><strong>III.</strong> Archambault’s waterfall and a forest in Tewkesbury. Improvised synthesizer and guitar, with water recordings from the Jacques-Cartier river (in Innu-aimun: akutakanitsh-uiash shipu or kaishkuatetsh shipu; in Wyandot: Lahdaweoole).</li></ol>"
  },
  credits: { fr: "Vidéo et musique : Myriam Boucher et Pierre-Luc Lecours<br>Avec le soutien du Conseil des arts du Canada", en: "Video and music: Myriam Boucher and Pierre-Luc Lecours<br>Supported by the Canada Council for the Arts" }
},
{
  slug: "fragments-performance", cat: "perf", year: 2021, dur: "30:00",
  title: "Fragments [performance]",
  type: { fr: "Performance audiovisuelle pour 3 écrans", en: "Audiovisual performance for 3 screens" },
  cover: "img/fragments-performance-1.webp",
  imgs: ["img/fragments-performance-2.webp", "img/fragments-performance-3.webp", "img/fragments-performance-4.webp"],
  text: {
    fr: "<p><em>Fragments</em> est une performance audiovisuelle de 30 minutes pour synthétiseurs, guitare électrique et trois écrans de projection. Le duo Myriam Boucher et Pierre-Luc Lecours a morcelé des images et des sons captés sur le territoire québécois durant l’été 2020 pour créer un parcours traversant différents paysages sonores et visuels abstraits. Une pièce contemplative et lumineuse, qui cherche à contrebalancer le climat anxiogène de l’époque.</p>",
    en: "<p><em>Fragments</em> is a 30-minute audiovisual performance for synthesizers, electric guitar and three projection screens. The duo Myriam Boucher and Pierre-Luc Lecours fragmented images and sounds captured on Quebec territory during the summer of 2020 to create a journey through different sound and abstract visual landscapes. A contemplative and luminous piece, which seeks to counterbalance an anxiety-provoking climate.</p>"
  },
  credits: { fr: "Musique et vidéo : Myriam Boucher et Pierre-Luc Lecours<br>Avec le soutien du Conseil des arts du Canada", en: "Music and video: Myriam Boucher and Pierre-Luc Lecours<br>Supported by the Canada Council for the Arts" }
},
{
  slug: "mirages", cat: "install", year: 2020, dur: "6:00",
  title: "Mirages",
  type: { fr: "Vidéomusique architecturale", en: "Architectural videomusic" },
  cover: "img/mirages-1.webp",
  imgs: ["img/mirages-2.webp", "img/mirages-3.webp"],
  text: {
    fr: "<p><em>Mirages</em> est une pièce qui s’installe dans l’espace public. Qui arrête le temps, un instant. Qui nous immerge dans un rêve et nous berce au son de la pluie.</p><p>Une commande du festival Lumifest en Cavale, en collaboration avec la Société des arts technologiques et la Ville de Longueuil.</p>",
    en: "<p><em>Mirages</em> settles into public space. It stops time for a moment, immerses us in a dream and lulls us with the sound of rain.</p><p>Commissioned by the Lumifest en Cavale festival, in collaboration with the Société des arts technologiques and the City of Longueuil.</p>"
  },
  credits: { fr: "Vidéo : Myriam Boucher<br>Musique : Pierre-Luc Lecours", en: "Video: Myriam Boucher<br>Music: Pierre-Luc Lecours" }
},
{
  slug: "mutations", cat: "perf", year: 2019, dur: "30:00",
  title: "Mutations",
  type: { fr: "Performance musique et lumière pour dôme", en: "Music and light performance for dome" },
  cover: "img/mutations-1.webp",
  imgs: ["img/mutations-2.webp", "img/mutations-3.webp", "img/mutations-4.webp", "img/mutations-5.webp", "img/mutations-6.webp"], photo: "Guillaume Bell",
  text: {
    fr: "<p><em>Mutations</em> est une performance audiovisuelle de Maxime Corbeil-Perron et Myriam Boucher. Alliant le virtuel et le réel, le physique et l’imaginaire, l’œuvre aborde l’état de transformation de la matière et des phénomènes physiques liés à la lumière. Les artistes proposent une expérience sensorielle qui se détache de la paroi du dôme pour mettre en scène la volumétrie d’un espace intangible et atmosphérique, construit dans les changements de couleurs et la fumée.</p>",
    en: "<p><em>Mutations</em> is an audiovisual performance by Maxime Corbeil-Perron and Myriam Boucher. Combining the virtual and the real, the physical and the imaginary, it addresses matter in transformation and the physical phenomena of light. The artists offer a sensory experience that detaches from the dome’s surface to stage the volume of an intangible, atmospheric space built from shifting colours and haze.</p>"
  },
  credits: { fr: "Musique, projections et lumières : Myriam Boucher et Maxime Corbeil-Perron<br>Résidence en immersion à la Satosphère de la Société des arts technologiques (SAT)", en: "Music, projections and lights: Myriam Boucher and Maxime Corbeil-Perron<br>Created in an immersive residency at the SAT’s Satosphère" }
},
{
  slug: "empty-spaces", cat: "video", year: 2019, dur: "24:00",
  title: "Empty Spaces",
  type: { fr: "Vidéomusique", en: "Videomusic" },
  cover: "img/empty-spaces-1.webp",
  imgs: ["img/empty-spaces-2.webp", "img/empty-spaces-3.webp", "img/empty-spaces-4.webp", "img/empty-spaces-5.webp"],
  text: {
    fr: "<p>La genèse d’<em>Empty Spaces</em> est le village où j’ai grandi : il concerne la source du désir de fuir et de s’échapper de la réalité. Structurée en onze segments vidéo, l’œuvre présente une dualité entre l’autre monde, fait de lieux imaginaires et oniriques survolés à vol d’oiseau, et le monde réel, fait de lieux vides et froids. Cette dualité se reflète dans la musique : synthétiseurs modulaires, aboiement de chien, tempêtes de neige, camion de déneigement, violon et tubes.</p>",
    en: "<p>The genesis of <em>Empty Spaces</em> is the village where I grew up; it concerns the source of the desire to run away, to escape from reality. Structured in eleven video segments, the work presents a duality between the other world, made of imaginary and dreamlike places seen as the crow flies, and the real world, made of empty and tough places. This duality also runs through the sound: harsh modular synthesizers and recordings of a dog barking, a snowstorm and a snow removal truck cohabit with a violin and tubes.</p>"
  },
  credits: { fr: "Musique et vidéo : Myriam Boucher<br>Avec Tommy Davis (tubes), David Ledoux (enregistrements, Asbestos), Pierre-Luc Lecours (drone et mixage), Marie Eve Loyez (caméra, Asbestos)<br>Une commande de Visible Bits, Audible Bytes (Leicester, UK)", en: "Music and video: Myriam Boucher<br>With Tommy Davis (tubes), David Ledoux (recordings, Asbestos), Pierre-Luc Lecours (drone camera and mixing), Marie Eve Loyez (camera, Asbestos)<br>Commissioned by Visible Bits, Audible Bytes (Leicester, UK)" }
},
{
  slug: "phases", cat: "perf", year: 2018, dur: "25:00",
  title: "Phases",
  type: { fr: "Performance audiovisuelle", en: "Audiovisual performance" },
  cover: "img/phases-1.webp",
  imgs: ["img/phases-2.webp", "img/phases-3.webp", "img/phases-4.webp", "img/phases-5.webp", "img/phases-6.webp", "img/phases-7.webp"],
  text: {
    fr: "<p><em>Phases</em> est une performance audiovisuelle qui utilise les trois phases de l’eau (liquide, solide et gazeuse) et explore notre relation à l’environnement qui nous entoure. Par des manipulations en direct, l’interprète compose une scène musicale et visuelle. La musique, faite de synthétiseurs, d’enregistrements extérieurs, de saxophones et de contrebasse, travaille les textures, le phasage, le déphasage et la répétition.</p>",
    en: "<p>The audiovisual performance <em>Phases</em> uses the three phases of water (solid, liquid and gas) to relate music and image. Through live manipulations, the performer composes a musical and visual scene that reveals our relationship with the natural world surrounding us.</p>"
  },
  credits: { fr: "Vidéo et musique : Myriam Boucher<br>Enregistrements : Jérémie Jones (contrebasse), Ida Toninato (saxophone baryton), Geneviève D’Ortun (saxophone)", en: "Video and music: Myriam Boucher<br>Recordings: Jérémie Jones (double bass), Ida Toninato (baritone saxophone), Geneviève D’Ortun (saxophone)" }
},
{
  slug: "elements", cat: "perf", year: 2018, dur: "30:00",
  title: "Éléments",
  type: { fr: "Performance audiovisuelle", en: "Audiovisual performance" },
  cover: "img/elements-1.webp", imgs: [],
  text: {
    fr: "<p>Le duo Myriam Boucher et Pierre-Luc Lecours s’appuie sur la relation sensible et cinétique que l’être humain entretient avec la nature, tout en explorant la représentation qu’il s’en fait. <em>Éléments</em> se déploie dans un dialogue audiovisuel en constante mutation, inspiré des mouvements, des comportements et de l’évolution de l’air, de l’eau, du feu et de la terre. Une œuvre poétique chargée d’un univers imaginaire abstrait, qui passe de la matière brute à son immatérialité.</p>",
    en: "<p>Myriam Boucher and Pierre-Luc Lecours explore the sensitive and kinetic relationship humans maintain with nature. <em>Elements</em> unfolds in an ever-changing audiovisual dialogue, inspired by the movements, behaviours and evolution of air, water, fire and earth. The two performers deliver a poetic work with an imaginary, abstract aesthetic, passing from representational to immaterial shapes, colours and forms.</p>"
  },
  credits: { fr: "Vidéo et musique : Myriam Boucher et Pierre-Luc Lecours<br>Avec le soutien du CALQ, de la Fondation SOCAN, du CMMAS (Mexique), du Château Éphémère (France) et de Recto Verso", en: "Video and music: Myriam Boucher and Pierre-Luc Lecours<br>Supported by the CALQ, the SOCAN Foundation, CMMAS (Mexico), Château Éphémère (France) and Recto Verso" }
},
{
  slug: "vertiges", cat: "video", year: 2018, dur: "8:12",
  title: "Vertiges",
  type: { fr: "Vidéomusique", en: "Videomusic" },
  cover: "img/vertiges-1.webp",
  imgs: ["img/vertiges-2.webp", "img/vertiges-3.webp", "img/vertiges-4.webp", "img/vertiges-5.webp"],
  text: {
    fr: "<p class='verse'>Entre-deux éphémère rempli d’oppositions et d’états limites. Un temps déréglé qui s’effrite, se dégonfle et glisse vers le vide. Sujets qui oscillent entre la vie et l’immobilité, au bord d’un abîme aspirant.</p>",
    en: "<p class='verse'>Ephemeral place filled with oppositions and limit states. An unruly time that crumbles, deflates and falls into the void. Subjects that oscillate between life and stillness, on the edge of an aspiring abyss.</p>"
  },
  credits: { fr: "Musique et vidéo : Myriam Boucher<br>Avec Renée Lamothe et Marilyne St-Sauveur<br>Mixage : Pierre-Luc Lecours", en: "Music and video: Myriam Boucher<br>With Renée Lamothe and Marilyne St-Sauveur<br>Mixing: Pierre-Luc Lecours" }
},
{
  slug: "vagues", cat: "video", year: 2017, dur: "15:00",
  title: "Vagues",
  type: { fr: "Vidéomusique", en: "Videomusic" },
  cover: "img/vagues-1.webp",
  imgs: ["img/vagues-2.webp", "img/vagues-3.webp", "img/vagues-4.webp"],
  text: {
    fr: "<p class='verse'>J’ai besoin de la mer car elle est ma leçon :<br>je ne sais si elle m’enseigne la musique ou la conscience :<br>je ne sais si elle est vague seule ou être profond<br>ou seulement voix rauque ou bien encore conjecture<br>éblouissante de navires et de poissons.<br>Le fait est que même endormi<br>par tel ou tel art magnétique je circule<br>dans l’université des vagues.<br>— La mer, Pablo Neruda</p>",
    en: "<p class='verse'>I need the sea because it teaches me,<br>I don’t know if I learn music or awareness,<br>if it’s a single wave or its vast existence,<br>or only its harsh voice or its shining<br>suggestion of fishes and ships.<br>The fact is that until I fall asleep,<br>in some magnetic way I move in<br>the university of the waves.<br>— The Sea, Pablo Neruda</p>"
  },
  credits: { fr: "Musique et vidéo : Myriam Boucher<br>Avec Geneviève D’Ortun (saxophones) et Jérémie Jones (contrebasse)<br>Enregistrements d’eau : David Ledoux", en: "Music and video: Myriam Boucher<br>With Geneviève D’Ortun (saxophones) and Jérémie Jones (double bass)<br>Water recordings: David Ledoux" }
},
{
  slug: "is-4-is-10", old: "1-is-4-is-10", cat: "perf", year: 2017, dur: "40:00",
  title: "/ is //// is //////////",
  type: { fr: "Concert audiovisuel pour dôme", en: "Audiovisual concert for dome" },
  cover: "img/1is4is10-1.webp", photo: "Bruno Destombes",
  imgs: [],
  text: {
    fr: "<p>Performance audiovisuelle combinant VJing, saxophone, voix, électronique et spatialisation, <em>/ is //// is //////////</em> explore les connexions entre les performeuses et le public en transformant en son les battements de cœur de dix membres de l’auditoire.</p>",
    en: "<p>An audiovisual performance combining VJing, saxophone, voice, electronics and spatialization, <em>/ is //// is //////////</em> explores the connections between performers and audience by turning the heartbeats of ten audience members into sound.</p>"
  },
  credits: { fr: "Musique : Jane Kin (Ida Toninato, saxophone et voix ; Ana Dall’Ara-Majek, électronique)<br>Création visuelle en direct : Myriam Boucher<br>Programmation et capteurs : Mailis G. Rodrigues<br>Avec le soutien du programme de création de la SAT", en: "Music: Jane Kin (Ida Toninato, saxophone and voice; Ana Dall’Ara-Majek, electronics)<br>Live visuals: Myriam Boucher<br>Programming and sensors: Mailis G. Rodrigues<br>Supported by the SAT creation program" }
},
{
  slug: "imaginary-landscape", cat: "perf", year: 2017, dur: "20:00",
  title: "Imaginary Landscape",
  type: { fr: "Performance audiovisuelle", en: "Audiovisual performance" },
  cover: "img/imaginary-landscape-1.webp", imgs: [],
  text: {
    fr: "<p><em>Imaginary Landscape</em> est une performance pour clarinette basse, gramophone, synthétiseur et vidéo. Le compositeur Pierre-Luc Lecours s’y intéresse au mélange des sonorités acoustiques et électroniques ; le gramophone sert à la fois à échantillonner des vinyles et à produire des sons percussifs avec son cornet de métal. Par la vidéo projetée directement sur les musiciens et sur différentes surfaces selon le lieu, Myriam Boucher crée de nouveaux espaces imaginaires en relation intime avec la musique. Le titre rend hommage à la série <em>Imaginary Landscape</em> de John Cage.</p>",
    en: "<p><em>Imaginary Landscape</em> is a performance for bass clarinet, gramophone, synthesizer and video. Composer Pierre-Luc Lecours explores the mix of acoustic and electronic sounds; the gramophone is used both to sample vinyl records and to produce percussive sounds with its metal horn. Through video projected directly onto the musicians and onto various surfaces depending on the venue, Myriam Boucher creates new imaginary spaces closely tied to the music. Named as a tribute to John Cage’s <em>Imaginary Landscape</em> series.</p>"
  },
  credits: { fr: "Musique : Pierre-Luc Lecours<br>Vidéo et scénographie : Myriam Boucher<br>Avec Pierre-Luc Lecours (gramophone, électronique) et Charlotte Layec (clarinette basse)", en: "Music: Pierre-Luc Lecours<br>Video and set design: Myriam Boucher<br>With Pierre-Luc Lecours (gramophone, electronics) and Charlotte Layec (bass clarinet)" }
},
{
  slug: "quadr", cat: "perf", year: 2016, dur: "25:00",
  title: "QUADr / Cycle",
  type: { fr: "Performance audiovisuelle pour 4 roues de vélo", en: "Audiovisual performance for 4 bicycle wheels" },
  cover: "img/quadr-1.webp",
  imgs: ["img/quadr-2.webp", "img/quadr-3.webp", "img/quadr-4.webp"], photo: "Maru Tzia",
  text: {
    fr: "<p><em>Cycle</em> est une pièce électroacoustique qui utilise des roues de vélo et explore les possibilités sonores et visuelles de leur manipulation, en clin d’œil aux readymades et à la <em>Roue de bicyclette</em> de Marcel Duchamp. Immergés dans des projections audioréactives, les musiciens jouent sur des roues modifiées qui produisent une grande variété de sons électroniques, des impacts graves aux harmonies de cordes frottées. Bruitage, synthétiseurs modulaires, tablette graphique et projections construisent un récit audiovisuel abstrait centré sur l’interaction entre les interprètes, dans une relation symbiotique entre le geste, le son, l’image et l’imagination.</p>",
    en: "<p><em>Cycle</em> is an electroacoustic piece that uses bike wheels and explores the sound and visual possibilities of their manipulation. Immersed in audio-reactive projections, the musicians play modified bicycle wheels that produce a wide range of electronic sounds, from deep impacts to bowed-string harmonies. Using foley, modular synthesizers, a graphics tablet and projections, they build an abstract audiovisual narrative focused on interaction between performers, in a symbiotic relationship between gesture, sound, image and imagination.</p>"
  },
  credits: { fr: "Musique : Alexis Langevin-Tétrault, Pierre-Luc Lecours, Myriam Boucher et Lucas Paris<br>Vidéo : Lucas Paris et Myriam Boucher", en: "Music: Alexis Langevin-Tétrault, Pierre-Luc Lecours, Myriam Boucher and Lucas Paris<br>Video: Lucas Paris and Myriam Boucher" }
},
{
  slug: "nuees", cat: "video", year: 2016, dur: "10:34",
  title: "Nuées",
  type: { fr: "Vidéomusique", en: "Videomusic" },
  cover: "img/nuees-1.webp",
  imgs: ["img/nuees-2.webp", "img/nuees-3.webp"],
  text: {
    fr: "<p>Cette vidéomusique a d’abord pris naissance dans l’idée du battement d’ailes. Les enregistrements ont été réalisés avec la saxophoniste baryton Ida Toninato dans un immense espace désert et réverbérant, la nuit. Les oiseaux ont été captés en plein vol.</p><p class='awards'>1er prix, JTTP Competition (CMMAS, 2017) · Prix du meilleur court métrage expérimental, LUFF (Lausanne, 2017) · Mention spéciale du jury, Vidéoformes (Clermont-Ferrand, 2017)</p>",
    en: "<p><em>Nuées</em> arose from the idea of flapping wings. The recordings were made with baritone saxophonist Ida Toninato in an immense, desert-like and reverberant space at night. The birds were recorded mid-flight.</p><p class='awards'>First Prize, JTTP Competition (CMMAS, 2017) · Best Experimental Short, LUFF (Lausanne, 2017) · Special Jury Mention, Vidéoformes (Clermont-Ferrand, 2017)</p>"
  },
  credits: { fr: "Musique et vidéo : Myriam Boucher<br>Avec Ida Toninato (saxophone baryton) et Hans Andia (enregistrements)", en: "Music and video: Myriam Boucher<br>With Ida Toninato (baritone saxophone) and Hans Andia (recordings)" }
},
{
  slug: "kabir-kouba", cat: "video", year: 2016, dur: "8:36",
  title: "Kabir Kouba",
  type: { fr: "Vidéomusique", en: "Videomusic" },
  cover: "img/kabir-kouba-1.webp",
  imgs: ["img/kabir-kouba-2.webp", "img/kabir-kouba-3.webp", "img/kabir-kouba-4.webp"],
  text: { fr: "<p class='verse'>Kabir Kouba, la rivière aux mille détours.</p>", en: "<p class='verse'>Kabir Kouba, the river of a thousand bends.</p>" },
  credits: { fr: "Musique et vidéo : Myriam Boucher", en: "Music and video: Myriam Boucher" }
},
{
  slug: "state-of-mind", cat: "video", year: 2016, dur: "7:24",
  title: "State of Mind",
  type: { fr: "Vidéomusique pour réalité virtuelle", en: "Videomusic for virtual reality" },
  cover: "img/state-of-mind-1.webp",
  imgs: ["img/state-of-mind-2.webp", "img/state-of-mind-3.webp", "img/state-of-mind-4.webp", "img/state-of-mind-5.webp", "img/state-of-mind-6.webp"],
  text: {
    fr: "<p><em>State of Mind</em> du collectif Fantazem explore en trois tableaux audiovisuels les émotions liées au besoin de liberté et aux difficultés de l’assouvir. L’œuvre exploite l’interaction entre l’image et le son ; sa construction narrative s’inspire de la mécanique des rêves.</p>",
    en: "<p><em>State of Mind</em> by Fantazem explores, in a triptych of audiovisual works, emotions linked to the need for freedom and the difficulty of satisfying it. The work makes the interaction between image and sound apparent, and its narrative construction is inspired by the mechanics of dreams.</p>"
  },
  credits: { fr: "Collectif Fantazem : Myriam Boucher (vidéo), Pierre-Luc Lecours (musique), Maximilien Simard-Poirier (son), Philippe Quinn (programmation)", en: "Fantazem: Myriam Boucher (video), Pierre-Luc Lecours (music), Maximilien Simard-Poirier (sound), Philippe Quinn (programming)" }
},
{
  slug: "storm", cat: "video", year: 2015, dur: "15:24",
  title: "Storm",
  type: { fr: "Vidéomusique", en: "Videomusic" },
  cover: "img/storm-1.webp",
  imgs: ["img/storm-2.webp", "img/storm-3.webp", "img/storm-4.webp"],
  text: {
    fr: "<p><em>Storm</em> explore sous forme de tableaux la thématique de la tempête. Chaque section offre la rupture d’états stables en émulant des comportements naturels dans un langage audiovisuel à la fois abstrait, expressif et poétique.</p>",
    en: "<p><em>Storm</em> explores sound and image interactions in a series of scenes like moving paintings. It is inspired by natural storm behaviours, translated into an audiovisual language that is abstract, expressive and poetic.</p>"
  },
  credits: { fr: "Vidéo : Myriam Boucher<br>Musique : Pierre-Luc Lecours", en: "Video: Myriam Boucher<br>Music: Pierre-Luc Lecours" }
},
{
  slug: "neige", cat: "video", year: 2015, dur: "10:25",
  title: "Neige",
  type: { fr: "Vidéomusique", en: "Videomusic" },
  cover: "img/neige-1.webp",
  imgs: ["img/neige-2.webp", "img/neige-3.webp", "img/neige-4.webp"],
  text: {
    fr: "<p>Illustration d’une nature figée inspirée de mon hiver, créée à partir d’observations sur un paysage dont les seuls mouvements proviennent des flocons de neige et du vent. Physicalité hivernale à la fois pure et chaotique.</p>",
    en: "<p>An illustration of a frozen nature inspired by my winter, created from observations of a landscape whose only movements come from snowflakes and wind. Winter physicality, both pure and chaotic.</p>"
  },
  credits: { fr: "Musique et vidéo : Myriam Boucher", en: "Music and video: Myriam Boucher" }
},
{
  slug: "cites", cat: "video", year: 2015, dur: "10:34",
  title: "Cités",
  type: { fr: "Vidéomusique", en: "Videomusic" },
  cover: "img/cites-1.webp",
  imgs: ["img/cites-2.webp", "img/cites-3.webp", "img/cites-4.webp"],
  text: {
    fr: "<p class='verse'>Des cités matérielles aux cités numériques.<br>le monde s’inverse<br>l’espace habité meurt et renaît ruine ou poussière<br>peu importe<br>la trace n’a de résonance en nous qu’un bruit qui perdure<br>Cités perdues. Cités nouvelles.</p><p class='awards'>3e prix, concours de musique électroacoustique des JIM (2015) · 4e prix, JTTP Competition, Kontakte (Berlin, 2015)</p>",
    en: "<p class='verse'>Material to digital cities. the world is reversed<br>inhabited space dies and reborn ruin or dust<br>no matter<br>trace has resonance in us a noise that lasts</p><p class='awards'>Third Prize, JIM electroacoustic music competition (2015) · Fourth Prize, JTTP Competition, Kontakte (Berlin, 2015)</p>"
  },
  credits: { fr: "Musique et vidéo : Myriam Boucher", en: "Music and video: Myriam Boucher" }
},
{
  slug: "sailor-boy-ii", cat: "video", year: 2014, dur: "15:00",
  title: "Sailor Boy II",
  type: { fr: "Vidéomusique", en: "Videomusic" },
  cover: "img/sailor-boy-ii-1.webp",
  imgs: ["img/sailor-boy-ii-2.webp", "img/sailor-boy-ii-3.webp", "img/sailor-boy-ii-4.webp"],
  text: { fr: "<p>La bande sonore imaginaire d’un garçon traversant l’océan Atlantique sur un bateau en 1952.</p>", en: "<p>An imaginary soundtrack of a boy crossing the Atlantic Ocean on a ship in 1952.</p>" },
  credits: { fr: "Vidéo : Myriam Boucher<br>Musique : Noordwiijk", en: "Video: Myriam Boucher<br>Music: Noordwiijk" }
},
{
  slug: "desert-blanc", old: "desertblanc", cat: "ensemble", year: 2023, dur: "13:20",
  title: "Désert blanc",
  type: { fr: "Flûte, alto, harpe et électronique", en: "Flute, viola, harp and electronics" },
  cover: "img/desert-blanc-1.webp", featured: true,
  imgs: ["img/desert-blanc-2.webp", "img/desert-blanc-3.webp"],
  text: {
    fr: "<p><em>Désert blanc</em> est une composition pour Projet Iso (flûte, harpe et alto) qui saisit l’essence d’un paysage vaste et désolé. La pièce invite à un voyage introspectif, entre résonance d’un environnement austère et étendu et notre monde intérieur.</p><p>J’ai cherché à dépeindre des moments d’immobilité et de clarté, mais aussi la rudesse et la solitude de l’étendue désertique de la Death Valley, visitée juste avant d’entreprendre la composition. Les sonorités aériennes de la flûte, les résonances de la harpe et la voix de l’alto s’entrelacent et se répondent, créant un paysage sonore où chaque intervention fait écho à cette beauté profonde et complexe.</p>",
    en: "<p><em>Désert blanc</em> is a composition for Project ISO (flute, harp and viola) that captures the essence of a vast and desolate landscape. The piece invites the listener on an introspective journey, evoking the resonance between an austere, expansive environment and our inner world.</p><p>I sought to depict moments of stillness and clarity, as well as the harshness and solitude of Death Valley, which I visited just before beginning the composition. The airy tones of the flute, the resonances of the harp and the voice of the viola intertwine and respond to each other, creating a sonic landscape where each intervention echoes this profound and complex beauty.</p>"
  },
  credits: { fr: "Composition et électronique : Myriam Boucher<br>Projet Iso : Jeffrey Stonehouse (flûtes), Scott Chancey (alto), Robin Best (harpe)<br>Paru sur l’album <a href='https://redshiftmusicsociety.bandcamp.com/album/distorted-visions' target='_blank' rel='noopener'><em>Distorted Visions</em></a>, Redshift Music (Vancouver), 1er novembre 2024", en: "Composition and electronics: Myriam Boucher<br>Project ISO: Jeffrey Stonehouse (flutes), Scott Chancey (viola), Robin Best (harp)<br>Released on <a href='https://redshiftmusicsociety.bandcamp.com/album/distorted-visions' target='_blank' rel='noopener'><em>Distorted Visions</em></a>, Redshift Music (Vancouver), November 1, 2024" }
},
{
  slug: "flore-temporelle", cat: "ensemble", year: 2024, dur: "50:00",
  title: "Flore temporelle",
  type: { fr: "Concert pour quintette à anches", en: "Concert for reed quintet" },
  cover: "img/flore-temporelle-12.webp", featured: true,
  imgs: ["img/flore-temporelle-1.webp","img/flore-temporelle-2.webp","img/flore-temporelle-3.webp","img/flore-temporelle-4.webp","img/flore-temporelle-5.webp","img/flore-temporelle-6.webp","img/flore-temporelle-7.webp","img/flore-temporelle-8.webp","img/flore-temporelle-9.webp","img/flore-temporelle-10.webp","img/flore-temporelle-11.webp"],
  text: {
    fr: "<p><em>Flore temporelle</em> est une expérience immersive proposée par Thomas Gauthier-Lang, directeur artistique de l’ensemble 5ilience. Concert de musique instrumentale, projections vidéo, mouvement et lumière, il allie des créations de Florence Tremblay et Salomé Perli à des œuvres du répertoire d’Uğurcan Öztekin, Janco Verduin, Erik DeLuca, Theresa Wong et Arvo Pärt.</p><p>Produit en collaboration avec le Groupe Le Vivier.</p>",
    en: "<p><em>Flore temporelle</em> is an immersive experience conceived by Thomas Gauthier-Lang, artistic director of the 5ilience ensemble. A concert of instrumental music, video projection, movement and light, it pairs new works by Florence Tremblay and Salomé Perli with repertoire by Uğurcan Öztekin, Janco Verduin, Erik DeLuca, Theresa Wong and Arvo Pärt.</p><p>Produced in collaboration with Groupe Le Vivier.</p>"
  },
  credits: { fr: "Lumière, vidéo et mise en scène : Myriam Boucher et Tristan Alantar<br>Chorégraphie et mise en scène : Stefania Skoryna<br>Avec l’ensemble 5ilience", en: "Light, video and staging: Myriam Boucher and Tristan Alantar<br>Choreography and staging: Stefania Skoryna<br>With the 5ilience ensemble" }
},
{
  slug: "birds-dream", old: "birdsdream", cat: "ensemble", year: 2024, dur: "8:00",
  title: "Bird’s Dream",
  type: { fr: "Violon métis, alto et électronique", en: "Métis violin, viola and electronics" },
  cover: "img/birds-dream-1.webp", featured: true,
  imgs: ["img/birds-dream-2.webp", "img/birds-dream-3.webp"], photo: "Dahlia Katz",
  text: {
    fr: "<p><em>Bird’s Dream</em> explore le dialogue complexe entre nos pensées, nos souvenirs et ce qui nous entoure. Inspirée de la nature éthérée et changeante de la conscience, cette pièce pour violon métis, alto et électronique plonge dans l’introspection et la nostalgie.</p><p>Comme son titre le suggère, l’œuvre évoque le vol, la liberté et l’immensité du ciel. Les phrases mélodiques font écho au battement d’ailes et au balancement des branches dans le vent ; la musique se déploie comme un rêve, brouillant la frontière entre réalité et imaginaire. Des moments de calme côtoient de subtiles poussées d’énergie, à l’image du flux et du reflux de nos pensées.</p>",
    en: "<p><em>Bird’s Dream</em> is a musical exploration of the intricate dialogue between our thoughts, memories and surroundings. Inspired by the ethereal, ever-shifting nature of human consciousness, this piece for solo Métis violin, viola and electronics delves into introspection and nostalgia.</p><p>As the title suggests, it conjures flight, freedom and the vast expanse of the sky. Melodic phrases echo the fluttering of wings and the sway of branches in the wind; the music unfolds like a dream, blurring the lines between reality and imagination. Moments of tranquility meet subtle bursts of energy, mirroring the ebb and flow of our thoughts.</p>"
  },
  credits: { fr: "Violon métis et alto : Alyssa Delbaere-Sawchuk<br>Une commande de New Music Concerts (Toronto)", en: "Métis violin and viola: Alyssa Delbaere-Sawchuk<br>Commissioned by New Music Concerts (Toronto)" }
},
{
  slug: "data-scape", old: "datascape", cat: "ensemble", year: 2022, dur: "17:00",
  title: "data_scape",
  type: { fr: "Deux saxophones, objets et vidéo", en: "Two saxophones, objects and video" },
  cover: "img/data-scape-1.webp", imgs: [],
  text: {
    fr: "<p><em>data_scape</em> repose sur l’idée de réaffecter des données numériques. Des fichiers bruts (un texte, une image) sont d’abord sonifiés : divers logiciels associent leur structure aux paramètres de base du son. Ces fichiers sonores deviennent les briques d’un paysage sonore numérique, lui-même transformé par conversion audio-MIDI et quantification ; certains éléments deviennent des portées de notation ouverte que les musiciens interprètent en temps réel.</p><p>Dans un dernier geste de réaffectation, la structure de l’ensemble est appliquée à des paramètres visuels par Myriam Boucher. La vidéo, présentée avec la performance, offre une autre expression de ces données recyclées et intimement liées.</p>",
    en: "<p><em>data_scape</em> is built around the idea of repurposing digital data. Raw data files (a text, an image) are first sonified: software maps their structure onto basic parameters of sound. These sound files become building blocks of a digital soundscape, itself transformed through audio-to-MIDI conversion and quantization; some elements become staves of open notation that the musicians interpret in real time.</p><p>In a last act of repurposing, the structure of the whole sonic array is applied to visual parameters by video artist Myriam Boucher. The video, presented with the performance, offers yet another expression of recycled, integrally linked data.</p>"
  },
  credits: { fr: "Composition : Gordon Fitzell<br>Conception vidéo : Myriam Boucher<br>Pour le duo D’Entre-Deux : Tommy Davis et Nick Zoulek<br>Une commande du duo D’Entre-Deux, avec le soutien du Conseil des arts du Canada", en: "Composition: Gordon Fitzell<br>Video design: Myriam Boucher<br>For Duo d’Entre-Deux: Tommy Davis and Nick Zoulek<br>Commissioned by Duo d’Entre-Deux with support from the Canada Council for the Arts" }
},
{
  slug: "pulse", cat: "ensemble", year: 2022, dur: "12:00",
  title: "Pulse",
  type: { fr: "Orgue de sirènes et électronique", en: "Siren organ and electronics" },
  cover: "img/pulse-1.webp", imgs: [],
  text: {
    fr: "<p class='lede'>Pulse (déf.) : une vibration unique ou une brève impulsion de son, de courant électrique, de lumière ou d’une autre onde.</p><p>Une pièce pour l’orgue de sirènes de Jean-François Laporte. <a href='https://totemcontemporain.com/fr/totem-numerique/totem-electrique/pulse' target='_blank' rel='noopener'>Voir la captation sur Totem Contemporain</a>.</p>",
    en: "<p class='lede'>Pulse (def.): a single vibration or short burst of sound, electric current, light, or other wave.</p><p>A piece for Jean-François Laporte’s siren organ. <a href='https://totemcontemporain.com/fr/totem-numerique/totem-electrique/pulse' target='_blank' rel='noopener'>Watch it on Totem Contemporain</a>.</p>"
  },
  credits: { fr: "Musique : Myriam Boucher<br>Interprétation : Jean-François Laporte<br>Une commande de Totem Électrique", en: "Music: Myriam Boucher<br>Performer: Jean-François Laporte<br>Commissioned by Totem Électrique" }
},
{
  slug: "firmament", cat: "ensemble", year: 2022, dur: "11:50",
  title: "Firmament",
  type: { fr: "Vidéomusique pour 2 marimbas, xylophone, batterie et électronique", en: "Videomusic for 2 marimbas, xylophone, drums and electronics" },
  cover: "img/firmament-1.webp",
  imgs: ["img/firmament-2.webp", "img/firmament-3.webp", "img/firmament-4.webp"],
  text: {
    fr: "<p class='verse'>Les étoiles sont nos ancêtres. Ce sont elles qui ont fabriqué par leur alchimie nucléaire tous les éléments dont nous sommes constitués, et qui sont responsables de la beauté et de la complexité du monde. Une statue de Rodin, les pétales d’une rose, les bêtes sauvages, les êtres humains ne sont que des poussières d’étoiles.<br>— Trinh Xuan Thuan, <em>Dictionnaire amoureux du ciel et des étoiles</em></p><p>Une commande d’Architek Percussion pour le concert <em>Connective Tissue</em>.</p>",
    en: "<p>A work about stardust: the idea, borrowed from astrophysicist Trinh Xuan Thuan, that every element we are made of was forged in the stars.</p><p>Commissioned by Architek Percussion for the concert <em>Connective Tissue</em>.</p>"
  },
  credits: { fr: "Musique et vidéo : Myriam Boucher<br>Création : Salle Bourgie, Montréal, 21 avril 2022", en: "Music and video: Myriam Boucher<br>Premiere: Salle Bourgie, Montréal, April 21, 2022" }
},
{
  slug: "la-petite-sphere", old: "la-petite-sphre", cat: "ensemble", year: 2021, dur: "15:00",
  title: "La petite sphère",
  type: { fr: "Performance audiovisuelle pour l’Ensemble SuperMusique", en: "Audiovisual performance for Ensemble SuperMusique" },
  cover: "img/la-petite-sphere-1.webp",
  imgs: ["img/la-petite-sphere-2.webp", "img/la-petite-sphere-3.webp"],
  text: {
    fr: "<p class='verse'>« Échoué au pôle Nord, un vieux frigo tombe amoureux d’une banquise. Ensemble, ils dotent les pingouins du pouvoir magique de transformer le scintillement des cristaux de neige en iceberg. Seule ombre au tableau : un vieux four règne sur l’endroit et interdit toute nouvelle formation glaciaire. »<br>— Extrait de <em>La Petite Sphère</em>, <em>L’Atlas des films de Giotto</em></p><p>Librement inspirée de ce film imaginaire, la création extrapole les images et les émotions du récit dans un univers sonore et visuel nordique et expressionniste.</p><p>Une commande de l’Ensemble SuperMusique pour le concert <em>L’Atlas des films de Giotto – Musiques réelles pour films imaginaires</em>, conçu par Ida Toninato d’après le livre de Rober Racine (Boréal, 2015).</p>",
    en: "<p>Freely inspired by <em>La Petite Sphère</em>, an imaginary film described in Rober Racine’s book <em>L’Atlas des films de Giotto</em> (an old fridge stranded at the North Pole falls in love with an ice floe), this piece extrapolates the story’s images and emotions into a Nordic, expressionist sound and visual world.</p><p>Commissioned by Ensemble SuperMusique for <em>L’Atlas des films de Giotto – Real music for imaginary films</em>, a concert-collage conceived by Ida Toninato.</p>"
  },
  credits: { fr: "Musique : Pierre-Luc Lecours<br>Vidéo jouée en temps réel : Myriam Boucher<br>Ensemble SuperMusique : Jean Derome, Joane Hétu, Ida Toninato, Julie Houle, Jean René, Mili Hong, Jean-Christophe Lizotte, Martin Tétreault, Bernard Falaise", en: "Music: Pierre-Luc Lecours<br>Live video: Myriam Boucher<br>Ensemble SuperMusique: Jean Derome, Joane Hétu, Ida Toninato, Julie Houle, Jean René, Mili Hong, Jean-Christophe Lizotte, Martin Tétreault, Bernard Falaise" }
},
{
  slug: "heros", cat: "ensemble", year: 2020, dur: "50:00",
  title: "Héros",
  type: { fr: "Concert pour ensemble de cordes et vidéo", en: "Concert for string ensemble and video" },
  cover: "img/heros-1.webp", featured: true,
  imgs: ["img/heros-2.webp", "img/heros-3.webp", "img/heros-4.webp", "img/heros-5.webp", "img/heros-6.webp", "img/heros-7.webp", "img/heros-8.webp", "img/heros-9.webp", "img/heros-10.webp"], photo: "Margaux Martins",
  text: {
    fr: "<p><em>Héros</em> est une réflexion sur notre attachement aux grands compositeurs du passé, en l’occurrence Beethoven, et sur leur capacité à continuer de vivre à travers le temps en conditionnant notre écoute, nos goûts, la programmation de nos concerts et jusqu’à notre vision de la musique d’art. Considérons-nous le passé comme la « perfection » ? Comment cette préoccupation pour la musique d’il y a 100, 200 ou 300 ans affecte-t-elle la création d’aujourd’hui ?</p><p>Avec Myriam Boucher et Pierre-Luc Lecours, collectif9 distord le temps dans une pièce inspirée de Beethoven. Mouvements, constructions harmoniques et mélodiques sont extraits du répertoire, étirés et retravaillés avec un souci contemporain du timbre, dans une posture proche de l’échantillonnage.</p><p>Les projections, faites de captations de l’environnement naturel manipulées pour créer des scènes fantastiques, sont interprétées en temps réel. Inspirée de la peinture romantique, la composition visuelle est à la fois expressionniste, symbolique et abstraite.</p>",
    en: "<p><em>Héros</em> reflects on our attachment to the great composers of the past, in this case Beethoven, and on how they continue to live through time by shaping our listening, our tastes, our concert programming and even our idea of art music. Do we see the past as “perfection”? How does this focus on music from 100, 200 or 300 years ago affect creation today?</p><p>With Myriam Boucher and Pierre-Luc Lecours, collectif9 distorts time in a piece inspired by Beethoven. Movements, harmonic and melodic constructions are extracted from the repertoire, stretched and reworked with a contemporary attention to timbre, in an approach close to sampling.</p><p>The projections, made of footage of the natural environment manipulated into fantastical scenes, are performed live. Inspired by Romantic painting, the visual composition is expressionist, symbolic and abstract.</p>"
  },
  credits: { fr: "Musique et vidéo : Myriam Boucher et Pierre-Luc Lecours<br>Éclairage, scénographie et mise en place : Myriam Boucher, Pierre-Luc Lecours et Thibault Bertin-Maghit<br>Une commande de collectif9 pour La Folle Journée de Nantes (250e anniversaire de Beethoven)<br>Avec le soutien du CALQ", en: "Music and video: Myriam Boucher and Pierre-Luc Lecours<br>Lighting, set and staging: Myriam Boucher, Pierre-Luc Lecours and Thibault Bertin-Maghit<br>Commissioned by collectif9 for La Folle Journée de Nantes (Beethoven’s 250th anniversary)<br>Supported by the CALQ" }
},
{
  slug: "medusa-selfie", cat: "ensemble", year: 2020, dur: "50:00",
  title: "Medusa Selfie",
  type: { fr: "Concert audiovisuel", en: "Audiovisual concert" },
  cover: "img/medusa-selfie-1.webp",
  imgs: ["img/medusa-selfie-2.webp", "img/medusa-selfie-3.webp", "img/medusa-selfie-4.webp", "img/medusa-selfie-5.webp", "img/medusa-selfie-6.webp", "img/medusa-selfie-7.webp", "img/medusa-selfie-8.webp"],
  text: {
    fr: "<p><em>Medusa Selfie</em> réunit composition électroacoustique et multimédia et un répertoire de compositrices et d’anonymes, joué sur instruments historiques et inventés. Les interprètes incarnent une réflexion féminine sur le personnage mythique qui pétrifie.</p><ol class='parts'><li>Maiden · Beatriz de Dia, <em>A chantar m’er de so qu’eu no volria</em></li><li>Matriarch · Codex Faenza, <em>Ave Maris Stella</em></li><li>Bowls of Plenty · Medusa Bowls</li><li>Lament · Barbara Strozzi, <em>Lamento</em></li><li>Petrified · Medusa Rocks</li><li>Persée · Élisabeth Jacquet de La Guerre, <em>Ah quelle affreuse image</em></li><li>Coral · Medusa Coral et folklore français, <em>En mai au douz tens novels</em></li></ol>",
    en: "<p><em>Medusa Selfie</em> brings electroacoustic and multimedia composition together with repertoire by anonymous and women composers, played on historical and invented instruments. The performers embody a feminine reflection on the mythic petrifying character.</p><ol class='parts'><li>Maiden · Beatriz de Dia, <em>A chantar m’er de so qu’eu no volria</em></li><li>Matriarch · Codex Faenza, <em>Ave Maris Stella</em></li><li>Bowls of Plenty · Medusa Bowls</li><li>Lament · Barbara Strozzi, <em>Lamento</em></li><li>Petrified · Medusa Rocks</li><li>Persée · Élisabeth Jacquet de La Guerre, <em>Ah quelle affreuse image</em></li><li>Coral · Medusa Coral and French folk, <em>En mai au douz tens novels</em></li></ol>"
  },
  credits: { fr: "Terri Hron : concept, direction, son, objets, flûtes à bec<br>Katelyn Clark : clavisimbalum, organetto, objets<br>Jennifer Thiessen : alto baroque, viole d’amour, objets<br>Myriam Boucher : vidéo", en: "Terri Hron: concept, direction, sound, objects, recorders<br>Katelyn Clark: clavisimbalum, organetto, objects<br>Jennifer Thiessen: baroque viola, viola d’amore, objects<br>Myriam Boucher: video" }
},
{
  slug: "signature-sonore-de-poitiers", cat: "install", year: 2019, dur: "",
  title: "Signature sonore de Poitiers",
  type: { fr: "Installation sonore dans l’espace public", en: "Sound installation in public space" },
  cover: "img/signature-sonore-de-poitiers-1.webp",
  imgs: ["img/signature-sonore-de-poitiers-2.webp", "img/signature-sonore-de-poitiers-3.webp", "img/signature-sonore-de-poitiers-4.webp", "img/signature-sonore-de-poitiers-5.webp", "img/signature-sonore-de-poitiers-6.webp", "img/signature-sonore-de-poitiers-7.webp"],
  text: {
    fr: "<p>L’ensemble Ars Nova a sollicité Myriam Boucher pour créer la Signature sonore de Poitiers : des capsules de deux, dix et trente secondes qui résonnent dans de nombreux espaces du Grand Poitiers.</p><blockquote>« Je ne connaissais pas Poitiers avant d’y mettre les pieds en juin 2019. J’y étais en mode découverte, avec mon enregistreuse et ma caméra. À pied, à vélo, en voiture et en bus, j’ai déambulé à travers ses rues, sa forêt, ses parcs et ses églises, parcouru la rive du Clain. Les cloches de l’église Sainte-Radegonde, les grenouilles du Parc floral de la Roseraie, le vent dans les arbres du Jardin botanique, l’eau de l’Îlot Tison et les oiseaux de la Villa Bloch se mêlent aux instruments qui incarnent tour à tour le train, les cloches, les oiseaux, le vent et la dynamique de la ville. La Signature est ponctuée des harmoniques de la harpe, instrument à l’histoire si riche, comme l’est celle de Poitiers. »</blockquote>",
    en: "<p>The Ars Nova ensemble invited Myriam Boucher to create the Sound Signature of Poitiers: two-, ten- and thirty-second sound capsules heard in many spaces across Grand Poitiers.</p><blockquote>“I didn’t know Poitiers before I first set foot there in June 2019. I explored it with my recorder and camera, on foot, by bike, by car and by bus, through its streets, forest, parks and churches, along the banks of the Clain. The bells of Sainte-Radegonde, the frogs of the Roseraie, the wind in the trees of the botanical garden, the water of Îlot Tison and the birds of Villa Bloch blend with instruments that in turn embody the train, the bells, the birds, the wind and the energy of the city. The Signature is punctuated by harp harmonics, an instrument with a history as rich as that of Poitiers.”</blockquote>"
  },
  credits: { fr: "Composition : Myriam Boucher<br>Ars Nova : Aida Aragoneses Aguado (harpe), Fabrice Bourgerie (trompette), Pierre-Simon Chevry (flûte), Alex Diep (violon), Paul-Édouard Hindley (hautbois)<br>Production : Ars Nova, en coréalisation avec Traversées / Kimsooja – Ville de Poitiers, avec le soutien de la SACEM", en: "Composition: Myriam Boucher<br>Ars Nova: Aida Aragoneses Aguado (harp), Fabrice Bourgerie (trumpet), Pierre-Simon Chevry (flute), Alex Diep (violin), Paul-Édouard Hindley (oboe)<br>Produced by Ars Nova with Traversées / Kimsooja – City of Poitiers, supported by SACEM" }
},
{
  slug: "quelque-part-mon-jardin", cat: "ensemble", year: 2018, dur: "1:30:00",
  title: "Quelque part, mon jardin",
  type: { fr: "Concert audiovisuel", en: "Audiovisual concert" },
  cover: "img/quelque-part-mon-jardin-1.webp",
  imgs: ["img/quelque-part-mon-jardin-2.webp", "img/quelque-part-mon-jardin-3.webp", "img/quelque-part-mon-jardin-4.webp", "img/quelque-part-mon-jardin-5.webp", "img/quelque-part-mon-jardin-6.webp", "img/quelque-part-mon-jardin-7.webp", "img/quelque-part-mon-jardin-8.webp"], photo: "Danylo + Bobyk Photography",
  text: {
    fr: "<p>Réunis pour la première fois sur scène, collectif9 et Architek Percussion présentent un spectacle multidisciplinaire qui combine nouvelle musique pour cordes amplifiées et percussions, poésie contemporaine, multimédia et vidéo. <em>Quelque part, mon jardin</em> est une réflexion sur nos connexions à un lieu ou à une communauté : frontières, appartenance, notre sens malléable du chez-soi, nos voyages de et vers ces endroits où nous revenons toujours.</p>",
    en: "<p>Together on stage for the first time, collectif9 and Architek Percussion present a multimedia premiere of music for amplified strings and percussion, video, and words spoken, sung and pre-recorded. <em>My Backyard, Somewhere</em> reflects on our malleable sense of belonging in a vast country: boundaries, location, our displaced sense of home, and the communication between people and places.</p>"
  },
  credits: { fr: "Texte : Kaie Kellough<br>Musique : Derek Charke, Luna Pearl Woolf, Bret Higgins, Eliot Britton et Nicole Lizée<br>Vidéo (conception et performance en direct) : Myriam Boucher<br>Éclairage et scénographie : Martin Sirois", en: "Text: Kaie Kellough<br>Music: Derek Charke, Luna Pearl Woolf, Bret Higgins, Eliot Britton and Nicole Lizée<br>Video (design and live performance): Myriam Boucher<br>Lighting and set: Martin Sirois" }
},
{
  slug: "pierre-et-le-loup", cat: "ensemble", year: 2016, dur: "",
  title: "Pierre et le loup",
  type: { fr: "Concert orchestre et vidéo", en: "Orchestra and video" },
  cover: "img/pierre-et-le-loup-1.webp",
  imgs: ["img/pierre-et-le-loup-2.webp", "img/pierre-et-le-loup-3.webp", "img/pierre-et-le-loup-4.webp", "img/pierre-et-le-loup-5.webp"],
  text: {
    fr: "<p>Une commande de l’Orchestre symphonique de Montréal pour <em>Pierre et le loup</em> de Sergueï Prokofiev. Créé dans le cadre de la Virée classique, le 12 août 2017, à la Maison symphonique de Montréal, et repris en janvier 2019.</p>",
    en: "<p>Commissioned by the Orchestre symphonique de Montréal for Sergei Prokofiev’s <em>Peter and the Wolf</em>. Premiered at the Virée classique on August 12, 2017, Maison symphonique de Montréal, and revived in January 2019.</p>"
  },
  credits: { fr: "Vidéo (conception et réalisation en direct) : Myriam Boucher<br>Orchestre symphonique de Montréal, sous la direction de Kent Nagano", en: "Video (design and live performance): Myriam Boucher<br>Orchestre symphonique de Montréal, conducted by Kent Nagano" }
},
{
  slug: "la-nostalgia-del-futuro", cat: "ensemble", year: 2016, dur: "30:00",
  title: "La nostalgia del futuro",
  type: { fr: "Concert audiovisuel", en: "Audiovisual concert" },
  cover: "img/la-nostalgia-del-futuro-1.webp",
  imgs: ["img/la-nostalgia-del-futuro-2.webp", "img/la-nostalgia-del-futuro-3.webp"], photo: "ReFlux",
  text: {
    fr: "<p>Comme une succession d’impressions laissées lors de voyages, cette pièce originale de Pierre Michaud en trois actes présente en images les utopies perdues du XXe siècle. De Détroit à La Havane, de Montréal à Bratislava, difficile d’être insensible au principe de l’impermanence.</p>",
    en: "<p>Like a succession of impressions left behind by travels abroad, this original piece in three acts by Pierre Michaud presents the lost utopias of the 20th century through images. From Detroit to Havana, from Montréal to Bratislava, it is difficult to remain indifferent to the principle of impermanence.</p>"
  },
  credits: { fr: "Musique et direction artistique : Pierre Michaud<br>Vidéo et éclairage : Myriam Boucher<br>Mise en place : René-Daniel Dubois<br>Avec Evelin Ramón, Geneviève D’Ortun, Ida Toninato et Pierre Michaud<br>Développé en résidence au Centre culturel Aberdeen, festival Re:Flux, Moncton", en: "Music and artistic direction: Pierre Michaud<br>Video and lighting: Myriam Boucher<br>Staging: René-Daniel Dubois<br>With Evelin Ramón, Geneviève D’Ortun, Ida Toninato and Pierre Michaud<br>Developed in residency at Centre culturel Aberdeen, Re:Flux festival, Moncton" }
},
{
  slug: "mirage", cat: "ensemble", year: 2016, dur: "15:00",
  title: "Mirage",
  type: { fr: "Vidéo et musique pour quintette de cuivres et batterie", en: "Video and music for brass quintet and drums" },
  cover: "img/mirage-1.webp", imgs: [],
  text: {
    fr: "<p class='verse'>« Tel était le pouvoir du plus beau des mirages<br>Que j’admirais le ciel, sans relever les yeux »<br>— Maurice Rollinat</p><p>La poésie est au cœur de cette vidéomusique qui reflète différents éléments du paysage urbain sous une forme musicale faite de cycles d’errance, de répétition, d’imitation, de saturation et d’harmonie. Construite d’îlots de rêverie, la ville prend de nouveaux tracés et les couleurs se mélangent.</p>",
    en: "<p>Poetry is at the heart of this videomusic, which reflects elements of the urban landscape in a musical form made of cycles of wandering, repetition, imitation, saturation and harmony. Built from islands of reverie, the city takes on new paths and the colours blend.</p>"
  },
  credits: { fr: "Vidéo et musique : Myriam Boucher<br>Une commande de Magnitude6 pour le projet <em>Allégories de ruelles</em>", en: "Video and music: Myriam Boucher<br>Commissioned by Magnitude6 for <em>Allégories de ruelles</em>" }
},
{
  slug: "gloria", cat: "ensemble", year: 2015, dur: "50:00",
  title: "Gloria",
  type: { fr: "Opéra immersif", en: "Immersive opera" },
  cover: "img/gloria-1.webp",
  imgs: ["img/gloria-2.webp", "img/gloria-3.webp", "img/gloria-4.webp", "img/gloria-5.webp"], photo: "Guillaume Peyre, Jean-François Boisvenue",
  text: {
    fr: "<p>Éloge du sacré, de la beauté, de l’élan créateur et de la démesure, <em>Gloria</em> est un opéra immersif alliant chant théâtral, musique électronique et vidéo. Souveraine au milieu d’écrans disposés à 360 degrés autour du public, Mykalle Bielinski livre une œuvre lyrique polyphonique envoûtante qui s’entrelace aux projections déployées en maints tableaux.</p>",
    en: "<p><em>Gloria</em>, an immersive opera intertwining electronic music, VJing and vocal performance, is a eulogy of beauty, of the sacred, of creative spirit and of excess. Surrounded by screens placed 360 degrees around the audience, Mykalle Bielinski delivers an entrancing polyphonic vocal performance that blends into the projections around her.</p>"
  },
  credits: { fr: "Texte, mise en scène, musique et interprétation : Mykalle Bielinski<br>Vidéo : Myriam Boucher<br>Dramaturgie : Sophie Devirieux · Scénographie : Odile Gamache · Lumière : Keven Dubois", en: "Text, staging, music and performance: Mykalle Bielinski<br>Video: Myriam Boucher<br>Dramaturgy: Sophie Devirieux · Set: Odile Gamache · Light: Keven Dubois" }
},
{
  slug: "music-for-money", cat: "perf", year: 2014, yl: "2007–2014",
  title: "Music for Money",
  type: { fr: "Groupe post-rock instrumental et musique électronique", en: "Instrumental post-rock and electronic music band" },
  cover: "img/album-mfm-toro.webp", mfm: true,
  imgs: ["img/album-mfm-flying-birds.webp", "img/album-mfm-x.webp"],
  text: {
    fr: "<p>Groupe montréalais de post-rock instrumental et de musique électronique, actif de 2007 à 2014.</p>",
    en: "<p>Montréal band playing instrumental post-rock and electronic music, active from 2007 to 2014.</p>"
  },
  credits: { fr: "Myriam Boucher (claviers, électronique)<br>Pierre-Luc Lecours (guitare, électronique)<br>Jérémie Jones (basse)<br>Dominique Laguë (beatbox, 2007–2009)<br>François Girouard (batterie, 2010–2014)", en: "Myriam Boucher (keyboards, electronics)<br>Pierre-Luc Lecours (guitar, electronics)<br>Jérémie Jones (bass)<br>Dominique Laguë (beatbox, 2007–2009)<br>François Girouard (drums, 2010–2014)" },
  album: "https://musicformoney.bandcamp.com/album/toro"
}
];
