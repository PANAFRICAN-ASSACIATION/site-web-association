/* ============================================================
   LISTE DES ÉVÉNEMENTS — seul fichier à modifier pour en ajouter
   - date : AAAA-MM-JJ (le plus récent s'affiche en premier, l'ordre ici n'importe pas)
   - dossier : dossier où sont rangées les photos/vidéos (finir par /)
   - medias : noms EXACTS des fichiers (minuscules, sans accent ni espace)
       "photo01.jpg"            -> photo
       "video1.mp4"             -> vidéo (petite, < 25 Mo)
       "youtube:ID_DE_LA_VIDEO" -> vidéo YouTube (recommandé pour les longues vidéos)
   ============================================================ */
const EVENEMENTS = [
  {
    titre: "L'Association Panafricaine au Village associatif de Château-Thierry",
    date: "2026-11-15",
    lieu: "Château-Thierry",
    description: `L'Association Panafricaine a une nouvelle fois répondu présente lors du Village associatif organisé au Palais des Sports de Château-Thierry. À cette occasion, elle a fait découvrir la richesse de la culture africaine à travers une belle démonstration de danse traditionnelle, offrant au public un moment de partage, de joie et de convivialité. Une belle mise en valeur de la diversité culturelle et du vivre-ensemble au service des habitants du territoire. Félicitations à tous les participants et un grand merci au président Nono N'Goma pour son engagement.`,
    dossier: "photos/",
    medias: ["va1.jpg", "va2.jpg", "va3.jpg",]
  },
  {
    titre: "Un goûter musical à Castel Repos – Château-Thierry",
    date: "2026-09-20",
    lieu: "Château-Thierry",
    description: `L'Association Panafricaine a organisé un moment convivial et chaleureux à la maison de retraite Castel Repos, à Château-Thierry, dans l'Aisne. Autour d'un goûter musical, résidents et participants ont partagé un instant de joie, de musique et de convivialité. Cette initiative témoigne de notre engagement en faveur du lien social, du partage intergénérationnel et de la solidarité envers nos aînés.`,
    dossier: "photos/",
    medias: ["mdr1.jpg", "mdr2.jpg", "mdr3.jpg", "mdr.mp4"]
  },
  {
    titre: "Construction de latrines dans une école en RDC",
    date: "2026-06-12",
    lieu: "République Démocratique du CONGO",
    description:`Dans le cadre de son engagement pour l'amélioration des conditions de vie et d'éducation, l'Association Panafricaine a mené une action de construction de latrines au sein d'une école en République démocratique du Congo (RDC). Cette initiative vise à offrir aux élèves un environnement scolaire plus sain, digne et favorable à leur réussite, tout en contribuant à l'amélioration de l'hygiène et de la santé en milieu scolaire.`,
    dossier: "photos/",
    medias: ["6.jpg", "7.jpg"]
  },
  {
    titre: "Borne-fontaine et points d'aductions d'eau en RDC",
    date: "2026-03-08",
    lieu: "République Démocratique du CONGO",
    description: `Dans le cadre de ses actions de solidarité et de développement, l’Association Panafricaine de l’Aisne (APA), basée à Château-Thierry, a réalisé un projet d’accès à l’eau potable en République démocratique du Congo (RDC).
Ce projet a consisté en l’installation de bornes-fontaines et de points d’adduction d’eau afin de faciliter l’accès à une eau propre et potable pour les populations locales.
À travers cette initiative, l’association contribue à l’amélioration des conditions de vie des habitants, à la prévention des maladies liées à l’eau insalubre et au renforcement du bien-être des communautés bénéficiaires.
Cette action témoigne de l’engagement de l’APA en faveur de la solidarité, de la coopération et du développement durable.`,
    dossier: "photos/",
    medias: ["1.jpg", "2.jpg", "3.jpg", "5.jpg", "4.mp4"]
  }
];

/* ---------- Fonctions communes (ne pas modifier) ---------- */
function fmtDate(d) {
  return new Date(d + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}
function evenementsTries() {
  return EVENEMENTS.slice().sort(function (a, b) { return b.date.localeCompare(a.date); });
}
function estPhoto(m) {
  return !m.startsWith("youtube:") && !/\.(mp4|webm|mov)$/i.test(m);
}
function creerMedia(e, m) {
  if (m.startsWith("youtube:")) {
    var f = document.createElement("iframe");
    f.src = "https://www.youtube.com/embed/" + m.slice(8);
    f.title = e.titre; f.loading = "lazy"; f.allowFullscreen = true;
    return f;
  }
  if (/\.(mp4|webm|mov)$/i.test(m)) {
    var v = document.createElement("video");
    v.src = e.dossier + m; v.controls = true; v.preload = "metadata";
    return v;
  }
  var i = document.createElement("img");
  i.src = e.dossier + m; i.alt = e.titre; i.loading = "lazy";
  return i;
}
function creerEntete(e) {
  var frag = document.createDocumentFragment();
  var s = document.createElement("small");
  s.textContent = fmtDate(e.date) + (e.lieu ? " · " + e.lieu : "");
  var h = document.createElement("h3");
  h.textContent = e.titre;
  var p = document.createElement("p");
  p.textContent = e.description;
  frag.append(s, h, p);
  return frag;
}
