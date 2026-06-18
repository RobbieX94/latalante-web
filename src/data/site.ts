// Single source of truth for site content & imagery.

export const brand = {
  name: "L'ATALANTE",
  tagline: "Nacido para la noche",
  origin: "Hecho a mano en España",
  email: "hola@latalante.studio",
  instagram: "https://instagram.com",
  domain: "latalante.studio",
};

export const img = {
  logo: "/images/logo-mark.png",
  hero: "/images/hero-logo-shirt.jpg",
  blueNight: "/images/blue-night.jpg",
  closeup: "/images/closeup-blue.jpg",
  goldenWindow: "/images/golden-window.jpg",
  sunset: "/images/sunset.jpg",
  studioFront: "/images/studio-front.jpg",
  studioProfile: "/images/studio-profile.jpg",
  portraitCream: "/images/portrait-cream.jpg",
  detailSide: "/images/detail-side.jpg",
  corridor: "/images/corridor.jpg",
  outdoorSun: "/images/outdoor-sun.jpg",
};

export const nav = [
  { label: "La Pieza", to: "/#la-pieza" },
  { label: "El Oficio", to: "/#el-oficio" },
  { label: "Lookbook", to: "/#lookbook" },
  { label: "Historia", to: "/historia" },
];

export const piece = {
  label: "La Pieza",
  title: "El Destello Azul",
  body: "La visera azul translúcida no es un detalle de diseño: es una firma. Una luz que parece guardar su propio brillo y que distingue a quien la lleva en la oscuridad de lo genérico.",
  details: [
    { k: "Corona", v: "Lino crudo de estructura noble" },
    { k: "Banda", v: "Terciopelo negro, bordado en oro" },
    { k: "Visera", v: "Azul eléctrico translúcido" },
    { k: "Hechura", v: "Cosida a mano, pieza a pieza" },
  ],
  price: "150 — 300 €",
  edition: "Edición limitada y numerada",
};

export const craftSteps = [
  {
    n: "I",
    title: "El corte",
    text: "El lino crudo se selecciona y se corta a mano. La estructura de la corona nace aquí, antes que cualquier costura.",
  },
  {
    n: "II",
    title: "El bordado",
    text: "El logo y el nombre se bordan en hilo de oro sobre la banda de terciopelo. Cada puntada, una decisión.",
  },
  {
    n: "III",
    title: "El destello",
    text: "La visera azul translúcida se monta y se pule. Es el último gesto y el que define la pieza.",
  },
  {
    n: "IV",
    title: "La firma",
    text: "Cada gorra se numera y se acompaña de su certificado. No hay dos iguales; tampoco habrá muchas.",
  },
];

export const lookbook = [
  { src: img.hero, alt: "Retrato con la gorra de visera azul iluminada en la oscuridad", span: 2 },
  { src: img.studioProfile, alt: "Perfil en estudio con la gorra de lino y visera azul" },
  { src: img.closeup, alt: "Primer plano de la visera azul translúcida y el bordado en oro" },
  { src: img.goldenWindow, alt: "Retrato bajo la luz dorada de una ventana, jersey de punto" },
  { src: img.blueNight, alt: "Perfil bañado en luz azul nocturna" },
  { src: img.outdoorSun, alt: "La gorra al aire libre con luz de atardecer" },
  { src: img.corridor, alt: "Figura en un pasillo en penumbra con la gorra" },
  { src: img.detailSide, alt: "Detalle lateral de la gorra y el bordado dorado" },
];

export const story = {
  title: "L'Atalante",
  lede: "El nombre evoca una barcaza, un viaje, una historia de amor que navega entre la niebla y la luz.",
  paragraphs: [
    "Tomamos el nombre del film de Jean Vigo (1934): el mar como destino, la noche como hogar, el deseo como brújula. Una marca que se mueve entre lo clásico y lo onírico.",
    "Cada gorra se confecciona a mano en España, con lino crudo, terciopelo y una visera azul que parece guardar luz propia. No es un producto de temporada: es una pieza de autor, pensada para durar y para distinguir a quien la lleva.",
    "No vestimos cabezas. Coronamos personajes.",
  ],
};

export const waitlist = {
  label: "La Primera Travesía",
  title: "Sé de los primeros",
  body: "Acceso anticipado, numeración prioritaria y el diario de marca. La lista de espera no es una cola: es un círculo reducido.",
  perks: ["Acceso anticipado al drop", "Numeración prioritaria", "El diario de L'Atalante"],
};
