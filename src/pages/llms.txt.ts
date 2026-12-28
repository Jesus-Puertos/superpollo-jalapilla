import type { APIRoute } from 'astro';
import { negocio as n, direccion, paquetes, platillos, preguntas } from '../data/negocio';

export const GET: APIRoute = ({ site }) => {
  const u = (p: string) => new URL(p, site).href;
  const linea = (p: (typeof platillos)[number]) => `- ${p.nombre}: ${p.precio ? `$${p.precio} MXN` : 'precio al pedir'}. ${p.incluye.length ? `Incluye ${p.incluye.join(', ')}.` : p.descripcion}`;
  const t = `# ${n.nombre}

> Rosticería en Jalapilla, municipio de Rafael Delgado, Veracruz, México. Vende pollo rostizado, pollo a la parrilla, costillas a la leña y paquetes para comer ahí, para llevar o a domicilio.

- Dirección: ${direccion}
- Referencia: ${n.referencia}
- Teléfono y WhatsApp: ${n.telefono}
- Horario: ${n.horario}
- Google Maps: ${n.maps}
- Facebook: ${n.facebook}

## Paquetes
${paquetes.map(linea).join('\n')}

## Del asador
${platillos.map(linea).join('\n')}

## Preguntas frecuentes
${preguntas.map((q) => `### ${q.p}\n${q.r}`).join('\n\n')}

## Páginas
- [Menú](${u('/menu/')}): carta completa con precios
- [Paquetes](${u('/paquetes/')}): comparación de paquetes
- [Costillas a la leña](${u('/costillas-a-la-lena/')}): qué llevan y cómo pedirlas
- [Pedir](${u('/pedir/')}): armar un pedido y enviarlo por WhatsApp
- [Ubicación](${u('/ubicacion/')}): dirección, horario y cómo llegar
- [Preguntas](${u('/preguntas-frecuentes/')})
`;
  return new Response(t, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
