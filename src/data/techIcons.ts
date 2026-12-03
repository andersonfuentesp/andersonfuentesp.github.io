import * as si from 'simple-icons';

// Logos de tecnologías (simple-icons). Solo se usa en build: no llega JS al cliente.
// Se dibujan en monocromo (currentColor) para mantener la sobriedad del sistema visual.
export function brandIconPath(slug: string): string | null {
  const icon = (si as unknown as Record<string, { path: string } | undefined>)[slug];
  return icon ? icon.path : null;
}
