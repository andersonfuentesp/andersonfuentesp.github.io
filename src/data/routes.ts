import type { Lang } from './profile';

// Definición central de rutas. Cada página tiene un slug localizado por idioma.
// El id enlaza la versión ES y EN para el selector de idioma.
export type RouteId = 'home' | 'portfolio' | 'career' | 'expertise' | 'contact' | 'cv' | 'case-pacifico' | 'notfound';

export interface RouteDef {
  id: RouteId;
  label: Record<Lang, string>;
  path: Record<Lang, string>;
  hidden?: boolean; // no se muestra en la navegación
  parent?: RouteId; // sección de la navegación que se marca como activa
}

export const routes: RouteDef[] = [
  {
    id: 'home',
    label: { es: 'Inicio', en: 'Home' },
    path: { es: '/', en: '/en/' },
  },
  {
    id: 'portfolio',
    label: { es: 'Portafolio', en: 'Portfolio' },
    path: { es: '/portafolio/', en: '/en/portfolio/' },
  },
  {
    id: 'career',
    label: { es: 'Trayectoria', en: 'Career' },
    path: { es: '/trayectoria/', en: '/en/career/' },
  },
  {
    id: 'expertise',
    label: { es: 'Expertise', en: 'Expertise' },
    path: { es: '/expertise/', en: '/en/expertise/' },
  },
  {
    id: 'contact',
    label: { es: 'Contacto', en: 'Contact' },
    path: { es: '/contacto/', en: '/en/contact/' },
  },
  {
    id: 'case-pacifico',
    label: { es: 'Caso Pacífico Seguros', en: 'Pacífico Seguros case' },
    path: { es: '/portafolio/pacifico-seguros/', en: '/en/portfolio/pacifico-seguros/' },
    hidden: true,
    parent: 'portfolio',
  },
  {
    // El CV sigue construido pero fuera de la navegación, para reactivarlo cuando se necesite.
    id: 'cv',
    label: { es: 'CV', en: 'CV' },
    path: { es: '/cv/', en: '/en/cv/' },
    hidden: true,
  },
  {
    // Página 404 (única para ambos idiomas); el selector de idioma lleva al inicio.
    id: 'notfound',
    label: { es: 'Página no encontrada', en: 'Page not found' },
    path: { es: '/', en: '/en/' },
    hidden: true,
  },
];

// Rutas que se publican en el sitemap (las ocultas como el CV o la 404 quedan fuera).
export const sitemapRoutes: RouteDef[] = routes.filter((r) => r.id !== 'cv' && r.id !== 'notfound');

// Rutas visibles en la navegación (excluye las ocultas como el CV).
export const navRoutes: RouteDef[] = routes.filter((r) => !r.hidden);

export function routeById(id: RouteId): RouteDef {
  const r = routes.find((x) => x.id === id);
  if (!r) throw new Error(`Ruta desconocida: ${id}`);
  return r;
}

// Devuelve la URL equivalente en el otro idioma para la página actual.
export function altLangPath(id: RouteId, target: Lang): string {
  return routeById(id).path[target];
}
