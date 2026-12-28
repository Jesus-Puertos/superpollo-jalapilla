// Única fuente de verdad: páginas, datos estructurados y llms.txt leen de aquí.
export const negocio = {
  nombre: 'Rosticería Súper Pollo',
  nombreCorto: 'Súper Pollo',
  telefono: '272 210 4747',
  telefonoE164: '+522722104747',
  whatsapp: '522722104747',
  calle: 'San José 79',
  colonia: 'Jalapilla',
  municipio: 'Rafael Delgado',
  estado: 'Veracruz',
  cp: '94410',
  referencia: 'Calzada San José, entre Ángel Montero y Reforma',
  plusCode: 'RWF6+C3 Rafael Delgado, Veracruz',
  lat: 18.8235118,
  lng: -97.0898603,
  abre: 8,
  cierra: 22,
  horario: 'Todos los días, de 8:00 a. m. a 10:00 p. m.',
  maps: 'https://maps.app.goo.gl/oHSMx1qbMdu8Ei388',
  facebook: 'https://www.facebook.com/rosticeria.superpollo.2025',
  calificacion: { valor: '4.3', total: 15, fecha: 'diciembre de 2026' },
} as const;

export const direccion = `${negocio.calle}, ${negocio.colonia}, ${negocio.cp} ${negocio.municipio}, ${negocio.estado}`;

/** "1 pollo grande, arroz, papas doradas": minúscula después del primero */
export const enLinea = (l: string[]) => l.map((s, i) => (i ? s.charAt(0).toLowerCase() + s.slice(1) : s)).join(', ');

export const waLink = (texto: string) => `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(texto)}`;

export interface Producto {
  id: string;
  nombre: string;
  /** null = el negocio no ha publicado precio */
  precio: number | null;
  incluye: string[];
  descripcion: string;
}

export const paquetes: Producto[] = [
  {
    id: 'super-promocion',
    nombre: 'Súper promoción',
    precio: 200,
    incluye: ['1 pollo grande', '1 refresco de 1.5 litros', '1 kilo de tortillas'],
    descripcion: 'Pollo, refresco y tortillas: la comida resuelta en una sola bolsa.',
  },
  {
    id: 'paquete-1',
    nombre: 'Paquete 1',
    precio: 200,
    incluye: ['1 pollo grande', 'Arroz', 'Papas doradas', 'Ensalada de col con papas', 'Tortillas y salsa'],
    descripcion: 'El que lleva más guarniciones: arroz, papas y ensalada.',
  },
  {
    id: 'paquete-2',
    nombre: 'Paquete 2',
    precio: 230,
    incluye: ['1 pollo grande', '1 Pepsi de 1.5 litros', 'Tortillas', '1 bolsa de papas', 'Salsa'],
    descripcion: 'Con refresco y bolsa de papas incluidos.',
  },
  {
    id: 'paquete-3',
    nombre: 'Paquete 3',
    precio: 230,
    incluye: ['1 pollo grande', 'Codito o espagueti', 'Chiles toreados', '1 kilo de tortillas', '1 bolsa de papas'],
    descripcion: 'Con pasta: tú eliges codito o espagueti.',
  },
];

/** Salsas de la casa. No se ha publicado si alguna tiene costo aparte. */
export const salsas = ['Cacahuate', 'Verde', 'Macha'];

export const platillos: Producto[] = [
  {
    id: 'pollo-rostizado',
    nombre: 'Pollo rostizado',
    precio: 170,
    incluye: [],
    descripcion: 'Pollo entero, recién salido del asador.',
  },
  {
    id: 'pollo-parrilla',
    nombre: 'Pollo a la parrilla',
    precio: 170,
    incluye: [],
    descripcion: 'Pollo entero, abierto y asado a la parrilla.',
  },
  {
    id: 'costillas',
    nombre: 'Costillas a la leña',
    precio: null,
    incluye: ['Arroz', 'Salsa', 'Nopal asado', 'Chile toreado', 'Cebolla asada'],
    descripcion: 'Costilla jugosa a la leña, con sus cinco acompañamientos.',
  },
  {
    id: 'alitas',
    nombre: 'Alitas rostizadas',
    precio: null,
    incluye: [],
    descripcion: 'Alitas doradas en el asador, con salsa roja encima si la pides.',
  },
];

export const preguntas: { p: string; r: string; tema: 'Pedidos' | 'Precios' | 'El local' }[] = [
  { tema: 'Precios', p: '¿Cuánto cuesta el pollo en Rosticería Súper Pollo?', r: 'El pollo rostizado y el pollo a la parrilla cuestan $170 cada uno. Los paquetes con pollo grande cuestan $200 o $230, según lo que incluyan.' },
  { tema: 'Precios', p: '¿Qué incluye la súper promoción de $200?', r: 'Incluye un pollo grande, un refresco de 1.5 litros y un kilo de tortillas por $200.' },
  { tema: 'Precios', p: '¿Cuál es la diferencia entre el Paquete 2 y el Paquete 3?', r: 'Los dos cuestan $230 y llevan pollo grande, tortillas y bolsa de papas. El Paquete 2 agrega una Pepsi de 1.5 litros y salsa. El Paquete 3 agrega codito o espagueti y chiles toreados.' },
  { tema: 'Precios', p: '¿Cuánto cuestan las costillas a la leña?', r: 'El precio se confirma al pedir, por WhatsApp o al 272 210 4747. Van acompañadas de arroz, salsa, nopal asado, chile toreado y cebolla asada.' },
  { tema: 'Precios', p: '¿Qué salsas tienen?', r: 'Tenemos salsa de cacahuate, salsa verde y salsa macha. Al pedir a domicilio eliges cuáles quieres.' },
  { tema: 'Pedidos', p: '¿Súper Pollo tiene servicio a domicilio?', r: 'Sí, llevamos pollos a domicilio. Pide al 272 210 4747 y ahí te confirmamos si llegamos a tu calle y cuánto cuesta el envío.' },
  { tema: 'Pedidos', p: '¿Cómo hago un pedido por WhatsApp?', r: 'En la página Pedir eliges tu comida, escribes tu dirección y revisas el pedido. Al final se abre WhatsApp con el pedido ya escrito para que solo lo envíes, y te contestamos con el total ya con envío. Es para entregas a domicilio; en el local llegas y pides directo.' },
  { tema: 'Pedidos', p: '¿Puedo pedir por teléfono?', r: 'Sí. Llama al 272 210 4747 todos los días de 8:00 a. m. a 10:00 p. m.' },
  { tema: 'El local', p: '¿Dónde está Rosticería Súper Pollo?', r: 'En San José 79, Jalapilla, código postal 94410, municipio de Rafael Delgado, Veracruz. Estamos sobre la Calzada San José, entre Ángel Montero y Reforma.' },
  { tema: 'El local', p: '¿Qué horario tiene Súper Pollo?', r: 'Abrimos todos los días, de lunes a domingo, de 8:00 a. m. a 10:00 p. m. En días festivos el horario puede cambiar, así que conviene llamar antes.' },
  { tema: 'El local', p: '¿Se puede comer en el local?', r: 'Sí. Puedes comer aquí, pedir para llevar o pedir a domicilio.' },
];
