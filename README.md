# WENBYA — Portafolio web

Sitio de una sola página (Next.js 14 + App Router + Tailwind CSS) con portafolio de demos
reales, paquetes de precios, proceso de trabajo, planes de mantenimiento y cotizador
inteligente con envío por formulario o WhatsApp.

## Requisitos

- Node.js 20+
- npm 10+

## Desarrollo

```bash
npm install
npm run dev          # http://localhost:3000
```

## Scripts

| Script | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción para **Vercel / Node** (incluye la API heredada `/api/contact`) |
| `npm run build:pages` | Export estático para **GitHub Pages** (carpeta `out/`, basePath configurable) |
| `npm start` | Sirve el build de Vercel/Node en local |
| `npm run lint` | Lint de Next.js |

## Variables de entorno

Copia `.env.example` a `.env.local` y ajusta:

| Variable | Ámbito | Descripción |
| --- | --- | --- |
| `NEXT_PUBLIC_WHATSAPP_PHONE` | Cliente + servidor | WhatsApp internacional sin `+` (por defecto `51962694478`). **La usan los botones del navegador**, por eso es `NEXT_PUBLIC_`. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Cliente + servidor | Correo mostrado en el sitio (`ventas@wenbya.online`). |
| `NEXT_PUBLIC_SITE_URL` | Cliente + servidor | URL pública (metadata/Open Graph), `https://wenbya.online`. |
| `CONTACT_EMAIL` | Solo servidor | Destinatario del endpoint API heredado (`ventas@wenbya.online`). |
| `RESEND_API_KEY` | Solo servidor | (Opcional) endpoint API heredado. El formulario del sitio usa Formspree. |

El formulario envía los mensajes a `https://formspree.io/f/xyejegee`. Configura
`ventas@wenbya.online` como destinatario del formulario y verifica ese correo en
Formspree. Si restringes los dominios permitidos, agrega `wenbya.online`.

## Despliegue

### Vercel (recomendado)

1. En [vercel.com/new](https://vercel.com/new) importa el repositorio `Enrique033/Portafolio_Web`.
2. Framework: **Next.js** (detectado automáticamente) · Build: `npm run build` · Output: `.next`.
3. En *Settings → Environment Variables* agrega `NEXT_PUBLIC_WHATSAPP_PHONE`,
   `NEXT_PUBLIC_CONTACT_EMAIL` y `NEXT_PUBLIC_SITE_URL` con los valores de `.env.example`.
4. Deploy. El formulario usa Formspree tanto en este destino como en export estático.

### GitHub Pages (sitio estático)

El workflow `.github/workflows/deploy-pages.yml` publica en
<https://wenbya.online/> en cada push a `main`.

En *Settings → Pages* deja **Source: GitHub Actions** (el workflow estático genera `out/`).

Notas de este destino:

- `output: 'export'` + `basePath`/`assetPrefix` vacíos para servir desde el dominio raíz,
  con imágenes sin optimizar (no afecta al build de Vercel).
- El formulario envía directamente a Formspree, por lo que funciona en el export estático.
- Las variables del workflow permiten sobreescribir el número, el correo mostrado y
  la URL pública cuando sea necesario.
- En GitHub, configura `wenbya.online` en *Settings → Pages*. En Hostinger, apunta el
  dominio raíz (`@`) a las IP de GitHub Pages: `185.199.108.153`, `185.199.109.153`,
  `185.199.110.153` y `185.199.111.153`. Opcionalmente, configura `www` como CNAME a
  `Enrique033.github.io`.

## Estructura

```
app/                 Rutas App Router (page.jsx, layout.jsx, api/contact/route.js)
components/home/     Secciones de la portada
components/shared/   Reveal, Icon, WhatsAppFloating
data/                portfolioData.js (paquetes, proyectos, contacto) y themeConfig.js
scripts/             build-pages.mjs (export estático para GitHub Pages)
public/.nojekyll     Evita que Jekyll procese `_next` en GitHub Pages
```