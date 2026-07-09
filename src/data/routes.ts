import type { Lang } from './profile';

// Definición central de rutas. Cada página tiene un slug localizado por idioma.
// El id enlaza la versión ES y EN para el selector de idioma.
export interface RouteDef {
  id: 'home' | 'portfolio' | 'career' | 'expertise' | 'contact' | 'cv';
  label: Record<Lang, string>;
  path: Record<Lang, string>;
  hidden?: boolean; // no se muestra en la navegación
}

export const routes: RouteDef[] = [
  {
    id: 'home',
    label: { es: 'Perfil', en: 'Profile' },
    path: { es: '/', en: '/en/' },
  },
  {
    id: 'career',
    label: { es: 'Trayectoria', en: 'Career' },
    path: { es: '/trayectoria/', en: '/en/career/' },
  },
  {
    id: 'portfolio',
    label: { es: 'Portafolio', en: 'Portfolio' },
    path: { es: '/portafolio/', en: '/en/portfolio/' },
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
    id: 'cv',
    label: { es: 'CV', en: 'CV' },
    path: { es: '/cv/', en: '/en/cv/' },
    hidden: true,
  },
];

// Rutas visibles en la navegación (excluye las ocultas como el CV).
export const navRoutes: RouteDef[] = routes.filter((r) => !r.hidden);

export function routeById(id: RouteDef['id']): RouteDef {
  const r = routes.find((x) => x.id === id);
  if (!r) throw new Error(`Ruta desconocida: ${id}`);
  return r;
}

// Devuelve la URL equivalente en el otro idioma para la página actual.
export function altLangPath(id: RouteDef['id'], target: Lang): string {
  return routeById(id).path[target];
}
