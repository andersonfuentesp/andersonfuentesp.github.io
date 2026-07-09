# andersonfuentesp.github.io

Portafolio profesional de **Anderson Fuentes** — Senior Backend Engineer.
Sitio ejecutivo, bilingüe (ES/EN), construido con **Astro + Tailwind CSS + TypeScript** y desplegado en **GitHub Pages**.

## Desarrollo

```bash
npm install      # instalar dependencias (una sola vez)
npm run dev      # servidor local en http://localhost:4321
npm run build    # generar sitio estático en dist/
npm run preview  # previsualizar el build
```

## Estructura

```
public/                  Recursos estáticos (foto, logos, favicon)
src/
  data/
    profile.ts           Contenido bilingüe (experiencia, skills, etc.) — fuente única
    routes.ts            Definición de rutas y slugs por idioma
  layouts/Base.astro     Layout base (head, SEO, header, footer)
  components/            Secciones reutilizables (Hero, Experience, Skills, ...)
    pages/               Ensamblado de cada página (Home, Career, Portfolio, Expertise, Contact, CV)
  styles/global.css      Tema ejecutivo (paleta, tipografías, utilidades)
  pages/                 Rutas Astro (ES en raíz, EN bajo /en/)
```

## Rutas

| Página      | Español         | English            |
|-------------|-----------------|--------------------|
| Perfil      | `/`             | `/en/`             |
| Trayectoria | `/trayectoria/` | `/en/career/`      |
| Portafolio  | `/portafolio/`  | `/en/portfolio/`   |
| Expertise   | `/expertise/`   | `/en/expertise/`   |
| Contacto    | `/contacto/`    | `/en/contact/`     |
| CV          | `/cv/`          | `/en/cv/`          |

## Editar contenido

Casi todo el contenido vive en [`src/data/profile.ts`](src/data/profile.ts).
Editar ahí actualiza ambos idiomas y todas las páginas.

- **Foto de perfil:** `public/anderson-fuentes.jpg`
- **CV digital:** página `/cv/` generada desde los mismos datos, con opción de imprimir/descargar como PDF desde el navegador

## Despliegue

`git push` a la rama `main` dispara el workflow de GitHub Actions
([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) que construye y publica en GitHub Pages.

> En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
