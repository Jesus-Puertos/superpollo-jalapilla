# Rosticería Súper Pollo

Sitio multipágina (MPA) en Astro. React solo se carga donde hay interacción.

```powershell
npm install
npm run dev
npm run build
```

- **Precios, horario, teléfono y preguntas:** `src/data/negocio.ts`. Actualiza páginas, datos estructurados y `llms.txt` a la vez.
- **Dominio:** `astro.config.mjs` o la variable `SITE_URL`.
- **Fotos:** `src/assets/fotos/`. Prompts en `PROMPTS-IMAGENES.md`.
- **Pedido entre páginas:** `src/scripts/carrito.ts` (se guarda en el navegador).
- **React Bits** (`src/components/react-bits/`): Counter y ClickSpark. Licencia MIT + Commons Clause.
- `originales/` guarda los volantes de donde salieron las imágenes y no se publica.
