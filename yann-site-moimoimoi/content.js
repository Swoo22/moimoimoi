/* Single source of truth for both views (artist + casting).
   Text fields accept a plain string or {fr:'…', en:'…'}.
   Source: Yann's mail "Info" + "Photo pour site" (11 Dec 2026). */
window.PROFILE = {
  first: 'Yann',
  last: 'Toullec',
  url: 'https://moimoimoi.fr/',
  role: {fr:'Comédien · Chanteur · Voix', en:'Actor · Singer · Voice'},
  city: {fr:'Paris', en:'Paris, France'},
  tagline: '',
  heroFacts: ['age','height','voice','lang'],
  facts: [
    {k:'age',    l:{fr:'Âge',en:'Age'}, v:{fr:'38 ans',en:'38'}},
    {k:'height', l:{fr:'Taille',en:'Height'}, v:'1,80 m'},
    {k:'weight', l:{fr:'Poids',en:'Weight'}, v:'80 kg'},
    {k:'voice',  l:{fr:'Tessiture',en:'Voice'}, v:{fr:'Baryton-basse',en:'Bass-baritone'}},
    {k:'lang',   l:{fr:'Langues',en:'Languages'}, v:{fr:'Français, anglais (bilingue)',en:'French, English (bilingual)'}},
    {k:'loc',    l:{fr:'Basé à',en:'Based in'}, v:'Paris'},
    {k:'sport',  l:{fr:'Pratiques',en:'Activities'}, v:{fr:'Moto, boxe, plongée, danse de salon',en:'Motorbike, boxing, scuba diving, ballroom'}},
    {k:'agent',  l:{fr:'Représentation',en:'Representation'}, v:{fr:'Contact direct',en:'Direct contact'}},
  ],
  /* Démos voix (envoyées par Yann le 14/12/2026). peaks = forme d’onde pré-calculée. */
  voices: [
    {t:"ENGIE", src:'audio/engie.mp3', dur:'0:55', peaks:[0.12, 0.59, 0.8, 0.48, 0.74, 0.69, 0.44, 0.01, 0.54, 0.84, 0.48, 0.5, 0.13, 0.54, 0.53, 0.33, 0.38, 0.65, 0.59, 0.5, 0.23, 0.01, 0.7, 0.61, 0.5, 0.89, 0.55, 0.47, 0.41, 0.51, 0.61, 0.4, 0.01, 0.84, 0.83, 0.35, 0.0, 0.39, 0.7, 0.42, 0.26, 0.58, 0.57, 0.82, 0.6, 0.44, 0.01, 0.58, 0.4, 0.82, 0.88, 0.68, 0.31, 0.03, 0.76, 0.5, 0.86, 0.84, 0.69, 0.21, 0.26, 0.65, 0.52, 1.0, 0.57, 0.58, 0.47, 0.54, 0.71, 0.48, 0.67, 0.58, 0.4, 0.75, 0.07, 0.25, 0.45, 0.59, 0.33, 0.25, 0.58, 0.68, 0.17, 0.37, 0.33, 0.51, 0.14, 0.0, 0.0, 0.0]},
    {t:"McDo", src:'audio/mcdo.mp3', dur:'0:20', peaks:[0.0, 0.0, 0.97, 0.75, 0.69, 0.57, 0.38, 0.55, 0.42, 0.0, 0.0, 0.0, 0.28, 0.59, 0.6, 0.51, 0.69, 0.13, 0.0, 0.0, 0.34, 0.72, 0.1, 0.62, 0.03, 0.02, 0.51, 0.42, 0.81, 0.02, 0.51, 0.85, 0.42, 0.58, 0.62, 0.52, 0.08, 0.44, 0.5, 0.5, 0.69, 0.44, 0.69, 0.22, 0.7, 0.29, 0.33, 0.41, 0.36, 0.59, 0.37, 0.32, 0.05, 0.1, 0.08, 0.65, 0.58, 0.37, 0.0, 0.28, 1.0, 0.31, 0.71, 0.36, 0.58, 0.24, 0.39, 0.66, 0.84, 0.5, 0.35, 0.57, 0.47, 0.21, 0.0, 0.01, 0.66, 0.59, 0.63, 0.71, 0.61, 0.16, 0.01, 0.65, 0.79, 0.62, 0.2, 0.0, 0.0, 0.0]},
    {t:"Le Musée", src:'audio/le-musee.mp3', dur:'0:48', peaks:[0.15, 1.0, 0.61, 0.37, 0.27, 0.0, 0.6, 0.55, 0.52, 0.39, 0.29, 0.5, 0.74, 0.33, 0.51, 0.12, 0.0, 0.17, 0.57, 0.55, 0.24, 0.42, 0.46, 0.2, 0.67, 0.59, 0.57, 0.22, 0.0, 0.46, 0.37, 0.42, 0.7, 0.56, 0.47, 0.56, 0.52, 0.12, 0.0, 0.22, 0.73, 0.59, 0.41, 0.47, 0.17, 0.66, 0.44, 0.52, 0.39, 0.32, 0.0, 0.0, 0.08, 0.88, 0.67, 0.46, 0.41, 0.6, 0.03, 0.0, 0.0, 0.32, 0.71, 0.39, 0.47, 0.33, 0.6, 0.49, 0.5, 0.18, 0.0, 0.0, 0.17, 0.65, 0.55, 0.69, 0.42, 0.37, 0.68, 0.2, 0.65, 0.47, 0.44, 0.23, 0.62, 0.5, 0.41, 0.0, 0.0, 0.0]},
    {t:"Système nerveux", src:'audio/systeme-nerveux.mp3', dur:'1:05', peaks:[0.0, 0.82, 0.71, 0.77, 0.71, 0.82, 0.79, 0.5, 0.06, 0.78, 0.75, 0.56, 0.7, 0.71, 0.68, 0.79, 0.38, 0.03, 0.88, 0.63, 0.5, 0.95, 0.71, 0.8, 0.64, 0.22, 0.48, 0.6, 0.63, 0.87, 0.96, 0.83, 0.55, 0.02, 0.0, 0.68, 0.8, 0.66, 0.57, 0.61, 0.0, 0.13, 0.98, 0.88, 0.77, 0.17, 0.8, 0.45, 0.01, 0.76, 0.75, 0.64, 0.4, 0.77, 0.64, 0.72, 0.02, 0.39, 0.91, 0.56, 0.94, 0.89, 0.4, 0.76, 0.68, 0.67, 0.79, 0.69, 0.0, 0.76, 0.8, 0.89, 0.73, 0.74, 0.81, 0.1, 0.57, 1.0, 0.75, 0.63, 0.25, 0.0, 0.47, 0.73, 0.37, 0.72, 0.33, 0.58, 0.0, 0.0]},
    {t:"Conte pour enfant", src:'audio/conte-pour-enfant.mp3', dur:'1:13', peaks:[0.52, 0.69, 0.75, 0.52, 0.66, 0.94, 0.58, 0.61, 0.17, 0.74, 0.67, 0.84, 0.61, 0.44, 0.22, 1.0, 0.62, 0.91, 0.55, 0.51, 0.48, 0.46, 0.0, 0.63, 0.97, 0.57, 0.66, 0.01, 0.87, 0.53, 0.68, 0.85, 0.9, 0.27, 0.62, 0.88, 0.72, 0.24, 0.7, 0.17, 0.82, 0.75, 0.55, 0.59, 0.32, 0.66, 0.76, 0.28, 0.75, 0.68, 0.08, 0.86, 0.24, 0.78, 0.66, 0.26, 0.31, 0.75, 0.98, 0.78, 0.53, 0.52, 0.6, 0.27, 0.84, 0.53, 0.68, 0.61, 0.51, 0.0, 0.71, 0.66, 0.6, 0.77, 0.19, 0.0, 0.42, 0.81, 0.31, 0.34, 0.89, 0.72, 0.47, 0.72, 0.79, 0.73, 0.56, 0.07, 0.0, 0.0]},
    {t:"Atole + Lalala", src:'audio/atole-lalala.mp3', dur:'0:45', peaks:[0.13, 0.23, 0.2, 0.84, 0.35, 0.75, 0.4, 0.58, 0.68, 0.16, 0.72, 0.58, 0.66, 0.43, 0.58, 0.39, 0.11, 0.67, 0.66, 0.42, 0.21, 0.42, 0.37, 0.38, 0.7, 0.57, 0.47, 0.48, 0.41, 0.33, 0.22, 0.55, 0.42, 0.19, 0.24, 0.68, 0.6, 0.47, 0.51, 0.27, 0.08, 0.5, 0.6, 0.3, 0.73, 0.64, 0.8, 0.21, 0.16, 1.0, 0.84, 0.48, 0.66, 0.48, 0.3, 0.19, 0.36, 0.21, 0.9, 0.76, 0.48, 0.48, 0.26, 0.24, 0.49, 0.5, 0.51, 0.16, 0.31, 0.67, 0.66, 0.54, 0.3, 0.75, 0.49, 0.51, 0.58, 0.42, 0.52, 0.26, 0.08, 0.62, 0.46, 0.33, 0.05, 0.23, 0.5, 0.02, 0.0, 0.0]},
  ],
  /* Vidéos : aucune pour l’instant. Format : {t:{fr,en}, cat:{fr,en}, poster:{src}, src:"video.mp4" | embed:"https://player.vimeo.com/…"} */
  reels: [],
  photos: [
    {src:'img/WhatsApp%20Image%202026-12-14%20at%2019.24.32%20(1).jpeg', thumb:'img/WhatsApp%20Image%202026-12-14%20at%2019.24.32%20(1).jpeg', hd:'img/WhatsApp%20Image%202026-12-14%20at%2019.24.32%20(1).jpeg', w:1280, h:853, pos:'8% 30%', mpos:'6% 22%', cat:{fr:'Portrait',en:'Headshot'}, casting:true},
    {src:'img/studio-nb.jpg', thumb:'img/studio-nb-s.jpg', hd:'img/studio-nb-hd.jpg', w:1543, h:1800, pos:'62% 20%', cat:{fr:'Noir & blanc',en:'Black & white'}},
    {src:'img/portrait-cafe.jpg', thumb:'img/portrait-cafe-s.jpg', hd:'img/portrait-cafe-hd.jpg', w:1175, h:1800, pos:'50% 22%', mpos:'45% 20%', cat:{fr:'Portrait',en:'Headshot'}, hero:true, casting:true},
    {src:'img/fumee-nb.jpg', thumb:'img/fumee-nb-s.jpg', hd:'img/fumee-nb-hd.jpg', w:1200, h:1800, pos:'50% 20%', cat:{fr:'Noir & blanc',en:'Black & white'}, about:true, casting:true},
    {src:'img/portrait-rue.jpg', thumb:'img/portrait-rue-s.jpg', hd:'img/portrait-rue-hd.jpg', w:1206, h:1800, pos:'50% 25%', cat:{fr:'Portrait',en:'Headshot'}, casting:true},
    {src:'img/WhatsApp%20Image%202026-12-14%20at%2019.24.32.jpeg', thumb:'img/WhatsApp%20Image%202026-12-14%20at%2019.24.32.jpeg', hd:'img/WhatsApp%20Image%202026-12-14%20at%2019.24.32.jpeg', w:1280, h:853, pos:'30% 30%', cat:{fr:'Portrait',en:'Headshot'}},
    {src:'img/cordes-nb.jpg', thumb:'img/cordes-nb-s.jpg', hd:'img/cordes-nb-hd.jpg', w:1274, h:1272, pos:'45% 45%', cat:{fr:'Noir & blanc',en:'Black & white'}},
  ],
  quote: '',
  bioShort: '',
  bioLong: '',
  disciplines: [{fr:'Comédien',en:'Actor'},{fr:'Chanteur',en:'Singer'},{fr:'Voix off',en:'Voice-over'},{fr:'Doublage',en:'Dubbing'}],
  pillars: [
    {h:{fr:'Jeu',en:'Acting'}, d:{fr:'Comédien basé à Paris',en:'Paris-based actor'}},
    {h:{fr:'Chant',en:'Singing'}, d:{fr:'Baryton-basse',en:'Bass-baritone'}},
    {h:{fr:'Voix',en:'Voice'}, d:{fr:'Voix off et doublage, en français et en anglais',en:'Voice-over and dubbing, in French and English'}},
  ],
  /* Crédits : à compléter (aucun reçu pour l’instant). Format : {y:'2025', t:'Titre', role:'Rôle', dir:'Réal.', type:{fr:'Cinéma',en:'Film'}} */
  credits: [],
  skills: [
    {h:{fr:'Voix',en:'Voice'}, items:[[{fr:'Baryton-basse',en:'Bass-baritone'}],[{fr:'Chant',en:'Singing'}],[{fr:'Voix off',en:'Voice-over'}],[{fr:'Doublage',en:'Dubbing'}]]},
    {h:{fr:'Langues',en:'Languages'}, items:[[{fr:'Français',en:'French'},{fr:'Bilingue',en:'Bilingual'}],[{fr:'Anglais',en:'English'},{fr:'Bilingue',en:'Bilingual'}]]},
    {h:{fr:'Pratiques',en:'Activities'}, items:[[{fr:'Boxe',en:'Boxing'}],[{fr:'Moto',en:'Motorbike'}],[{fr:'Plongée sous-marine',en:'Scuba diving'}],[{fr:'Danse de salon',en:'Ballroom dancing'}]]},
  ],
  contact: {
    email:'yann@univers.io',
    agent:[],
    direct:['06 81 24 58 65'],
    links:[],
  },
  cv: '',
  kitZip: '',
  kit: [
    {l:{fr:'Voix — ENGIE',en:'Voice — ENGIE'}, d:'MP3 · 0:55', href:'audio/engie.mp3'},
    {l:{fr:'Voix — McDo',en:'Voice — McDo'}, d:'MP3 · 0:20', href:'audio/mcdo.mp3'},
    {l:{fr:'Voix — Le Musée',en:'Voice — Le Musée'}, d:'MP3 · 0:48', href:'audio/le-musee.mp3'},
    {l:{fr:'Voix — Système nerveux',en:'Voice — Système nerveux'}, d:'MP3 · 1:05', href:'audio/systeme-nerveux.mp3'},
    {l:{fr:'Voix — Conte pour enfant',en:'Voice — Conte pour enfant'}, d:'MP3 · 1:13', href:'audio/conte-pour-enfant.mp3'},
    {l:{fr:'Voix — Atole + Lalala',en:'Voice — Atole + Lalala'}, d:'MP3 · 0:45', href:'audio/atole-lalala.mp3'},
    {l:{fr:'Portrait couleur (HD)',en:'Colour headshot (HD)'}, d:'JPEG · 3200 px', href:'img/portrait-cafe-hd.jpg'},
    {l:{fr:'Portrait extérieur (HD)',en:'Outdoor headshot (HD)'}, d:'JPEG · 3200 px', href:'img/portrait-rue-hd.jpg'},
    {l:{fr:'Studio noir & blanc (HD)',en:'Studio black & white (HD)'}, d:'JPEG · 3200 px', href:'img/studio-nb-hd.jpg'},
    {l:{fr:'Noir & blanc (HD)',en:'Black & white (HD)'}, d:'JPEG · 3200 px', href:'img/fumee-nb-hd.jpg'},
  ],
};
