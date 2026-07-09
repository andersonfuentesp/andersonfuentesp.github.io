import * as si from 'simple-icons';

// Mapea la etiqueta mostrada al slug de simple-icons (solo build-time; no llega JS al cliente).
const slugByLabel: Record<string, string> = {
  '.NET / C#': 'siDotnet',
  '.NET': 'siDotnet',
  'Java / Spring': 'siSpring',
  'Java': 'siOpenjdk',
  'Spring Boot': 'siSpringboot',
  'Python': 'siPython',
  'Node.js': 'siNodedotjs',
  'Laravel': 'siLaravel',
  'Angular': 'siAngular',
  'React.js': 'siReact',
  'React': 'siReact',
  'Next.js': 'siNextdotjs',
  'Docker': 'siDocker',
  'PostgreSQL': 'siPostgresql',
  'MySQL': 'siMysql',
  'Git': 'siGit',
  'BigQuery': 'siGooglebigquery',
  'UiPath': 'siUipath',
  'Selenium': 'siSelenium',
  'Linux': 'siLinux',
  'PHP': 'siPhp',
};

export interface TechIcon {
  path: string;
  hex: string;
}

export function techIcon(label: string): TechIcon | null {
  const slug = slugByLabel[label];
  if (!slug) return null;
  const icon = (si as Record<string, { path: string; hex: string } | undefined>)[slug];
  if (!icon) return null;
  return { path: icon.path, hex: `#${icon.hex}` };
}
