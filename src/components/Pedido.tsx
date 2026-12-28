import { useEffect, useMemo, useRef, useState } from 'react';
import Counter from './react-bits/Counter';
import ClickSpark from './react-bits/ClickSpark';
import { leer, sumar, type Cantidades } from '../scripts/carrito';
import './Pedido.css';

export interface Opcion { id: string; nombre: string; precio: number | null; detalle: string; grupo: string; img: string }
interface Props { opciones: Opcion[]; salsas: string[]; whatsapp: string; telefono: string; telefonoE164: string; local: string }

const pesos = (n: number) => `$${n.toLocaleString('es-MX')}`;
const PASOS = ['Comida', 'A tu gusto', 'Dirección', 'Enviar'];
const TITULOS = ['¿Qué se te antoja?', '¿Cómo lo quieres?', '¿A dónde te lo llevamos?', 'Revisa y envía'];

// Lo que el negocio deja escoger en cada producto
const GUSTOS: Record<string, { pregunta: string; opciones: string[] }> = {
  'paquete-3': { pregunta: 'La pasta del Paquete 3', opciones: ['Codito', 'Espagueti'] },
  alitas: { pregunta: 'La salsa de las alitas', opciones: ['Con salsa encima', 'Sin salsa'] },
};

const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const abierto = () => {
  const h = Number(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Mexico_City', hour: 'numeric', hourCycle: 'h23' }).format(new Date()));
  return h >= 8 && h < 22;
};

const Pierna = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <path d="M20 29 9 40" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    <circle cx="7.5" cy="37.5" r="4" fill="#fff" /><circle cx="11" cy="41.5" r="4" fill="#fff" />
    <path d="M17 31C10 22 18 6 31 6c9 0 13 8 10 16-3 9-15 16-24 9z" fill="#b8480f" stroke="#2e0d08" strokeWidth="2.5" />
    <path d="M31 12c4 0 6 3 5 7" fill="none" stroke="#ffb35c" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export default function Pedido({ opciones, salsas, whatsapp, telefono, telefonoE164, local }: Props) {
  const [paso, setPaso] = useState(0);
  const [atras, setAtras] = useState(false);
  const [cant, setCant] = useState<Cantidades>({});
  const [gustos, setGustos] = useState<Record<string, string>>({});
  const [conSalsa, setConSalsa] = useState<string[]>([]);
  const [f, setF] = useState({ nombre: '', calle: '', referencias: '', nota: '' });
  const [error, setError] = useState('');
  const [enviado, setEnviado] = useState(false);
  const [cerrado, setCerrado] = useState(false);
  const pasoRef = useRef(0);
  const titulo = useRef<HTMLHeadingElement>(null);
  const cima = useRef<HTMLFormElement>(null);
  const charola = useRef<HTMLDivElement>(null);

  const muestra = (n: number) => {
    if (n === pasoRef.current) return;
    setAtras(n < pasoRef.current);
    pasoRef.current = n;
    setPaso(n);
    setError('');
    requestAnimationFrame(() => {
      titulo.current?.focus({ preventScroll: true });
      cima.current?.scrollIntoView({ behavior: quieto() ? 'auto' : 'smooth', block: 'start' });
    });
  };

  useEffect(() => {
    const id = new URLSearchParams(location.search).get('agregar');
    if (id && opciones.some((o) => o.id === id) && !leer()[id]) sumar(id, 1);
    history.replaceState({ paso: 0 }, '', location.pathname);
    setCerrado(!abierto());
    const lee = () => setCant(leer());
    // El botón Atrás del celular regresa un paso, no saca de la página
    const vuelve = (e: PopStateEvent) => muestra(Number(e.state?.paso ?? 0));
    lee();
    addEventListener('pedido', lee);
    addEventListener('storage', lee);
    addEventListener('popstate', vuelve);
    return () => { removeEventListener('pedido', lee); removeEventListener('storage', lee); removeEventListener('popstate', vuelve); };
  }, [opciones]);

  const elegidos = useMemo(() => opciones.filter((o) => cant[o.id]), [cant, opciones]);
  const piezas = elegidos.reduce((s, o) => s + cant[o.id], 0);
  const total = elegidos.reduce((s, o) => s + (o.precio ?? 0) * cant[o.id], 0);
  const porConfirmar = elegidos.filter((o) => o.precio === null);
  const conGusto = elegidos.filter((o) => GUSTOS[o.id]);

  const irA = (n: number) => { history.pushState({ paso: n }, ''); muestra(n); };

  /** Primer paso al que le falta algo, o -1 */
  const falta = () => (!elegidos.length ? 0 : !f.calle.trim() ? 2 : -1);

  const siguiente = (e?: React.SyntheticEvent) => {
    e?.preventDefault();
    if (paso === 0 && !elegidos.length) return setError('Agrega algo de comer para continuar.');
    if (paso === 2 && !f.calle.trim()) {
      setError('Escribe tu calle y número para saber a dónde llevarlo.');
      document.getElementById('calle')?.focus();
      return;
    }
    if (paso < 3) irA(paso + 1);
  };

  const cambia = (id: string, d: number, boton?: HTMLElement) => {
    setError('');
    setEnviado(false);
    setCant(sumar(id, d));
    const foto = boton?.closest('.plato')?.querySelector('img');
    const destino = charola.current;
    if (d < 0 || !foto || !destino || quieto()) return;
    // La foto vuela a la charola
    const a = foto.getBoundingClientRect(), b = destino.getBoundingClientRect();
    const copia = foto.cloneNode() as HTMLImageElement;
    copia.alt = '';
    copia.className = 'vuela';
    Object.assign(copia.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` });
    document.body.append(copia);
    const x = b.left + 24 - (a.left + a.width / 2), y = b.top + b.height / 2 - (a.top + a.height / 2);
    copia.animate([
      { transform: 'none', borderRadius: '1rem' },
      { transform: `translate(${x * 0.45}px, ${Math.min(y * 0.2, 0) - 50}px) scale(0.6) rotate(-8deg)`, borderRadius: '50%', offset: 0.45 },
      { transform: `translate(${x}px, ${y}px) scale(${48 / a.width})`, borderRadius: '50%', opacity: 0.7 },
    ], { duration: 560, easing: 'cubic-bezier(0.45, 0, 0.3, 1)' }).finished.finally(() => {
      copia.remove();
      destino.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'ease-out' });
    });
  };

  const campo = (k: keyof typeof f) => ({
    id: k, name: k, value: f[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setF({ ...f, [k]: e.target.value }); setError(''); setEnviado(false); },
  });

  // Lo escribe el cliente: sin precios ni total, porque el envío lo cotiza el negocio al contestar.
  const lista = (l: string[]) => l.join(', ').replace(/, ([^,]*)$/, ' y $1').toLowerCase();
  const mensaje = [
    ['¡Hola! Quiero pedir a domicilio:'],
    elegidos.map((o) => `• ${cant[o.id]} ${o.nombre}${gustos[o.id] ? ` (${gustos[o.id].toLowerCase()})` : ''}`),
    [...(conSalsa.length ? [`Salsas: ${lista(conSalsa)}`] : []), ...(f.nota.trim() ? [`Nota: ${f.nota.trim()}`] : [])],
    ['*Mi dirección:*', f.calle.trim(), ...(f.referencias.trim() ? [`Referencias: ${f.referencias.trim()}`] : []), ...(f.nombre.trim() ? [`Recibe: ${f.nombre.trim()}`] : [])],
    ['¿Cuánto sería en total con el envío?'],
  ].filter((b) => b.length).map((b) => b.join('\n')).join('\n\n');

  const alEnviar = (e: React.MouseEvent) => {
    const n = falta();
    if (n < 0) return setEnviado(true);
    e.preventDefault();
    irA(n);
    requestAnimationFrame(() => setError(n ? 'Escribe tu calle y número para saber a dónde llevarlo.' : 'Agrega algo de comer para continuar.'));
  };

  const vaciar = () => {
    elegidos.forEach((o) => sumar(o.id, -cant[o.id]));
    setGustos({});
    setConSalsa([]);
    setEnviado(false);
    irA(0);
  };

  return (
    <form className="pedido" onSubmit={siguiente} noValidate ref={cima}>
      <nav className="ruta" aria-label="Pasos del pedido" style={{ '--avance': paso / 3 } as React.CSSProperties}>
        <div className="ruta__via"><span className="ruta__lleno" /><span className="ruta__pierna"><span key={paso}><Pierna /></span></span></div>
        <ol>{PASOS.map((p, i) => (
          <li key={p}><button type="button" disabled={i >= paso} aria-current={i === paso ? 'step' : undefined} onClick={() => irA(i)}>
            <span className={`parada${i < paso ? ' parada--lista' : ''}`} aria-hidden="true">{i < paso && <svg viewBox="0 0 24 24"><path d="m5 12.5 4.6 4.6L19 7.5" /></svg>}</span>
            {p}{i < paso && <span className="oculto">, listo. Regresar a este paso</span>}
          </button></li>
        ))}</ol>
      </nav>

      <div className={`paso${atras ? ' paso--atras' : ''}`} key={paso}>
        <h2 ref={titulo} tabIndex={-1}>{TITULOS[paso]}</h2>

        {paso === 0 && (
          <ClickSpark sparkColor="#c91f17" sparkCount={8} sparkRadius={18} sparkSize={9} duration={380}>
            {[...new Set(opciones.map((o) => o.grupo))].map((g) => (
              <section className="grupo" key={g} aria-label={g}>
                <h3>{g}</h3>
                <ul className="platos">
                  {opciones.filter((o) => o.grupo === g).map((o, i) => {
                    const n = cant[o.id] ?? 0;
                    return (
                      <li className={`plato${n ? ' plato--si' : ''}`} key={o.id} style={{ '--i': i } as React.CSSProperties}>
                        <div className="plato__foto"><img src={o.img} alt="" width={440} height={440} />{n > 0 && <span className="plato__n" key={n} aria-hidden="true">{n}</span>}</div>
                        <strong>{o.nombre}</strong>
                        <p>{o.detalle}</p>
                        <div className="plato__pie">
                          <span className={o.precio === null ? 'plato__luego' : 'precio'}>{o.precio === null ? 'Precio al pedir' : pesos(o.precio)}</span>
                          <div className="canti" role="group" aria-label={`Cantidad de ${o.nombre}`}>
                            {n > 0 && <><button type="button" className="canti__menos" onClick={() => cambia(o.id, -1)} aria-label={`Quitar ${o.nombre}`}>−</button><output>{n}</output></>}
                            <button type="button" className={n ? 'canti__mas' : 'canti__mas canti__mas--todo'} onClick={(e) => cambia(o.id, 1, e.currentTarget)} aria-label={`Agregar ${o.nombre}`}>+</button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </ClickSpark>
        )}

        {paso === 1 && (
          <div className="hoja">
            {conGusto.map((o) => (
              <fieldset className="gusto" key={o.id}>
                <legend>{GUSTOS[o.id].pregunta}</legend>
                <div>{GUSTOS[o.id].opciones.map((v) => (
                  <label key={v}><input type="radio" name={o.id} checked={gustos[o.id] === v} onChange={() => setGustos({ ...gustos, [o.id]: v })} /><span>{v}</span></label>
                ))}</div>
              </fieldset>
            ))}
            <fieldset className="gusto gusto--salsas">
              <legend>¿Qué salsas quieres? <small>Elige una o varias</small></legend>
              <div>{salsas.map((s) => (
                <label key={s}><input type="checkbox" name="salsas" value={s} checked={conSalsa.includes(s)} onChange={(e) => { setEnviado(false); setConSalsa(salsas.filter((x) => (x === s ? e.target.checked : conSalsa.includes(x)))); }} /><span><i className={`salsa salsa--${s.toLowerCase()}`} aria-hidden="true" />{s}</span></label>
              ))}</div>
              <p className="ayuda">Si alguna lleva costo aparte, te lo decimos por WhatsApp.</p>
            </fieldset>
            <div className="campo">
              <label htmlFor="nota">¿Algo más que debamos saber? <small>Opcional</small></label>
              <textarea rows={3} placeholder="Ejemplo: el pollo bien doradito" {...campo('nota')} />
            </div>
          </div>
        )}

        {paso === 2 && (
          <div className="hoja">
            <div className="campo">
              <label htmlFor="calle">Calle, número y colonia</label>
              <input autoComplete="street-address" required aria-invalid={!!error} aria-describedby="calle-ayuda" {...campo('calle')} />
              <p id="calle-ayuda" className={error ? 'error' : 'ayuda'} role={error ? 'alert' : undefined}>{error || 'Te confirmamos por WhatsApp si llegamos y cuánto cuesta el envío.'}</p>
            </div>
            <div className="campo">
              <label htmlFor="referencias">Referencias <small>Opcional</small></label>
              <input placeholder="Ejemplo: portón azul, frente a la tienda" {...campo('referencias')} />
            </div>
            <div className="campo">
              <label htmlFor="nombre">¿Quién recibe? <small>Opcional</small></label>
              <input autoComplete="name" {...campo('nombre')} />
            </div>
          </div>
        )}

        {paso === 3 && (
          <div className="ticket">
            <ul>{elegidos.map((o) => (
              <li key={o.id}><img src={o.img} alt="" width={56} height={56} /><span><strong>{cant[o.id]} × {o.nombre}</strong>{gustos[o.id] && <em>{gustos[o.id]}</em>}</span><b>{o.precio === null ? 'Por confirmar' : pesos(o.precio * cant[o.id])}</b></li>
            ))}</ul>
            <button type="button" className="cambiar" onClick={() => irA(0)}>Cambiar comida</button>
            <dl>
              <div><dt>Lo llevamos a</dt><dd>{f.calle || 'Falta la dirección'}{f.referencias && <><br />{f.referencias}</>}{f.nombre && <><br />Recibe {f.nombre}</>}</dd></div>
              {conSalsa.length > 0 && <div><dt>Salsas</dt><dd>{conSalsa.join(', ')}</dd></div>}
              {f.nota && <div><dt>Nota</dt><dd>{f.nota}</dd></div>}
            </dl>
            <button type="button" className="cambiar" onClick={() => irA(2)}>Cambiar dirección</button>
            <div className="ticket__total"><span>Comida, sin envío</span><Counter value={total} prefix="$" locale="es-MX" fontSize="3.4rem" fontWeight={800} textColor="#211a17" intro={false} motionBlur={false} /></div>
            <p className="ayuda">{porConfirmar.length > 0 && `Falta sumar ${lista(porConfirmar.map((o) => o.nombre))}. `}El total con envío te lo confirmamos por WhatsApp.</p>
            {cerrado && <p className="aviso">Ahora estamos cerrados. Puedes enviarlo y te contestamos a partir de las 8:00 a. m.</p>}
            <a className="boton" href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(mensaje)}`} target="_blank" rel="noopener" onClick={alEnviar}>{enviado ? 'Abrir WhatsApp otra vez' : 'Enviar por WhatsApp'}</a>
            <div role="status">{enviado && <p className="aviso">Se abrió WhatsApp con tu pedido escrito. Falta que toques enviar ahí para que nos llegue. <button type="button" className="cambiar" onClick={vaciar}>Vaciar y empezar otro</button></p>}</div>
            <p className="ayuda">¿Prefieres llamar? Marca al <a href={`tel:${telefonoE164}`}>{telefono}</a>.</p>
          </div>
        )}
      </div>

      {paso < 3 && (
        <div className="charola">
          {error && paso === 0 && <p className="charola__error" role="alert">{error}</p>}
          <div className="charola__fotos" ref={charola}>
            {elegidos.length ? elegidos.slice(0, 4).map((o) => <img key={o.id} src={o.img} alt="" width={48} height={48} />) : <span className="charola__vacia"><Pierna /></span>}
          </div>
          <div className="charola__total"><span>{piezas ? `${piezas} ${piezas === 1 ? 'producto' : 'productos'}, sin envío` : 'Tu charola'}</span><Counter value={total} prefix="$" locale="es-MX" fontSize="1.9rem" fontWeight={800} textColor="#211a17" intro={false} motionBlur={false} /></div>
          {paso > 0 && <button className="boton boton--claro" type="button" onClick={() => irA(paso - 1)}>Atrás</button>}
          <button className="boton" type="submit">{paso === 2 ? 'Revisar' : 'Continuar'}</button>
        </div>
      )}
      {paso === 0 && <p className="local">¿Vienes al local? No hace falta pedir aquí: llega y pide en {local}. <a href="/ubicacion/">Cómo llegar</a></p>}
    </form>
  );
}
