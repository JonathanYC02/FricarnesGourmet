import { contacto } from "./contacto";

export interface Producto {
  id: string;
  nombre: string;
  categoria: string;
  peso: string;
  precio: string;
  precioPorUnidad?: string;
  etiquetaPrecio?: string;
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
    descripcion:
      "Carne magra de cerdo rellena con queso cheddar, espinaca, jamón y especias. Ideal para hornear y compartir en Navidad.",
    imagen: "/productos/lomo-cerdo-crudo.jpg",
    whatsapp: contacto.whatsapp,
  },
  {
    id: "porchetta-frutos-secos",
    nombre: "Porchetta de Frutos Secos",
    categoria: "Preelaborado",
    peso: "Rinde 7 a 9 porciones",
    precio: "$38 – $42",
    nota: "Costo aproximado según peso del producto",
    descripcion:
      "Carne jugosa de cerdo, rellena de queso maduro, pasas avinadas y nueces, con un toque característico navideño.",
    imagen: "/productos/porchetta-frutos-secos-cruda.jpg",
    whatsapp: contacto.whatsapp,
  },
  {
    id: "porchetta-bosque",
    nombre: "Porchetta Estilo del Bosque",
    categoria: "Preelaborado",
    peso: "Rinde 7 a 9 porciones",
    precio: "$38 – $42",
    nota: "Costo aproximado según peso del producto",
    descripcion:
      "Carne jugosa de cerdo, rellena con champiñones, queso holandés y finas hierbas. Una combinación que evoca la esencia del bosque y eleva tu cena navideña.",
    imagen: "/productos/porchetta-bosque-cruda.jpeg",
    whatsapp: contacto.whatsapp,
  },

  // --- PAVO ESTILO FRICARNES ---
  {
    id: "pavita-mr-pavo-6-7kg",
    nombre: "Pavita Mr. Pavo (6–7 kg)",
    categoria: "Pavo Estilo FriCarnes",
    peso: "6–7 kg",
    precio: "+$45",
    precioPorUnidad: "$2.63/lb crudo",
    etiquetaPrecio: "Servicio marinado + horneado",
    nota: "Marinado + horneado adicional al peso crudo",
    descripcion:
      "Exquisita pavita marinada con una delicada selección de especias y hierbas aromáticas que le dan una jugosidad exclusiva de FriCarnes Gourmet.",
    imagen: "/productos/pavita.jpg",
    whatsapp: contacto.whatsapp,
  },
  {
    id: "pavo-mr-pavo-10-12kg",
    nombre: "Pavo Mr. Pavo (10–12 kg)",
    categoria: "Pavo Estilo FriCarnes",
    peso: "10–12 kg",
    precio: "+$50",
    precioPorUnidad: "$2.49/lb crudo",
    etiquetaPrecio: "Servicio marinado + horneado",
    nota: "Marinado + horneado adicional al peso crudo",
    descripcion:
      "Exquisito pavo marinado con una delicada selección de especias y hierbas aromáticas que le dan una jugosidad exclusiva de FriCarnes Gourmet.",
    imagen: "/productos/pavo.jpg",
    whatsapp: contacto.whatsapp,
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
    whatsapp: contacto.whatsapp,
  },

  // --- PIERNA DE CERDO ---
  {
    id: "pierna-cerdo-8-10kg",
    nombre: "Pierna de Cerdo (8–10 kg)",
    categoria: "Pierna de Cerdo",
    peso: "8–10 kg",
    precio: "Consultar hoy",
    nota: "Servicio de marinado + horneado: +$50 adicional",
    descripcion:
      "Exquisita pierna de cerdo marinada con especias y aliños tradicionales que le aportan un sabor intenso, aromático y equilibrado. El precio por libra varía según la fecha; consulta el valor oficial de hoy por WhatsApp. Servicio de marinado y horneado: +$50.",
    imagen: "/productos/pierna-cerdo.jpg",
    whatsapp: contacto.whatsapp,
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
      "Selectos medallones de lomo fino de res, envueltos en tocino y aromatizados con romero. Un corte premium ideal para una experiencia gourmet.",
    imagen: "/productos/bandeja-filet-res.jpg",
    whatsapp: contacto.whatsapp,
  },
  {
    id: "bandeja-filet-mignon-pollo",
    nombre: "Pollo Estilo Filet Mignon x6",
    categoria: "Bandejitas",
    peso: "6 unidades",
    precio: "$8.50",
    nota: "6 medallones de pollo envueltos en tocino",
    descripcion:
      "Delicados medallones de pechuga de pollo envueltos en tocino y aromatizados con romero. Una alternativa gourmet para sorprender en tu mesa.",
    imagen: "/productos/bandeja-filet-pollo.jpg",
    whatsapp: contacto.whatsapp,
  },

  // --- SALSAS ---
  {
    id: "salsa-champinones",
    nombre: "Salsa de Champiñones",
    categoria: "Salsas Navideñas",
    peso: "500 ml (medio litro)",
    precio: "$10",
    nota: "Para untar o bañar tu proteína",
    descripcion:
      "Salsa cremosa de champiñones para untar o bañar tu proteína. Tarrina de medio litro.",
    imagen: "/productos/referencia-salsas.jpg",
    whatsapp: contacto.whatsapp,
  },
  {
    id: "salsa-ciruela",
    nombre: "Salsa de Ciruela",
    categoria: "Salsas Navideñas",
    peso: "500 ml (medio litro)",
    precio: "$10",
    nota: "Para untar o bañar tu proteína",
    descripcion: "Salsa agridulce de ciruela, perfecta para carnes navideñas.",
    imagen: "/productos/referencia-salsas.jpg",
    whatsapp: contacto.whatsapp,
  },
];