export interface Producto {
  id: string;
  nombre: string;
  categoria: string;
  peso: string;
  precio: string;
  nota?: string;
  descripcion: string;
  imagen: string;
  whatsapp: string;
}

export const productos: Producto[] = [
  // --- PREELABORADOS NAVIDEÑOS ---
  {
    id: "lomo-cerdo-relleno",
    nombre: "Lomo de Cerdo Relleno",
    categoria: "Preelaborado",
    peso: "Rinde 7 a 9 porciones",
    precio: "$35 – $40",
    nota: "Costo aproximado según peso del producto",
    descripcion: "Lomo de cerdo relleno, listo para hornear y compartir en Navidad.",
    imagen: "/productos/lomo-cerdo-relleno.jpg",
    whatsapp: "593999999999",
  },
  {
    id: "porchetta-frutos-secos",
    nombre: "Porchetta de Cerdo con Frutos Secos",
    categoria: "Preelaborado",
    peso: "Rinde 7 a 9 porciones",
    precio: "$38 – $42",
    nota: "Costo aproximado según peso del producto",
    descripcion: "Porchetta artesanal rellena de frutos secos, sabor festivo.",
    imagen: "/productos/porchetta-frutos-secos.jpg",
    whatsapp: "593999999999",
  },
  {
    id: "porchetta-bosque",
    nombre: "Porchetta Estilo del Bosque",
    categoria: "Preelaborado",
    peso: "Rinde 7 a 9 porciones",
    precio: "$38 – $42",
    nota: "Costo aproximado según peso del producto",
    descripcion: "Porchetta rellena con champiñones, estilo del bosque.",
    imagen: "/productos/porchetta-bosque.jpg",
    whatsapp: "593999999999",
  },

  // --- PAVO ESTILO FRICARNES ---
  {
    id: "pavita-mr-pavo-6-7kg",
    nombre: "Pavita Mr. Pavo (6–7 kg)",
    categoria: "Pavo Estilo FriCarnes",
    peso: "6 – 7 kg",
    precio: "+$45 servicio",
    nota: "Marinado + Horneado",
    descripcion: "Pavita Mr. Pavo marinada y horneada, lista para servir.",
    imagen: "/productos/pavita.jpg",
    whatsapp: "593999999999",
  },
  {
    id: "pavo-mr-pavo-10-12kg",
    nombre: "Pavo Mr. Pavo (10–12 kg)",
    categoria: "Pavo Estilo FriCarnes",
    peso: "10 – 12 kg",
    precio: "+$50 servicio",
    nota: "Marinado + Horneado",
    descripcion: "Pavo Mr. Pavo grande, marinado y horneado para toda la familia.",
    imagen: "/productos/pavo.jpg",
    whatsapp: "593999999999",
  },
  {
    id: "tarrina-pavo-1l",
    nombre: "Tarrina de Pavo 1 Litro",
    categoria: "Pavo Estilo FriCarnes",
    peso: "1 litro",
    precio: "$15",
    nota: "Incluye porción de gravy gratis",
    descripcion:
      "Tarrina de pavo lista para acompañar tu cena. Llévate gratis una porción de gravy.",
    imagen: "/productos/tarrina-pavo.jpg",
    whatsapp: "593999999999",
  },

  // --- PIERNA DE CERDO ---
  {
    id: "pierna-cerdo-8-10kg",
    nombre: "Pierna de Cerdo (8–10 kg)",
    categoria: "Pierna de Cerdo",
    peso: "8–10 kg · $2.00 x lb",
    precio: "+$50 servicio",
    nota: "Marinado + Horneado",
    descripcion:
      "Pierna de cerdo estilo FriCarnes Gourmet con servicio de marinado y horneado.",
    imagen: "/productos/pierna-cerdo.jpg",
    whatsapp: "593999999999",
  },

  // --- BANDEJITAS ---
  {
    id: "bandeja-filet-mignon-res",
    nombre: "Filet Mignon de Res x6",
    categoria: "Bandejitas",
    peso: "6 unidades",
    precio: "$20.99",
    nota: "6 medallones de lomo fino envueltos en tocino",
    descripcion:
      "Bandeja con 6 medallones de lomo fino envueltos en tocino. Ideal para 1 a 2 personas.",
    imagen: "/productos/bandeja-filet-res.jpg",
    whatsapp: "593999999999",
  },
  {
    id: "bandeja-filet-mignon-pollo",
    nombre: "Pollo Estilo Filet Mignon x6",
    categoria: "Bandejitas",
    peso: "6 unidades",
    precio: "$8.50",
    nota: "6 medallones de pollo envueltos en tocino",
    descripcion:
      "Bandeja con 6 medallones de pollo envueltos en tocino. Ideal para 1 a 2 personas.",
    imagen: "/productos/bandeja-filet-pollo.jpg",
    whatsapp: "593999999999",
  },

  // --- SALSAS ---
  {
    id: "salsa-champinones",
    nombre: "Salsa de Champiñones",
    categoria: "Salsas Navideñas",
    peso: "500 ml (medio litro)",
    precio: "$10",
    nota: "Adicional para acompañar tu proteína",
    descripcion: "Salsa cremosa de champiñones para untar o bañar la carne.",
    imagen: "/productos/salsa-champinones.jpg",
    whatsapp: "593999999999",
  },
  {
    id: "salsa-ciruela",
    nombre: "Salsa de Ciruela",
    categoria: "Salsas Navideñas",
    peso: "500 ml (medio litro)",
    precio: "$10",
    nota: "Adicional para acompañar tu proteína",
    descripcion: "Salsa agridulce de ciruela, perfecta para carnes navideñas.",
    imagen: "/productos/salsa-ciruela.jpg",
    whatsapp: "593999999999",
  },
];
