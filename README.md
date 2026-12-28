# Liga Antiguos Alumnos El Pilar · Temporada 2026-27

Aplicación web modular y responsiva para el seguimiento de la **Liga Antiguos Alumnos El Pilar (Colegio Nuestra Señora del Pilar, C/ Castelló 56, Madrid)**.

## Estructura del proyecto

- `index.html` — Estructura principal, cabecera con logo oficial, buscador global de equipos y barra de pestañas.
- `styles.css` — Paleta institucional del club (`#0033A0`, `#001F66`, `#FFFFFF`, `#F4F6FA`, `#D4AF37`) y diseño adaptable a móvil y escritorio.
- `data.js` — **Único archivo que debes editar cada semana** para actualizar clasificaciones, resultados, horarios, Pichichi, MVPs, aplazados, sanciones y normativa.
- `app.js` — Lógica interactiva (navegación por pestañas, selector de grupos de Segunda División, comparativa automática de 4º y 7º clasificados, buscador global de equipos, modal de ficha rápida y buscador/acordeones de normativa).
- `assets/logo-liga.jpg` — Logo oficial de la competición (recortado limpiamente a partir del original).

## Cómo actualizar una jornada

1. Abre `data.js` con cualquier editor de texto.
2. Localiza la división correspondiente (`dh`, `primera`, o `segunda.groups.g1` / `g2` / `g3`).
3. Actualiza:
   - `standings` (clasificación: `{ pos, team, pj, pg, pe, pp, gf, gc, pts }`). La diferencia de goles (`dg`) se calcula automáticamente.
   - `lastResults` (resultados de la última jornada).
   - `nextMatches` (horarios de la próxima jornada).
   - `pichichi`, `mvp`, `notices` y `postponed`.
4. Ya está configurado `meta.dataStatus = "official"` con los datos oficiales de la carpeta `2026-27` (DH J8, 1ª J9 y 2ª J8). Si alguna vez quieres mostrar un aviso temporal en portada, cambia `meta.dataStatus` a `"pending"` y escribe `meta.dataStatusMessage`.

## Cómo abrir la aplicación

Puedes abrir `index.html` directamente en tu navegador o servir la carpeta con cualquier servidor estático local (por ejemplo `python -m http.server` o Live Server en VS Code).

## App instalable (PWA) y publicación online

La web está configurada como **Progressive Web App (PWA)**: incluye `manifest.webmanifest`, `sw.js` (funcionamiento sin conexión + actualización automática de `data.js` al haber internet), iconos oficiales (`assets/icon-180.png`, `192`, `512` y `maskable`) y botón **«Instalar app»** en la cabecera.

Una vez publicada con `https://`:
- **Android / Chrome / Edge:** pulsar **Instalar app** (o menú ⋮ → *Instalar aplicación*).
- **iPhone / iPad (Safari):** pulsar **Instalar app** para ver los pasos (*Compartir → Añadir a pantalla de inicio*).

### Opciones gratuitas para publicarla
1. **GitHub Pages (recomendado para actualizar jornadas desde aquí):** sube esta carpeta a un repositorio público de GitHub y activa *Settings → Pages → Deploy from branch (main)*. Ya incluye el archivo `.nojekyll`.
2. **Netlify Drop (en 30 segundos sin cuentas técnicas):** entra en `https://app.netlify.com/drop` y arrastra la carpeta completa `liga-aaa-pilar-2026-27`.

## Canal oficial de la liga

`ligaantiguosalumnos@nspilar.com`
