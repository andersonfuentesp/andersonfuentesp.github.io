# andersonfuentesp.github.io

Portafolio profesional de **Anderson Fuentes** — Senior Backend Engineer · Tech Lead.
Sitio ejecutivo y bilingüe (ES/EN), construido con **Astro + Tailwind CSS + TypeScript** y desplegado en **GitHub Pages**.

## Desarrollo

```bash
npm install      # instalar dependencias (una sola vez)
npm run dev      # servidor local en http://localhost:4321
npm run build    # generar sitio estático en dist/
npm run preview  # previsualizar el build
```

## Estructura

```
public/                    Recursos estáticos (foto, logos, favicon)
src/
  data/
    profile.ts             Contenido bilingüe (perfil, experiencia, proyectos, expertise) — fuente única
    pacifico.ts            Caso de estudio Pacífico Seguros (contenido depurado para web pública)
    routes.ts              Rutas y slugs por idioma
    icons.ts               Iconografía de línea (solo build)
    techIcons.ts           Logos de tecnologías vía simple-icons (solo build)
  layouts/Base.astro       Layout base (SEO, hreflang, schema.org, header, footer)
  components/
    home/                  Bloques de la portada (Cover, ValuePillars, FeaturedCase, CareerSnapshot)
    pages/                 Ensamblado de cada página
    …                      Piezas reutilizables (PortfolioOverview, FeatureCaseCard, LeadershipHub, TechWall, …)
  styles/global.css        Sistema visual "Ink & Signal" (tokens claro/oscuro, tipografía Geist)
  pages/                   Rutas Astro (ES en raíz, EN bajo /en/)
```

## Rutas

| Página                 | Español                          | English                             |
|------------------------|----------------------------------|-------------------------------------|
| Inicio                 | `/`                              | `/en/`                              |
| Portafolio             | `/portafolio/`                   | `/en/portfolio/`                    |
| Caso Pacífico Seguros  | `/portafolio/pacifico-seguros/`  | `/en/portfolio/pacifico-seguros/`   |
| Trayectoria            | `/trayectoria/`                  | `/en/career/`                       |
| Expertise              | `/expertise/`                    | `/en/expertise/`                    |
| Contacto               | `/contacto/`                     | `/en/contact/`                      |
| CV (oculto)            | `/cv/`                           | `/en/cv/`                           |

## Editar contenido

Casi todo el contenido vive en [`src/data/profile.ts`](src/data/profile.ts); el caso de estudio, en
[`src/data/pacifico.ts`](src/data/pacifico.ts). Editar ahí actualiza ambos idiomas y todas las páginas.

- **Foto de perfil:** `public/anderson-fuentes.jpg`
- **CV digital:** página `/cv/` generada desde los mismos datos (fuera de la navegación), con opción de imprimir/descargar como PDF

## Despliegue

`git push` a la rama `main` dispara el workflow de GitHub Actions
([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) que construye y publica en GitHub Pages.

> En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
