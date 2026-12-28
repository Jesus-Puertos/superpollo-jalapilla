import { negocio as n, paquetes, platillos, preguntas } from './negocio';

const abs = (site: URL, p: string) => new URL(p, site).href;
export const idNegocio = (site: URL) => abs(site, '/#restaurante');

export const restaurante = (site: URL) => ({
  '@type': 'Restaurant',
  '@id': idNegocio(site),
  name: n.nombre,
  alternateName: [n.nombreCorto, 'Rosticeria Superpollo'],
  description: 'Rosticería en Jalapilla, Rafael Delgado, Veracruz. Pollo rostizado, pollo a la parrilla, costillas a la leña y paquetes para llevar o a domicilio.',
  url: abs(site, '/'),
  telephone: n.telefonoE164,
  image: abs(site, '/og-super-pollo.jpg'),
  logo: abs(site, '/icon-512.png'),
  servesCuisine: ['Pollo rostizado', 'Comida mexicana'],
  currenciesAccepted: 'MXN',
  address: { '@type': 'PostalAddress', streetAddress: `${n.calle}, ${n.colonia}`, addressLocality: n.municipio, addressRegion: n.estado, postalCode: n.cp, addressCountry: 'MX' },
  geo: { '@type': 'GeoCoordinates', latitude: n.lat, longitude: n.lng },
  hasMap: n.maps,
  sameAs: [n.facebook, n.maps],
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '08:00', closes: '22:00' }],
  hasMenu: abs(site, '/menu/#carta'),
  potentialAction: { '@type': 'OrderAction', target: abs(site, '/pedir/') },
});

export const sitio = (site: URL) => ({ '@type': 'WebSite', '@id': abs(site, '/#sitio'), url: abs(site, '/'), name: n.nombre, inLanguage: 'es-MX', publisher: { '@id': idNegocio(site) } });

const item = (p: { nombre: string; precio: number | null; descripcion: string; incluye: string[] }) => ({
  '@type': 'MenuItem',
  name: p.nombre,
  description: p.incluye.length ? `${p.descripcion} Incluye: ${p.incluye.join(', ')}.` : p.descripcion,
  ...(p.precio ? { offers: { '@type': 'Offer', price: p.precio, priceCurrency: 'MXN' } } : {}),
});

export const carta = (site: URL) => ({
  '@type': 'Menu',
  '@id': abs(site, '/menu/#carta'),
  name: 'Carta de Rosticería Súper Pollo',
  inLanguage: 'es-MX',
  hasMenuSection: [
    { '@type': 'MenuSection', name: 'Paquetes con pollo grande', hasMenuItem: paquetes.map(item) },
    { '@type': 'MenuSection', name: 'Del asador', hasMenuItem: platillos.map(item) },
  ],
});

export const faq = (lista = preguntas) => ({ '@type': 'FAQPage', mainEntity: lista.map((q) => ({ '@type': 'Question', name: q.p, acceptedAnswer: { '@type': 'Answer', text: q.r } })) });

export const migas = (site: URL, nombre: string, ruta: string) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: abs(site, '/') },
    { '@type': 'ListItem', position: 2, name: nombre, item: abs(site, ruta) },
  ],
});
