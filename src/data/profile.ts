// Contenido bilingüe del portafolio. Fuente única de verdad para ES/EN.
// Editar aquí actualiza ambos idiomas y todas las páginas.
import type { IconName } from './icons';

export type { IconName };
export type Lang = 'es' | 'en';
export type L<T = string> = Record<Lang, T>;

// Devuelve el valor en el idioma pedido, sea un texto fijo o un par ES/EN.
export function loc<T>(value: T | L<T>, lang: Lang): T {
  if (value && typeof value === 'object' && !Array.isArray(value) && 'es' in (value as object)) {
    return (value as L<T>)[lang];
  }
  return value as T;
}

export interface Metric {
  value: string | L;
  label: L;
  source?: L;
  icon?: IconName;
}

export interface ExperienceItem {
  role: L;
  company: string;
  client?: string; // cliente final cuando se trabaja vía consultora
  context: L;
  period: L;
  current?: boolean;
  metric?: Metric;
  highlights: L<string[]>;
  stack: string[];
}

export interface CertItem {
  name: string | L;
  short?: string | L; // nombre breve para la franja de la portada
  issuer: string;
  year: string;
  url?: string;
  logo: string; // ruta al logo de la entidad emisora
  kind: 'professional' | 'academic';
}

export interface EducationItem {
  title: L;
  org: string;
  period: string;
  honor?: L; // distinción académica, destacada como insignia
  lines?: L<string[]>;
}

// Etiquetas de stack escritas en español que deben traducirse en la versión en inglés.
const stackEn: Record<string, string> = {
  'Arquitectura de software': 'Software architecture',
  'Desarrollo distribuido': 'Distributed development',
  'Jobs batch': 'Batch jobs',
  'Liderazgo técnico': 'Technical leadership',
  'Microservicios': 'Microservices',
};

export function stackLabel(item: string, lang: Lang): string {
  return lang === 'en' ? (stackEn[item] ?? item) : item;
}

// ===== Identidad y contacto =====
export const contact = {
  name: 'Anderson Fuentes',
  location: { es: 'Lima, Perú', en: 'Lima, Peru' } as L,
  email: 'andersonfuent@gmail.com',
  linkedin: 'https://www.linkedin.com/in/andersonfuentes',
  linkedinHandle: 'in/andersonfuentes',
  github: 'https://github.com/andersonfuentesp',
  githubHandle: 'andersonfuentesp',
  photo: '/anderson-fuentes.jpg',
};

export const hero = {
  name: 'Anderson Fuentes',
  title: { es: 'Tech Lead', en: 'Tech Lead' } as L,
  statement: {
    es: 'Lidero plataformas backend y automatización inteligente de misión crítica.',
    en: 'I lead mission-critical backend platforms and intelligent automation.',
  } as L,
  // Fragmento del enunciado que se resalta con el degradado de acento.
  highlight: { es: 'misión crítica', en: 'mission-critical' } as L,
  summary: {
    es: 'Ingeniero de Sistemas colegiado con más de cinco años en consultoría, seguros, banca y Big Four. Diseño arquitecturas de microservicios en la nube y soluciones de automatización con RPA e IA, con la calidad y la seguridad como criterio de salida.',
    en: 'Chartered Systems Engineer with 5+ years across consulting, insurance, banking and the Big Four. I design cloud microservice architectures and automation solutions with RPA and AI, with quality and security as exit criteria.',
  } as L,
  // Capacidades que se muestran en la portada (amplitud: backend, cloud, automatización y datos).
  capabilities: [
    { icon: 'code', label: { es: 'Backend y APIs', en: 'Backend & APIs' } },
    { icon: 'cloud', label: { es: 'Cloud y DevOps', en: 'Cloud & DevOps' } },
    { icon: 'bot', label: { es: 'Automatización e IA', en: 'Automation & AI' } },
    { icon: 'database', label: { es: 'Datos', en: 'Data' } },
  ] as { icon: IconName; label: L }[],
  role: {
    label: { es: 'Rol actual', en: 'Current role' } as L,
    // Espacios no separables: el cargo solo se parte después del guion ("Tech Lead" no se corta).
    value: { es: 'Senior Engineer\u00a0– Tech\u00a0Lead', en: 'Senior Engineer\u00a0– Tech\u00a0Lead' } as L,
    org: { es: 'Banco de Crédito del Perú', en: 'Banco de Crédito del Perú' } as L,
    via: { es: 'vía NTT\u00a0DATA', en: 'via NTT\u00a0DATA' } as L,
  },
  // Ficha de la portada: sin idiomas (solo ubicación, colegiatura y formación).
  credentials: [
    { icon: 'map-pin', label: { es: 'Ubicación', en: 'Location' }, value: { es: 'Lima, Perú', en: 'Lima, Peru' } },
    { icon: 'shield', label: { es: 'Colegiatura', en: 'Registration' }, value: { es: 'CIP N.º 373783', en: 'CIP No. 373783' } },
    {
      icon: 'graduation',
      label: { es: 'Formación', en: 'Education' },
      value: { es: 'Ingeniería de Sistemas', en: 'Systems Engineering' },
      honor: { es: 'Summa Cum Laude', en: 'Summa Cum Laude' },
    },
  ] as { icon: IconName; label: L; value: L; honor?: L }[],
  degree: { es: 'Ingeniero de Sistemas', en: 'Systems Engineer' } as L,
  cip: 'CIP N.º 373783',
};

// Organizaciones para la franja "Experiencia en".
export const employers = ['NTT DATA', 'BCP', 'Pacífico Seguros', 'Interbank', 'EY', 'Brightcomms'];

// ===== Inicio =====
// Solo cifras propias y públicas: ningún dato operativo de clientes.
export const homeKpis: Metric[] = [
  {
    value: '5+',
    label: { es: 'años construyendo y liderando soluciones backend', en: 'years building and leading backend solutions' },
    source: { es: '2021 – hoy', en: '2021 – today' },
    icon: 'calendar',
  },
  {
    value: '60+',
    label: { es: 'proyectos entregados en producción', en: 'projects delivered to production' },
    source: { es: 'Perú y LATAM', en: 'Peru & LATAM' },
    icon: 'layers',
  },
  {
    value: '6+',
    label: { es: 'países en LATAM y Centroamérica', en: 'countries across LATAM & Central America' },
    source: { es: 'Remoto y presencial', en: 'Remote and on-site' },
    icon: 'globe',
  },
  {
    value: '+40%',
    label: { es: 'productividad operativa lograda con automatización', en: 'operational productivity gained through automation' },
    source: { es: 'EY · Tax Technology', en: 'EY · Tax Technology' },
    icon: 'activity',
  },
];

export const profileSummary: L = {
  es: 'Combino profundidad técnica con criterio de negocio: diseño la solución junto a arquitectura, la llevo a producción con el equipo y la explico en el idioma de quien la necesita. Así he trabajado en plataformas de seguros, banca y consultoría Big Four.',
  en: 'I pair technical depth with business judgment: I shape the solution with architecture, take it to production with the team and explain it in the language of whoever needs it. That is how I have worked on insurance, banking and Big Four consulting platforms.',
};

export const valuePillars: { icon: IconName; title: L; desc: L }[] = [
  {
    icon: 'layers',
    title: { es: 'Arquitectura con criterio de negocio', en: 'Architecture with business judgment' },
    desc: {
      es: 'Contratos API-First, microservicios reactivos y mensajería orientada a eventos, diseñados junto a arquitectura empresarial para evolucionar sin romper a quienes los consumen.',
      en: 'API-first contracts, reactive microservices and event-driven messaging, designed with enterprise architecture to evolve without breaking their consumers.',
    },
  },
  {
    icon: 'bot',
    title: { es: 'Automatización inteligente', en: 'Intelligent automation' },
    desc: {
      es: 'RPA, IA y Power Platform para rediseñar operaciones completas, no tareas aisladas: +40% de productividad en EY.',
      en: 'RPA, AI and Power Platform to redesign whole operations, not isolated tasks: +40% productivity at EY.',
    },
  },
  {
    icon: 'shield',
    title: { es: 'Entrega con calidad y seguridad', en: 'Delivery with quality and security' },
    desc: {
      es: 'Del contrato al pase a producción: TDD, CI/CD, DAST y Ethical Hacking como criterio de salida.',
      en: 'From contract to production: TDD, CI/CD, DAST and ethical hacking as exit criteria.',
    },
  },
  {
    icon: 'users',
    title: { es: 'Liderazgo técnico y negocio', en: 'Technical leadership and business' },
    desc: {
      es: 'Estándares de ingeniería, documentación para operar y traspasar, acompañamiento a desarrolladores y reportes en el lenguaje del negocio.',
      en: 'Engineering standards, documentation to run and hand over, developer coaching and reporting in the language of the business.',
    },
  },
];

export const careerMilestones: { period: L; org: string; via?: string; role: L; note: L; current?: boolean }[] = [
  {
    period: { es: '2021 – 2025', en: '2021 – 2025' },
    org: 'Ernst & Young (EY)',
    role: { es: 'De Asistente Junior a Analista Encargado', en: 'From Junior Associate to Lead Analyst' },
    note: {
      es: 'Cuatro roles en Tax Technology & Transformation: automatización, plataforma .NET para más de 600 usuarios e integración con SUNAT.',
      en: 'Four roles in Tax Technology & Transformation: automation, a .NET platform for 600+ users and SUNAT integration.',
    },
  },
  {
    period: { es: '2023', en: '2023' },
    org: 'Brightcomms',
    role: { es: 'Software Engineer Semi Senior · remoto', en: 'Semi Senior Software Engineer · remote' },
    note: {
      es: 'Modernización de una plataforma B2B con Java y Spring Boot en Azure, y APIs bajo OWASP y OAuth/JWT.',
      en: 'Modernized a B2B platform with Java and Spring Boot on Azure, plus APIs under OWASP and OAuth/JWT.',
    },
  },
  {
    period: { es: '2025 – 2026', en: '2025 – 2026' },
    org: 'Interbank',
    via: 'EVOL (TSnet)',
    role: { es: 'Software Engineer Semi Senior', en: 'Semi Senior Software Engineer' },
    note: {
      es: 'Core bancario distribuido, controles AML/PLAFT y pases certificados sobre Azure.',
      en: 'Distributed banking core, AML/PLAFT controls and certified releases on Azure.',
    },
  },
  {
    period: { es: '2026', en: '2026' },
    org: 'Pacífico Seguros',
    via: 'IDM Technology',
    role: { es: 'Senior Backend Engineer', en: 'Senior Backend Engineer' },
    note: {
      es: 'Plataforma de notificaciones de su canal digital de autoservicio, sobre Azure.',
      en: 'Notification platform for its self-service digital channel, on Azure.',
    },
  },
  {
    period: { es: '2026 – hoy', en: '2026 – today' },
    org: 'Banco de Crédito del Perú',
    via: 'NTT DATA',
    role: { es: 'Senior Engineer – Tech Lead', en: 'Senior Engineer – Tech Lead' },
    note: {
      es: 'Liderazgo técnico de soluciones backend y cloud para la banca.',
      en: 'Technical leadership of backend and cloud solutions for banking.',
    },
    current: true,
  },
];

// ===== Trayectoria =====
export const profileStats: Metric[] = [
  { value: '5+', label: { es: 'años de experiencia', en: 'years of experience' } },
  { value: '60+', label: { es: 'proyectos entregados', en: 'projects delivered' } },
  { value: '6+', label: { es: 'países en LATAM y Centroamérica', en: 'countries across LATAM & Central America' } },
  { value: '4', label: { es: 'roles en EY, con promociones', en: 'roles at EY, through promotions' } },
];

export const experience: ExperienceItem[] = [
  {
    role: { es: 'Senior Engineer – Tech Lead', en: 'Senior Engineer – Tech Lead' },
    company: 'NTT DATA',
    client: 'Banco de Crédito del Perú',
    context: {
      es: 'Consultora global de servicios de TI y transformación digital del Grupo NTT.',
      en: 'Global IT services and digital transformation consultancy, part of NTT Group.',
    },
    period: { es: 'Dic. 2026 – Actualidad', en: 'Dec 2026 – Present' },
    current: true,
    highlights: {
      es: [
        'Liderazgo técnico de soluciones backend y cloud para el Banco de Crédito del Perú: arquitectura, estándares de ingeniería y calidad de entrega.',
        'Acompañamiento técnico y mentoring del equipo de desarrollo, con foco en buenas prácticas, seguridad y despliegues confiables.',
      ],
      en: [
        'Technical leadership of backend and cloud solutions for Banco de Crédito del Perú: architecture, engineering standards and delivery quality.',
        'Technical coaching and mentoring of the development team, focused on best practices, security and reliable deployments.',
      ],
    },
    stack: ['Liderazgo técnico', 'Arquitectura de software', 'Microservicios', 'Cloud', 'CI/CD'],
  },
  {
    role: { es: 'Senior Backend Engineer', en: 'Senior Backend Engineer' },
    company: 'IDM Technology',
    client: 'Pacífico Seguros',
    context: {
      es: 'Consultora de TI · chapter de backend digital de Mi Espacio Pacífico, el canal de autoservicio de los clientes.',
      en: 'IT consultancy · digital backend chapter of Mi Espacio Pacífico, the customer self-service channel.',
    },
    period: { es: 'Jul. 2026 – Dic. 2026', en: 'Jul 2026 – Dec 2026' },
    metric: { value: '8', label: { es: 'iniciativas en producción', en: 'initiatives in production' } },
    highlights: {
      es: [
        'Diseño API-First y puesta en producción de los servicios centrales de la plataforma de notificaciones push de Mi Espacio Pacífico: microservicios reactivos (Java 17, Spring WebFlux) en AKS, mensajería en Azure Service Bus y APIs en Azure API Management.',
        'Migración de toda la base de clientes desde la solución anterior, en ventanas nocturnas de producción, con script idempotente, plan de reversa y sin interrumpir el servicio.',
        'Campañas masivas y segmentadas sobre tópicos de Azure Service Bus, con segmentos cargados por archivo.',
        'Actualización a Spring Boot 4 con las vulnerabilidades de dependencias en cero, y DAST y Ethical Hacking conformes antes de cada pase.',
        'Integración de canales de IA conversacional mediante fachadas gobernadas en Azure API Management.',
      ],
      en: [
        'Designed the API-first contracts and shipped the core services of the Mi Espacio Pacífico push notification platform: reactive microservices (Java 17, Spring WebFlux) on AKS, Azure Service Bus messaging and Azure API Management APIs.',
        'Migrated the entire customer base from the legacy solution across overnight production windows, with an idempotent script, a rollback plan and no service disruption.',
        'Enabled mass and segmented campaigns on Azure Service Bus topics, with file-based audience segments.',
        'Upgraded the services to Spring Boot 4 with zero dependency vulnerabilities, passing DAST and ethical hacking reviews before every release.',
        'Integrated conversational AI channels through governed Azure API Management facades.',
      ],
    },
    stack: ['Java 17', 'Spring WebFlux', 'AKS', 'Azure Service Bus', 'Azure API Management', 'Azure SQL', 'Terraform', 'GitHub Actions'],
  },
  {
    role: { es: 'Software Engineer Semi Senior', en: 'Semi Senior Software Engineer' },
    company: 'EVOL (TSnet)',
    client: 'Interbank',
    context: {
      es: 'Consultoría de tecnología y servicios TI para banca y corporaciones.',
      en: 'Technology consulting and IT services for banking and corporations.',
    },
    period: { es: 'Dic. 2025 – May. 2026', en: 'Dec 2025 – May 2026' },
    highlights: {
      es: [
        'Evolución del componente distribuido del core bancario, en coordinación con los sistemas host (mainframe) de la entidad, aplicando arquitectura de software y principios de bajo acoplamiento con pruebas automatizadas de alta cobertura.',
        'Orquestación de despliegues y pases a certificación (UAT) sobre Microsoft Azure, validando estabilidad, seguridad y arquitectura previo a producción.',
        'Reglas, validaciones y controles de calidad sobre el core bancario con Stored Procedures y jobs/batches críticos para cumplimiento AML/PLAFT, reforzando trazabilidad y auditabilidad.',
        'Diseño y ejecución de flujos ETL entre los componentes host y distribuido con SQL Server Integration Services (SSIS), optimizando la disponibilidad de datos para reportes regulatorios.',
        'Gestión del proyecto bajo Scrum liderando ceremonias clave, con administración en Jira (historias, tareas, bugs) y pases DEV/UAT/PROD con runbooks y validaciones post-release.',
      ],
      en: [
        'Evolved the distributed component of the banking core in coordination with the bank’s host (mainframe) systems, applying software architecture and low-coupling principles with high-coverage automated testing.',
        'Orchestrated deployments and UAT promotions on Microsoft Azure, validating stability, security and architecture before production.',
        'Rules, validations and quality controls over the banking core with stored procedures and critical jobs/batches for AML/PLAFT compliance, reinforcing traceability and auditability.',
        'Designed and executed ETL flows between the host and distributed components with SQL Server Integration Services (SSIS), optimizing data availability for regulatory reporting.',
        'Managed delivery under Scrum leading key ceremonies, with Jira administration (stories, tasks, bugs) and DEV/UAT/PROD releases with runbooks and post-release validations.',
      ],
    },
    stack: ['Arquitectura de software', 'Desarrollo distribuido', 'Stored Procedures', 'Jobs batch', 'SSIS', 'Azure', 'Jira · Scrum'],
  },
  {
    role: { es: 'Analista Encargado — Tax Technology & Transformation', en: 'Lead Analyst — Tax Technology & Transformation' },
    company: 'Ernst & Young (EY)',
    context: {
      es: 'Líder global de las Big Four en auditoría, impuestos y consultoría.',
      en: 'Global Big Four leader in audit, tax and consulting.',
    },
    period: { es: 'Ene. 2025 – Dic. 2025', en: 'Jan 2025 – Dec 2025' },
    metric: { value: '+40%', label: { es: 'productividad del área', en: 'area productivity' } },
    highlights: {
      es: [
        'Transformé el modelo operativo del área automatizando procesos con UiPath, Power Automate y desarrollos a medida: +40% de productividad y mayor rentabilidad.',
        'Consolidé la plataforma de Tax Technology como arquitectura central (.NET) y canal único de servicios digitales, integrando IA/RPA para una operación escalable de 600+ usuarios.',
        'Lideré la automatización en SAP B1 y Tax Outsourcing integrando Python, Power Automate y SQL.',
        'Coordiné con socios y gerentes la priorización de iniciativas y despliegues bajo Scrum.',
      ],
      en: [
        'Transformed the area operating model by automating processes with UiPath, Power Automate and custom development: +40% productivity and higher profitability.',
        'Consolidated the Tax Technology platform as a central architecture (.NET) and single digital-services channel, integrating AI/RPA for a scalable 600+ user operation.',
        'Led automation on SAP B1 and Tax Outsourcing integrating Python, Power Automate and SQL.',
        'Coordinated with partners and managers on initiative prioritization and deployments under Scrum.',
      ],
    },
    stack: ['.NET', 'C#', 'Python', 'UiPath', 'Power Automate', 'SQL', 'SAP B1'],
  },
  {
    role: { es: 'Analista — Tax Technology & Transformation', en: 'Analyst — Tax Technology & Transformation' },
    company: 'Ernst & Young (EY)',
    context: {
      es: 'Plataforma fiscal unificada e integración con SUNAT.',
      en: 'Unified tax platform and SUNAT integration.',
    },
    period: { es: 'Ene. 2024 – Dic. 2024', en: 'Jan 2024 – Dec 2024' },
    metric: { value: '+30%', label: { es: 'impacto en ingresos', en: 'revenue impact' } },
    highlights: {
      es: [
        'Implementé una plataforma fiscal unificada (.NET + Power Platform + React.js) con control de accesos y monitoreo; orquestación de APIs y backend (.NET/Python) integrados con SUNAT.',
        'Integré servicios clave (SIRE, IGV mensual, facturación electrónica, Invoice Portal) con impacto de +30% en ingresos.',
        'Automaticé procesos en Outsourcing con SAP B1 y Adryan Web (Payroll), acortando el cierre mensual +40%.',
        'BI/IA generativa e IBM SPSS Modeler (Big Data); administración de IIS y gestión de versiones/despliegues.',
      ],
      en: [
        'Implemented a unified tax platform (.NET + Power Platform + React.js) with access control and monitoring; API and backend orchestration (.NET/Python) integrated with SUNAT.',
        'Integrated key services (SIRE, monthly IGV, e-invoicing, Invoice Portal) with a +30% revenue impact.',
        'Automated Outsourcing processes with SAP B1 and Adryan Web (Payroll), shortening monthly close by +40%.',
        'BI/generative AI and IBM SPSS Modeler (Big Data); IIS administration and release/version management.',
      ],
    },
    stack: ['.NET', 'React.js', 'Power Platform', 'Python', 'IIS', 'IBM SPSS Modeler'],
  },
  {
    role: { es: 'Asistente — Tax Technology & Transformation', en: 'Associate — Tax Technology & Transformation' },
    company: 'Ernst & Young (EY)',
    context: {
      es: 'Servicios backend/APIs, RPA y alta disponibilidad.',
      en: 'Backend/API services, RPA and high availability.',
    },
    period: { es: 'Jun. 2022 – Dic. 2023', en: 'Jun 2022 – Dec 2023' },
    metric: { value: '+50%', label: { es: 'mejora en tiempos de atención', en: 'faster response times' } },
    highlights: {
      es: [
        'Diseñé y publiqué servicios backend/APIs con gestión de colas y monitoreo de procesos contables e interáreas.',
        'Integré SUNAT mediante servicios web y RPA/web scraping (UiPath, Selenium); administración de QA e IIS.',
        'Desplegué el Kardex automatizado y la extracción/validación masiva de GRE, mejorando tiempos de atención +50%.',
      ],
      en: [
        'Designed and published backend/API services with queue management and monitoring of accounting and cross-area processes.',
        'Integrated SUNAT via web services and RPA/web scraping (UiPath, Selenium); QA and IIS administration.',
        'Deployed automated Kardex and massive GRE extraction/validation, improving response times by +50%.',
      ],
    },
    stack: ['.NET', 'Python', 'UiPath', 'Selenium', 'REST APIs', 'IIS'],
  },
  {
    role: { es: 'Asistente Junior — Tax Outsourcing Services', en: 'Junior Associate — Tax Outsourcing Services' },
    company: 'Ernst & Young (EY)',
    context: {
      es: 'Automatización tributaria y calidad de datos.',
      en: 'Tax automation and data quality.',
    },
    period: { es: 'May. 2021 – Jun. 2022', en: 'May 2021 – Jun 2022' },
    metric: { value: '120 h', label: { es: 'ahorradas al mes', en: 'saved per month' } },
    highlights: {
      es: [
        'Automaticé validaciones y consultas tributarias ante SUNAT con web scraping y servicios web (Python, VBA, Power Automate): 100% de cumplimiento y trazabilidad auditable.',
        'Lector/validador masivo de XML en Python, cruces de compras/ventas y bot Selenium para T.C. SUNAT.',
        'Consolidé procesos en SAP B1 con SQL; EEFF automáticos y conciliaciones bancarias: ahorro de 120 h/mes.',
      ],
      en: [
        'Automated SUNAT tax validations and queries via web scraping and web services (Python, VBA, Power Automate): 100% compliance and auditable traceability.',
        'Massive XML reader/validator in Python, purchase/sales reconciliations and a Selenium bot for SUNAT exchange rates.',
        'Consolidated SAP B1 processes with SQL; automated financial statements and bank reconciliations: 120 hours/month saved.',
      ],
    },
    stack: ['Python', 'VBA', 'Power Automate', 'Selenium', 'SQL', 'SAP B1'],
  },
  {
    role: { es: 'Software Engineer Semi Senior', en: 'Semi Senior Software Engineer' },
    company: 'Brightcomms',
    context: {
      es: 'Ciudad de México (remoto) · consultoría TI y telecom con presencia en EE. UU. y LATAM.',
      en: 'Mexico City (remote) · IT & telecom consulting across the US and LATAM.',
    },
    period: { es: 'Ene. 2023 – Nov. 2023', en: 'Jan 2023 – Nov 2023' },
    metric: { value: '-30%', label: { es: 'costos operativos', en: 'operating costs' } },
    highlights: {
      es: [
        'Modernicé una plataforma B2B de e-commerce (Angular + Java/Spring Boot en Azure), diseñando APIs REST/JSON con Swagger/OpenAPI y pruebas unitarias (JUnit, Mockito).',
        'Diseñé APIs backend con Laravel, Node.js y Python bajo estándares OWASP y OAuth/JWT, reduciendo 50% el tiempo de integración.',
        'Procesamiento masivo de datos en Python sobre Oracle/MySQL y BigQuery (-45% en ciclos de reporting); ML y analítica geoespacial (Oracle/PostGIS).',
        'Optimicé infraestructura Linux/Nginx/Tomcat con Docker y Node.js/PM2: -30% costos operativos, -40% tiempos.',
      ],
      en: [
        'Modernized a B2B e-commerce platform (Angular + Java/Spring Boot on Azure), designing REST/JSON APIs with Swagger/OpenAPI and unit tests (JUnit, Mockito).',
        'Designed backend APIs with Laravel, Node.js and Python under OWASP and OAuth/JWT standards, cutting integration time by 50%.',
        'Massive data processing in Python over Oracle/MySQL and BigQuery (-45% reporting cycles); ML and geospatial analytics (Oracle/PostGIS).',
        'Optimized Linux/Nginx/Tomcat infrastructure with Docker and Node.js/PM2: -30% operating costs, -40% processing time.',
      ],
    },
    stack: ['Java', 'Spring Boot', 'Angular', 'Node.js', 'Laravel', 'Python', 'Docker', 'BigQuery'],
  },
];

// ===== Expertise =====
// Responsabilidades de un Tech Lead, cada una respaldada por evidencia concreta.
export const leadershipModel: { icon: IconName; title: L; desc: L; practices: L<string[]> }[] = [
  {
    icon: 'compass',
    title: { es: 'Dirección técnica', en: 'Technical direction' },
    desc: { es: 'Arquitectura alineada al negocio y decisiones documentadas.', en: 'Business-aligned architecture and documented decisions.' },
    practices: { es: ['API-First', 'Microservicios', 'Eventos'], en: ['API-first', 'Microservices', 'Events'] },
  },
  {
    icon: 'book',
    title: { es: 'Estándares de ingeniería', en: 'Engineering standards' },
    desc: { es: 'Una forma común de construir que eleva la calidad del equipo.', en: 'A shared way of building that raises the team’s quality bar.' },
    practices: { es: ['TDD', 'Code review', 'Quality gates'], en: ['TDD', 'Code review', 'Quality gates'] },
  },
  {
    icon: 'workflow',
    title: { es: 'Entrega y operación', en: 'Delivery & operations' },
    desc: { es: 'Cambios que llegan a producción de forma predecible y segura.', en: 'Changes that reach production predictably and safely.' },
    practices: { es: ['CI/CD', 'Releases certificados', 'Rollback'], en: ['CI/CD', 'Certified releases', 'Rollback'] },
  },
  {
    icon: 'shield',
    title: { es: 'Seguridad y riesgo', en: 'Security & risk' },
    desc: { es: 'La seguridad como criterio de salida, no como revisión final.', en: 'Security as an exit criterion, not an afterthought.' },
    practices: { es: ['DAST', 'Ethical Hacking', 'OWASP'], en: ['DAST', 'Ethical hacking', 'OWASP'] },
  },
  {
    icon: 'users',
    title: { es: 'Personas y mentoring', en: 'People & mentoring' },
    desc: { es: 'Equipos que crecen y no dependen de una sola persona.', en: 'Teams that grow and never depend on a single person.' },
    practices: { es: ['Mentoring', 'Onboarding', 'Traspaso de contexto'], en: ['Mentoring', 'Onboarding', 'Knowledge transfer'] },
  },
  {
    icon: 'briefcase',
    title: { es: 'Negocio y stakeholders', en: 'Business & stakeholders' },
    desc: { es: 'Decisiones técnicas traducidas a impacto de negocio.', en: 'Technical decisions translated into business impact.' },
    practices: { es: ['Priorización', 'Product Owner', 'Comunicación ejecutiva'], en: ['Prioritization', 'Product Owner', 'Executive communication'] },
  },
];

// Marco ejecutivo: tres pilares que agrupan las seis responsabilidades (índices de leadershipModel).
export const leadershipPillars: { icon: IconName; title: L; desc: L; items: number[] }[] = [
  {
    icon: 'layers',
    title: { es: 'Arquitectura', en: 'Architecture' },
    desc: { es: 'Decidir bien qué se construye y cómo.', en: 'Deciding what gets built, and how.' },
    items: [0, 1],
  },
  {
    icon: 'send',
    title: { es: 'Entrega', en: 'Delivery' },
    desc: { es: 'Llevarlo a producción con calidad y seguridad.', en: 'Shipping it with quality and security.' },
    items: [2, 3],
  },
  {
    icon: 'message',
    title: { es: 'Personas y negocio', en: 'People & business' },
    desc: { es: 'Hacer crecer al equipo y alinear al negocio.', en: 'Growing the team and aligning the business.' },
    items: [4, 5],
  },
];

// Modelo de entrega: cómo llega un cambio a producción.
export const deliveryModel: { icon: IconName; title: L; desc: L; gate: L }[] = [
  {
    icon: 'file',
    title: { es: 'Diseño acordado', en: 'Agreed design' },
    gate: { es: 'Contrato de API aprobado', en: 'API contract approved' },
    desc: { es: 'Qué se construye y cómo se integra, definido antes de programar.', en: 'What gets built and how it integrates, defined before coding.' },
  },
  {
    icon: 'code',
    title: { es: 'Desarrollo con pruebas', en: 'Built with tests' },
    gate: { es: 'Pruebas automáticas en verde', en: 'Automated tests passing' },
    desc: { es: 'Cada cambio llega con sus pruebas automáticas desde el inicio.', en: 'Every change ships with its automated tests from day one.' },
  },
  {
    icon: 'git-branch',
    title: { es: 'Revisión en equipo', en: 'Team review' },
    gate: { es: 'Doble aprobación', en: 'Two approvals' },
    desc: { es: 'Otro par de ojos y una integración automática antes de avanzar.', en: 'A second pair of eyes and automated integration before moving on.' },
  },
  {
    icon: 'shield',
    title: { es: 'Validación final', en: 'Final validation' },
    gate: { es: 'Calidad y seguridad aprobadas', en: 'Quality and security approved' },
    desc: { es: 'QA y pruebas de seguridad antes de pasar a producción.', en: 'QA and security testing before going live.' },
  },
  {
    icon: 'send',
    title: { es: 'Salida controlada', en: 'Controlled release' },
    gate: { es: 'Cambio aprobado con reversa', en: 'Approved, with rollback' },
    desc: { es: 'Gestión de cambios, plan de reversa y validación posterior.', en: 'Change management, rollback plan and post-release checks.' },
  },
];

// Herramientas con logo (si = slug de simple-icons) o icono de línea genérico.
export interface Tool {
  label: string | L;
  si?: string;
  icon?: IconName;
}


export const capabilities: { icon: IconName; title: L; short: L; desc: L; tools: Tool[]; evidence: string[] }[] = [
  {
    icon: 'compass',
    title: { es: 'Gestión, metodologías y estándares', en: 'Management, methodologies & standards' },
    short: { es: 'Gestión y estándares', en: 'Management & standards' },
    desc: {
      es: 'Marcos de trabajo y normas que dan control, trazabilidad y seguridad a la entrega.',
      en: 'Frameworks and standards that bring control, traceability and security to delivery.',
    },
    tools: [
      { label: 'Scrum', icon: 'workflow' },
      { label: 'Jira', si: 'siJira' },
      { label: 'PMBOK', icon: 'book' },
      { label: 'ISO 27001', icon: 'shield' },
      { label: 'OWASP', icon: 'lock' },
      { label: { es: 'ServiceNow · gestión de cambios', en: 'ServiceNow · change management' }, icon: 'check-circle' },
      { label: 'DoR · DoD', icon: 'target' },
      { label: 'Git · GitHub', si: 'siGithub' },
    ],
    evidence: ['BCP', 'Pacífico Seguros', 'Interbank', 'EY'],
  },
  {
    icon: 'layers',
    title: { es: 'Arquitectura e integración', en: 'Architecture & integration' },
    short: { es: 'Arquitectura', en: 'Architecture' },
    desc: { es: 'Sistemas de bajo acoplamiento que evolucionan sin romper.', en: 'Low-coupling systems that evolve without breaking.' },
    tools: [
      { label: { es: 'Microservicios', en: 'Microservices' }, icon: 'layers' },
      { label: 'OpenAPI 3', si: 'siOpenapiinitiative' },
      { label: 'Swagger', si: 'siSwagger' },
      { label: 'API Management', icon: 'server' },
      { label: { es: 'Eventos · Service Bus', en: 'Events · Service Bus' }, icon: 'workflow' },
      { label: 'OAuth · JWT', icon: 'lock' },
    ],
    evidence: ['BCP', 'Pacífico Seguros', 'Interbank', 'Brightcomms'],
  },
  {
    icon: 'code',
    title: { es: 'Desarrollo backend', en: 'Backend development' },
    short: { es: 'Backend', en: 'Backend' },
    desc: { es: 'Servicios de alto rendimiento en el lenguaje que pide cada plataforma.', en: 'High-performance services in the language each platform needs.' },
    tools: [
      { label: 'Java 17', si: 'siOpenjdk' },
      { label: 'Spring Boot 4', si: 'siSpringboot' },
      { label: 'WebFlux · Reactor', si: 'siSpring' },
      { label: '.NET · C#', si: 'siDotnet' },
      { label: 'Python', si: 'siPython' },
      { label: 'Node.js', si: 'siNodedotjs' },
      { label: 'Laravel · PHP', si: 'siLaravel' },
      { label: 'React · Angular', si: 'siReact' },
    ],
    evidence: ['BCP', 'Pacífico Seguros', 'EY', 'Brightcomms'],
  },
  {
    icon: 'cloud',
    title: { es: 'Cloud y DevOps', en: 'Cloud & DevOps' },
    short: { es: 'Cloud y DevOps', en: 'Cloud & DevOps' },
    desc: { es: 'Despliegue y operación en la nube con infraestructura como código.', en: 'Cloud deployment and operations with infrastructure as code.' },
    tools: [
      { label: 'Microsoft Azure', icon: 'cloud' },
      { label: 'Kubernetes · AKS', si: 'siKubernetes' },
      { label: 'Docker', si: 'siDocker' },
      { label: 'Terraform', si: 'siTerraform' },
      { label: 'GitHub Actions', si: 'siGithubactions' },
      { label: 'Linux', si: 'siLinux' },
      { label: 'Grafana', si: 'siGrafana' },
      { label: 'Dynatrace', si: 'siDynatrace' },
    ],
    evidence: ['BCP', 'Pacífico Seguros', 'Interbank', 'Brightcomms'],
  },
  {
    icon: 'database',
    title: { es: 'Datos', en: 'Data' },
    short: { es: 'Datos', en: 'Data' },
    desc: { es: 'Modelado, migraciones a gran escala y flujos ETL trazables.', en: 'Modeling, large-scale migrations and traceable ETL flows.' },
    tools: [
      { label: 'SQL Server · T-SQL', icon: 'database' },
      { label: 'Oracle', icon: 'database' },
      { label: 'PostgreSQL', si: 'siPostgresql' },
      { label: 'MySQL', si: 'siMysql' },
      { label: 'Liquibase', si: 'siLiquibase' },
      { label: 'BigQuery', si: 'siGooglebigquery' },
      { label: 'SSIS · ETL', icon: 'workflow' },
    ],
    evidence: ['BCP', 'Pacífico Seguros', 'Interbank', 'EY', 'Brightcomms'],
  },
  {
    icon: 'shield',
    title: { es: 'Calidad y seguridad', en: 'Quality & security' },
    short: { es: 'Calidad y seguridad', en: 'Quality & security' },
    desc: { es: 'Pruebas automatizadas y controles de seguridad como criterio de salida.', en: 'Automated testing and security controls as exit criteria.' },
    tools: [
      { label: 'JUnit', si: 'siJunit5' },
      { label: 'Mockito', icon: 'check-circle' },
      { label: 'Karate', icon: 'check-circle' },
      { label: 'Postman', si: 'siPostman' },
      { label: 'SonarQube', si: 'siSonarqubeserver' },
      { label: { es: 'DAST · Ethical Hacking', en: 'DAST · Ethical hacking' }, icon: 'shield' },
      { label: 'Key Vault · mTLS', icon: 'lock' },
    ],
    evidence: ['BCP', 'Pacífico Seguros', 'Brightcomms', 'EY'],
  },
  {
    icon: 'bot',
    title: { es: 'Automatización e IA', en: 'Automation & AI' },
    short: { es: 'Automatización e IA', en: 'Automation & AI' },
    desc: { es: 'Automatización inteligente y canales de IA sobre APIs gobernadas.', en: 'Intelligent automation and AI channels over governed APIs.' },
    tools: [
      { label: 'UiPath', si: 'siUipath' },
      { label: 'Power Automate', icon: 'zap' },
      { label: 'Power Platform', icon: 'layers' },
      { label: 'Selenium', si: 'siSelenium' },
      { label: 'Machine Learning', icon: 'activity' },
      { label: { es: 'IA conversacional', en: 'Conversational AI' }, icon: 'message' },
      { label: 'SAP B1', icon: 'briefcase' },
    ],
    evidence: ['BCP', 'EY', 'Pacífico Seguros', 'Brightcomms'],
  },
];

// ===== Certificaciones (de la más reciente a la más antigua) =====
export const certifications: CertItem[] = [
  {
    name: 'Microsoft Certified: Power Platform Fundamentals (PL-900)',
    short: 'Power Platform · PL-900',
    issuer: 'Microsoft',
    year: '2026',
    url: 'https://learn.microsoft.com/es-es/users/andersonfuentes/credentials/980956dff277f011',
    logo: '/logos/microsoft.svg',
    kind: 'professional',
  },
  {
    name: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate',
    short: 'OCI Foundations',
    issuer: 'Oracle',
    year: '2025',
    url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=37E2EAE6A58F080C9395467C98466F6D21884BFB62917E0EA0CD6DD77140E021',
    logo: '/logos/oracle.svg',
    kind: 'professional',
  },
  {
    name: 'Intelligent Automation',
    short: 'Intelligent Automation',
    issuer: 'Ernst & Young (EY)',
    year: '2025',
    url: 'https://www.credly.com/badges/927c1fab-adb6-4a17-bdc9-5b80b37ff8ba/public_url',
    logo: '/logos/ey.svg',
    kind: 'professional',
  },
  {
    name: 'Scrum Fundamentals Certified (SFC)',
    short: 'Scrum Fundamentals',
    issuer: 'SCRUMstudy',
    year: '2025',
    url: 'https://c46e136a583f7e334124-ac22991740ab4ff17e21daf2ed577041.ssl.cf1.rackcdn.com/Certificate/ScrumFundamentalsCertified-AndersonFuentes-1105547.pdf',
    logo: '/logos/scrumstudy.svg',
    kind: 'professional',
  },
  {
    name: { es: 'Colegiatura Profesional · CIP N.º 373783', en: 'Professional Registration · CIP No. 373783' },
    short: { es: 'Colegiatura CIP', en: 'CIP registration' },
    issuer: 'Colegio de Ingenieros del Perú',
    year: '2025',
    logo: '/logos/cip.jpg',
    kind: 'professional',
  },
  {
    name: 'Software Development & Secure Programming',
    issuer: 'Universidad Autónoma del Perú',
    year: '2023',
    url: 'https://drive.google.com/file/d/14y3_kzXJISh7fjRJhYZDow3wQPZHNkbX/view?usp=sharing',
    logo: '/logos/uap.jpg',
    kind: 'academic',
  },
  {
    name: 'Congreso Internacional de Ingeniería y Arquitectura — IA aplicada',
    issuer: 'Universidad Autónoma del Perú',
    year: '2023',
    url: 'https://drive.google.com/file/d/1cmyvUKJVkmoW4GOnjSXV7lbsmwPL6_F7/view?usp=drive_link',
    logo: '/logos/uap.jpg',
    kind: 'academic',
  },
  {
    name: { es: 'Chair — Rama Estudiantil IEEE, Universidad Autónoma del Perú', en: 'Chair — IEEE Student Branch, Universidad Autónoma del Perú' },
    issuer: 'IEEE Peru Section',
    year: '2022',
    url: 'https://drive.google.com/file/d/1-zB0FnF-mWWu_v6kHFqFDpE8F-Xe5MRX/view?usp=drive_link',
    logo: '/logos/ieee.jpg',
    kind: 'academic',
  },
  {
    name: 'Ingeniería Inversa, Manufactura Aditiva y Diseño Industrial — SOLIDWORKS (CSWA)',
    issuer: 'Fundación Universitaria Konrad Lorenz',
    year: '2022',
    url: 'https://drive.google.com/file/d/1soN_QifRdY12VfIvVdU8Pi8wka8RG2JS/view?usp=drive_link',
    logo: '/logos/konradlorenz.jpg',
    kind: 'academic',
  },
  {
    name: 'IEEE Engineering International Research Conference (EIRCON 2021)',
    issuer: 'Sección Perú del IEEE',
    year: '2021',
    url: 'https://drive.google.com/file/d/1vzs6_RsAfZJPpxX-cRcsTYtQTjDn39dZ/view?usp=sharing',
    logo: '/logos/ieee.jpg',
    kind: 'academic',
  },
  {
    name: 'Diseño de Proyectos de Innovación',
    issuer: 'Pontificia Universidad Católica del Perú',
    year: '2021',
    url: 'https://drive.google.com/file/d/1XLCyBGxQZ9hUa_q27QhzLBjyWZ9ZUvlk/view?usp=sharing',
    logo: '/logos/pucp.jpg',
    kind: 'academic',
  },
  {
    name: 'Database Design & Programming (SQL · Java)',
    issuer: 'Universidad Autónoma del Perú',
    year: '2020',
    url: 'https://drive.google.com/file/d/14y3_kzXJISh7fjRJhYZDow3wQPZHNkbX/view?usp=sharing',
    logo: '/logos/uap.jpg',
    kind: 'academic',
  },
];

export const education: EducationItem[] = [
  {
    title: { es: 'Ingeniería de Sistemas', en: 'Systems Engineering' },
    org: 'Universidad Autónoma del Perú',
    period: '2019 – 2023',
    honor: { es: 'Summa Cum Laude · Primer puesto', en: 'Summa Cum Laude · Top of class' },
    lines: {
      es: ['Título profesional', 'Bachiller en Ingeniería de Sistemas'],
      en: ['Professional degree', "Bachelor's in Systems Engineering"],
    },
  },
];

export const languages = [
  { name: { es: 'Español', en: 'Spanish' } as L, level: { es: 'Nativo', en: 'Native' } as L },
  { name: { es: 'Inglés', en: 'English' } as L, level: { es: 'Avanzado', en: 'Advanced' } as L },
];

export const leadership = {
  title: { es: 'Liderazgo & Voluntariado', en: 'Leadership & Volunteering' } as L,
  items: [
    {
      role: { es: 'Presidente — Rama IEEE', en: 'President — IEEE Branch' } as L,
      org: { es: 'Sección Perú IEEE · 2022', en: 'IEEE Peru Section · 2022' } as L,
    },
    {
      role: { es: 'Capacitador — Transformación Digital', en: 'Trainer — Digital Transformation' } as L,
      org: { es: 'Colegio de Ingenieros del Perú · 2019 – 2020', en: 'Peruvian Engineers Association · 2019 – 2020' } as L,
    },
  ],
};

// Perfil ejecutivo del CV (más profundo que el resumen de la home).
export const cvProfile: L<string[]> = {
  es: [
    'Ingeniero de Sistemas colegiado, con más de 5 años de experiencia diseñando software y automatización en seguros, banca, consultoría Big Four y servicios TI corporativos. Convierto problemas complejos en soluciones robustas y escalables alineadas a los objetivos del negocio, con impacto medible en eficiencia operativa, cumplimiento normativo y continuidad del servicio.',
    'Especialista en arquitectura de soluciones backend, microservicios reactivos y operación en Azure (AKS, Service Bus, API Management), con un dominio complementario de automatización inteligente y transformación digital mediante RPA y Power Platform. Intervengo procesos de extremo a extremo, del contrato de la API al pase a producción, dentro de entornos regulados y de misión crítica.',
    'Con una visión técnica que orienta las decisiones de la dirección y el diseño de las soluciones de ingeniería, sostengo entornos de alto rendimiento con metodologías ágiles (Scrum) y prácticas DevOps, respaldadas por estándares internacionales de seguridad de la información y gestión de proyectos como ISO 27001 y PMBOK. Aporto criterio donde la decisión técnica pesa tanto como el resultado de negocio.',
  ],
  en: [
    'Chartered Systems Engineer with over 5 years of experience designing software and automation across insurance, banking, Big Four consulting and corporate IT services. I turn complex problems into robust, scalable solutions aligned with business objectives, with measurable impact on operational efficiency, regulatory compliance and service continuity.',
    'Specialist in backend solution architecture, reactive microservices and Azure operations (AKS, Service Bus, API Management), complemented by intelligent automation and digital transformation through RPA and Power Platform. I work on processes end to end, from the API contract to the production release, within regulated, mission-critical environments.',
    'With a technical vision that informs leadership decisions and engineering design, I sustain high-performing environments through agile methodologies (Scrum) and DevOps practices, backed by international standards for information security and project management such as ISO 27001 and PMBOK. I bring judgment where the technical call weighs as much as the business outcome.',
  ],
};

// ===== Portafolio de proyectos =====
export type Sector = 'insurance' | 'banking' | 'consulting' | 'data' | 'digital';

export const sectors: Record<Sector, L> = {
  insurance: { es: 'Seguros', en: 'Insurance' },
  banking: { es: 'Banca', en: 'Banking' },
  consulting: { es: 'Consultoría Big Four', en: 'Big Four consulting' },
  data: { es: 'Datos y analítica', en: 'Data & analytics' },
  digital: { es: 'Plataformas digitales', en: 'Digital platforms' },
};

export const sectorIcons: Record<Sector, IconName> = {
  insurance: 'umbrella',
  banking: 'landmark',
  consulting: 'briefcase',
  data: 'chart',
  digital: 'monitor',
};

export interface FlowStep {
  icon: IconName;
  label: string | L;
}

export interface Project {
  id: string;
  name: L;
  tagline?: L; // una línea: qué resolvió (mosaico de la portada y fichas del portafolio)
  headline?: L; // subtítulo en lenguaje simple (casos destacados)
  story?: { challenge: L; solution: L; result: L }; // el reto, qué hice y el resultado
  short: L; // nombre corto para la línea de tiempo
  client: string;
  org: string;
  country: L;
  period: string;
  sector: Sector;
  status?: 'live' | 'progress';
  featured?: boolean;
  metric?: Metric;
  summary: L;
  highlights?: L<string[]>; // solo casos destacados
  flow?: FlowStep[]; // arquitectura en una línea (casos destacados)
  stack: string[];
  href?: L; // caso de estudio detallado
}

export const projects: Project[] = [
  {
    id: 'pacifico-push',
    name: { es: 'Plataforma de notificaciones push — Mi Espacio Pacífico', en: 'Push notification platform — Mi Espacio Pacífico' },
    headline: { es: 'Notificaciones push para la app de sus clientes', en: 'Push notifications for its customer app' },
    story: {
      challenge: { es: 'Avisar a sus clientes desde la app Mi Espacio Pacífico con una plataforma propia, moderna y segura.', en: 'Reach customers from the Mi Espacio Pacífico app with its own modern, secure platform.' },
      solution: { es: 'Diseñé los servicios en Azure, los llevé a producción y migré a todos los clientes desde la solución anterior, sin cortar el servicio.', en: 'I designed the services on Azure, took them to production and moved every customer off the legacy solution with no downtime.' },
      result: { es: 'Notificaciones, campañas masivas y canales de IA funcionando en producción.', en: 'Notifications, mass campaigns and AI channels running in production.' },
    },
    short: { es: 'Canal digital de seguros', en: 'Digital insurance channel' },
    client: 'Pacífico Seguros',
    org: 'IDM Technology',
    country: { es: 'Lima, Perú', en: 'Lima, Peru' },
    period: '2026',
    sector: 'insurance',
    status: 'live',
    featured: true,
    metric: { value: '8', label: { es: 'iniciativas en producción', en: 'initiatives in production' } },
    summary: {
      es: 'Servicios centrales con los que el canal de autoservicio de Pacífico Seguros notifica a sus clientes, sobre Azure y con el mismo ciclo de calidad y seguridad que el resto del ecosistema.',
      en: 'The core services Pacífico Seguros’ self-service channel uses to notify its customers, on Azure and under the same quality and security cycle as the rest of the ecosystem.',
    },
    highlights: {
      es: ['Arquitectura orientada a eventos en Azure', 'Migración de toda la base sin interrumpir el servicio', 'Campañas masivas y canales de IA conversacional'],
      en: ['Event-driven architecture on Azure', 'Full customer-base migration with no disruption', 'Mass campaigns and conversational AI channels'],
    },
    flow: [
      { icon: 'phone', label: 'App' },
      { icon: 'layers', label: 'API Management' },
      { icon: 'server', label: { es: 'Microservicios', en: 'Microservices' } },
      { icon: 'workflow', label: 'Service Bus' },
      { icon: 'bell', label: 'Push' },
    ],
    stack: ['Java 17', 'Spring WebFlux', 'AKS', 'Azure Service Bus', 'Azure API Management'],
    href: { es: '/portafolio/pacifico-seguros/', en: '/en/portfolio/pacifico-seguros/' },
  },
  {
    id: 'interbank-core',
    name: { es: 'Core bancario — evolución del componente distribuido', en: 'Banking core — distributed component evolution' },
    headline: { es: 'Evolución del core bancario', en: 'Banking core evolution' },
    story: {
      challenge: { es: 'Hacer evolucionar el core del banco sin perder el control regulatorio ni la coordinación con el mainframe.', en: 'Evolve the bank’s core without losing regulatory control or alignment with the mainframe.' },
      solution: { es: 'Construí la evolución del componente distribuido, con controles antilavado (AML/PLAFT) y flujos de datos para los reportes regulatorios.', en: 'I built the evolution of the distributed component, with anti-money-laundering (AML/PLAFT) controls and data flows for regulatory reporting.' },
      result: { es: 'Controles de cumplimiento auditables y pases a producción certificados.', en: 'Auditable compliance controls and certified production releases.' },
    },
    short: { es: 'Core bancario', en: 'Banking core' },
    tagline: { es: 'Evolución del core distribuido con controles AML/PLAFT auditables.', en: 'Distributed core evolution with auditable AML/PLAFT controls.' },
    client: 'Interbank',
    org: 'EVOL (TSnet)',
    country: { es: 'Lima, Perú', en: 'Lima, Peru' },
    period: '2025 – 2026',
    sector: 'banking',
    featured: true,
    summary: {
      es: 'Evolución del core bancario en su componente distribuido, en coordinación con los sistemas host (mainframe) de la entidad: arquitectura de software para el procesamiento de servicios financieros, controles de cumplimiento AML/PLAFT con Stored Procedures y jobs críticos, y flujos de datos para reportes regulatorios, con gestión del proyecto bajo Scrum en Jira y pases certificados a producción.',
      en: 'Evolution of the banking core on its distributed side, in coordination with the bank’s host (mainframe) systems: software architecture for financial-service processing, AML/PLAFT compliance controls with stored procedures and critical jobs, and data flows for regulatory reporting, managed under Scrum in Jira with certified production releases.',
    },
    highlights: {
      es: ['Evolución del core en coordinación con el host', 'Controles de cumplimiento AML/PLAFT auditables', 'Pases certificados DEV/UAT/PROD en Azure'],
      en: ['Core evolution coordinated with the host', 'Auditable AML/PLAFT compliance controls', 'Certified DEV/UAT/PROD releases on Azure'],
    },
    flow: [
      { icon: 'server', label: 'Host' },
      { icon: 'layers', label: { es: 'Core distribuido', en: 'Distributed core' } },
      { icon: 'shield', label: 'AML / PLAFT' },
      { icon: 'workflow', label: 'ETL SSIS' },
      { icon: 'file', label: { es: 'Reportes', en: 'Reports' } },
    ],
    stack: ['Arquitectura de software', 'Stored Procedures', 'Jobs batch', 'SSIS', 'Azure', 'Jira · Scrum'],
  },
  {
    id: 'ey-taxtech',
    name: { es: 'Plataforma de Tax Technology (.NET)', en: 'Tax Technology platform (.NET)' },
    headline: { es: 'Plataforma digital del área de impuestos', en: 'Digital platform for the tax practice' },
    story: {
      challenge: { es: 'Ordenar los servicios digitales y las automatizaciones del área de impuestos en una operación que pudiera crecer.', en: 'Bring the tax practice’s digital services and automations into one operation that could scale.' },
      solution: { es: 'Diseñé la arquitectura central y un portal único en .NET, con RPA e IA integrados, control de accesos y monitoreo.', en: 'I designed the core architecture and a single .NET portal, with built-in RPA and AI, access control and monitoring.' },
      result: { es: 'Un solo canal para los servicios digitales del área, con la automatización como parte del día a día.', en: 'One channel for the practice’s digital services, with automation built into daily work.' },
    },
    short: { es: 'Tax Technology', en: 'Tax Technology' },
    tagline: { es: 'Plataforma .NET con RPA e IA para más de 600 usuarios.', en: '.NET platform with RPA and AI for 600+ users.' },
    client: 'Ernst & Young (EY)',
    org: 'Ernst & Young',
    country: { es: 'Lima, Perú', en: 'Lima, Peru' },
    period: '2022 – 2025',
    sector: 'consulting',
    featured: true,
    metric: { value: '600+', label: { es: 'usuarios', en: 'users' } },
    summary: {
      es: 'Arquitectura central y canal único de servicios digitales del área para más de 600 usuarios, integrando IA/RPA, automatizaciones y controles tributario-contables en una operación escalable con control de accesos y monitoreo.',
      en: 'Central architecture and the area’s single digital-services channel for 600+ users, integrating AI/RPA, automations and tax-accounting controls into a scalable operation with access control and monitoring.',
    },
    highlights: {
      es: ['Canal único de servicios digitales para 600+ usuarios', 'IA y RPA integrados a la operación', 'Control de accesos y monitoreo'],
      en: ['Single digital-services channel for 600+ users', 'AI and RPA built into the operation', 'Access control and monitoring'],
    },
    flow: [
      { icon: 'users', label: { es: 'Usuarios', en: 'Users' } },
      { icon: 'monitor', label: { es: 'Portal web', en: 'Web portal' } },
      { icon: 'code', label: { es: 'APIs .NET', en: '.NET APIs' } },
      { icon: 'bot', label: { es: 'RPA e IA', en: 'RPA & AI' } },
      { icon: 'landmark', label: 'SUNAT' },
    ],
    stack: ['.NET', 'React.js', 'Power Platform', 'Python', 'UiPath'],
  },
  {
    id: 'radar-ciudadano',
    name: { es: 'Radar Ciudadano — plataforma de atención municipal', en: 'Radar Ciudadano — municipal citizen-service platform' },
    headline: { es: 'Radar Ciudadano: atención de reportes vecinales', en: 'Radar Ciudadano: citizen report management' },
    story: {
      challenge: { es: 'Que los municipios reciban, asignen y atiendan los reportes de los vecinos de forma ordenada y trazable.', en: 'Help municipalities receive, assign and resolve residents’ reports in an orderly, traceable way.' },
      solution: { es: 'Construí la app móvil para el ciudadano y el portal web con el que el municipio gestiona cada reporte.', en: 'I built the citizen mobile app and the web portal the municipality uses to manage every report.' },
      result: { es: 'Cada reporte con seguimiento de punta a punta, desde que se envía hasta que se atiende.', en: 'Every report tracked end to end, from submission to resolution.' },
    },
    short: { es: 'Radar Ciudadano', en: 'Radar Ciudadano' },
    tagline: { es: 'App móvil y portal municipal con trazabilidad de punta a punta.', en: 'Mobile app and municipal portal with end-to-end traceability.' },
    client: 'Municipios de CDMX',
    org: 'Grupo ITAAI',
    country: { es: 'México · CDMX', en: 'Mexico · CDMX' },
    period: '2024',
    sector: 'digital',
    featured: true,
    summary: {
      es: 'Plataforma de reporte y atención ciudadana para municipios de la CDMX: portal web administrativo para registrar, asignar y dar seguimiento a los reportes, y aplicación móvil para el ciudadano, con trazabilidad de extremo a extremo del ciclo de atención municipal.',
      en: 'Citizen reporting and service platform for CDMX municipalities: an administrative web portal to register, assign and track reports, plus a citizen-facing mobile app, with end-to-end traceability of the municipal service cycle.',
    },
    highlights: {
      es: ['App móvil para el ciudadano y portal administrativo', 'Trazabilidad de punta a punta de cada reporte', 'Para municipios de la Ciudad de México'],
      en: ['Citizen mobile app and admin portal', 'End-to-end traceability of every report', 'Built for Mexico City municipalities'],
    },
    flow: [
      { icon: 'phone', label: { es: 'App móvil', en: 'Mobile app' } },
      { icon: 'code', label: 'APIs REST' },
      { icon: 'monitor', label: { es: 'Portal admin', en: 'Admin portal' } },
      { icon: 'check-circle', label: { es: 'Seguimiento', en: 'Tracking' } },
    ],
    stack: ['Laravel', 'Flutter · Dart', 'Android', 'REST APIs', 'MySQL'],
  },
  {
    id: 'ey-sunat',
    name: { es: 'Integración tributaria con SUNAT', en: 'SUNAT tax integration' },
    tagline: { es: 'Validaciones tributarias automáticas, conectadas directamente con SUNAT.', en: 'Automated tax validations, connected directly to SUNAT.' },
    short: { es: 'Integración SUNAT', en: 'SUNAT integration' },
    client: 'Ernst & Young (EY)',
    org: 'Ernst & Young',
    country: { es: 'Lima, Perú', en: 'Lima, Peru' },
    period: '2022 – 2025',
    sector: 'consulting',
    metric: { value: '+30%', label: { es: 'ingresos del área', en: 'area revenue' } },
    summary: {
      es: 'Servicios backend integrados con SUNAT (pruebas digitales SIRE, IGV mensual, Invoice Portal) para las validaciones tributarias de la cartera de clientes, con orquestación de APIs y colas; impacto de +30% en los ingresos del área.',
      en: 'Backend services integrated with SUNAT (SIRE digital testing, monthly IGV, Invoice Portal) for the client portfolio’s tax validations, with API and queue orchestration; +30% impact on area revenue.',
    },
    stack: ['.NET', 'Python', 'REST APIs', 'SUNAT', 'SQL Server'],
  },
  {
    id: 'brightcomms-b2b',
    name: { es: 'Modernización de plataforma B2B de e-commerce', en: 'B2B e-commerce platform modernization' },
    tagline: { es: 'Una plataforma B2B renovada, con APIs documentadas y probadas.', en: 'A renewed B2B platform, with documented and tested APIs.' },
    short: { es: 'E-commerce B2B', en: 'B2B e-commerce' },
    client: 'Brightcomms',
    org: 'Brightcomms',
    country: { es: 'México · remoto', en: 'Mexico · remote' },
    period: '2023',
    sector: 'digital',
    summary: {
      es: 'Modernización de una plataforma B2B de e-commerce con Angular y Java/Spring Boot en Azure: APIs REST/JSON documentadas con Swagger/OpenAPI y pruebas unitarias con JUnit y Mockito.',
      en: 'Modernization of a B2B e-commerce platform with Angular and Java/Spring Boot on Azure: REST/JSON APIs documented with Swagger/OpenAPI and unit tests with JUnit and Mockito.',
    },
    stack: ['Java', 'Spring Boot', 'Angular', 'Azure', 'OpenAPI', 'JUnit'],
  },
  {
    id: 'brightcomms-geo',
    name: { es: 'Procesamiento y analítica de datos geoespaciales', en: 'Geospatial data processing & analytics' },
    tagline: { es: 'Mapas y segmentación con Machine Learning para operaciones de telecomunicaciones.', en: 'Machine-learning maps and segmentation for telecom operations.' },
    short: { es: 'Analítica geoespacial', en: 'Geospatial analytics' },
    client: 'Brightcomms',
    org: 'Brightcomms',
    country: { es: 'Guatemala · Nicaragua · El Salvador', en: 'Guatemala · Nicaragua · El Salvador' },
    period: '2023',
    sector: 'data',
    summary: {
      es: 'Soluciones de procesamiento masivo de datos y analítica geoespacial con Machine Learning para cartografía y segmentación de operaciones de telecomunicaciones en Centroamérica, acelerando la entrega de información a las áreas de negocio.',
      en: 'Massive data processing and geospatial analytics with Machine Learning for cartography and segmentation of telecom operations across Central America, accelerating information delivery to business areas.',
    },
    stack: ['Python', 'Oracle / PostGIS', 'BigQuery', 'Machine Learning'],
  },
  {
    id: 'vendemax-dashboard',
    name: { es: 'Tablero operativo en tiempo real (tacómetro)', en: 'Real-time operations dashboard (tachometer)' },
    tagline: { es: 'Las ventas y los pedidos del día, convertidos en indicadores al instante.', en: 'The day’s sales and orders, turned into live indicators.' },
    short: { es: 'Tablero en tiempo real', en: 'Real-time dashboard' },
    client: 'Vendemax',
    org: 'Grupo ITAAI',
    country: { es: 'México · CDMX', en: 'Mexico · CDMX' },
    period: '2024',
    sector: 'digital',
    summary: {
      es: 'Tablero de indicadores en tiempo real para la dirección del negocio: consolida la operación diaria de pedidos y ventas en métricas accionables al instante, sobre infraestructura Linux administrada en la nube de IONOS.',
      en: 'Real-time KPI dashboard for business leadership: it consolidates the daily order and sales operation into instantly actionable metrics, on Linux infrastructure managed on the IONOS cloud.',
    },
    stack: ['Next.js', 'Node.js', 'MySQL', 'Linux Ubuntu', 'PM2', 'IONOS'],
  },
  {
    id: 'vendemax-orders',
    name: { es: 'Plataforma web de pedidos en campo', en: 'Field ordering web platform' },
    tagline: { es: 'Toma de pedidos en campo, conectada con la operación central.', en: 'Field order taking, connected to the central operation.' },
    short: { es: 'Pedidos en campo', en: 'Field orders' },
    client: 'Tortillas Mateo · Vendemax',
    org: 'Grupo ITAAI',
    country: { es: 'México · CDMX', en: 'Mexico · CDMX' },
    period: '2024',
    sector: 'digital',
    summary: {
      es: 'Aplicación web para el registro, gestión y trazabilidad de pedidos en campo, integrada mediante APIs REST con la operación central; agiliza la toma de pedidos del cliente y el control comercial de la distribución.',
      en: 'Web application for registering, managing and tracing field orders, integrated with the central operation through REST APIs; it streamlines customer order taking and the commercial control of distribution.',
    },
    stack: ['Laravel', 'Laravel Breeze', 'REST APIs', 'MySQL', 'IONOS'],
  },
  {
    id: 'notaria',
    name: { es: 'Gestión de procesos notariales', en: 'Notarial process management' },
    tagline: { es: 'Expedientes, documentos y clientes de la notaría en un solo sistema.', en: 'The notary’s case files, documents and clients in a single system.' },
    short: { es: 'Gestión notarial', en: 'Notary management' },
    client: 'Notaría en CDMX',
    org: 'Grupo ITAAI',
    country: { es: 'México · CDMX', en: 'Mexico · CDMX' },
    period: '2024',
    sector: 'digital',
    summary: {
      es: 'Aplicativo web para la gestión integral de los procesos de una notaría: expedientes, documentos, clientes y catálogos, digitalizando el flujo documental y el control operativo del despacho.',
      en: 'Web application for the end-to-end management of a notary office’s processes: case files, documents, clients and catalogs, digitizing the document flow and the operational control of the practice.',
    },
    stack: ['Laravel', 'JavaScript', 'REST APIs', 'MySQL', 'IONOS'],
  },
  {
    id: 'ippc',
    name: { es: 'Transformación digital institucional', en: 'Institutional digital transformation' },
    tagline: { es: 'Procesos académicos y administrativos del instituto, digitalizados en la nube.', en: 'The institute’s academic and admin processes, digitized in the cloud.' },
    short: { es: 'Plataforma institucional', en: 'Institutional platform' },
    client: 'Instituto Peruano de Psicología Contextual',
    org: '',
    country: { es: 'Lima, Perú', en: 'Lima, Peru' },
    period: '2024',
    sector: 'digital',
    summary: {
      es: 'Implementación integral de la plataforma institucional en la nube, digitalizando y automatizando los procesos académicos y administrativos del instituto sobre infraestructura escalable.',
      en: 'End-to-end implementation of the institutional cloud platform, digitizing and automating the institute’s academic and administrative processes on scalable infrastructure.',
    },
    stack: ['Microsoft Azure', 'Laravel', 'MySQL', 'Linux / Plesk'],
  },
  {
    id: 'iptc',
    name: { es: 'Plataforma web y automatización de procesos', en: 'Web platform & process automation' },
    tagline: { es: 'Sitio institucional y procesos internos digitalizados, con entregas iterativas.', en: 'Institutional website and digitized internal processes, delivered iteratively.' },
    short: { es: 'Web y automatización', en: 'Web & automation' },
    client: 'Instituto Peruano de Terapias Conductuales',
    org: '',
    country: { es: 'Lima, Perú', en: 'Lima, Peru' },
    period: '2023',
    sector: 'digital',
    summary: {
      es: 'Presencia web institucional y digitalización de procesos internos, con integración de APIs REST y despliegue en infraestructura Linux/Plesk bajo entregas iterativas coordinadas directamente con el cliente.',
      en: 'Institutional web presence and internal process digitization, with REST API integration and deployment on Linux/Plesk infrastructure through iterative delivery coordinated directly with the client.',
    },
    stack: ['Laravel', 'MySQL', 'REST APIs', 'Linux / Plesk'],
  },
  {
    id: 'ey-sapb1',
    name: { es: 'Automatización contable sobre SAP B1', en: 'Accounting automation on SAP B1' },
    tagline: { es: 'Conciliaciones y validaciones contables automáticas sobre SAP B1.', en: 'Automated reconciliations and accounting checks on SAP B1.' },
    short: { es: 'Automatización SAP B1', en: 'SAP B1 automation' },
    client: 'Ernst & Young (EY)',
    org: 'Ernst & Young',
    country: { es: 'Lima, Perú', en: 'Lima, Peru' },
    period: '2021 – 2023',
    sector: 'consulting',
    summary: {
      es: 'Suite de automatización para los procesos contables de la cartera de clientes de la firma en SAP B1, bajo la metodología EY: conciliaciones bancarias, lectura y validación masiva de XML y herramientas de compras/ventas, elevando la calidad de datos y la puntualidad de los cierres.',
      en: 'Automation suite for the accounting processes of the firm’s SAP B1 client portfolio, under the EY methodology: bank reconciliations, massive XML reading and validation, and purchase/sales tools, raising data quality and closing punctuality.',
    },
    stack: ['Python', 'VBA', 'SQL', 'SAP B1', 'RPA'],
  },
  {
    id: 'ey-eeff',
    name: { es: 'Automatización de estados financieros (EEFF)', en: 'Financial statements automation' },
    tagline: { es: 'Estados financieros generados automáticamente, para cierres más rápidos.', en: 'Financial statements generated automatically, for faster closings.' },
    short: { es: 'Automatización EEFF', en: 'FS automation' },
    client: 'Ernst & Young (EY)',
    org: 'Tax Outsourcing Services',
    country: { es: 'Lima, Perú', en: 'Lima, Peru' },
    period: '2021 – 2022',
    sector: 'consulting',
    summary: {
      es: 'Automatización de la preparación de estados financieros para clientes de múltiples industrias del área de Tax Outsourcing: extracción y procesamiento de datos desde SAP B1 y generación automática de EEFF y reportes, acelerando los cierres contables y liberando horas del equipo.',
      en: 'Automated preparation of financial statements for clients across industries in Tax Outsourcing: data extraction and processing from SAP B1 with automatic FS and report generation, accelerating closings and freeing team hours.',
    },
    stack: ['Python', 'VBA', 'RPA', 'SAP B1'],
  },
];

// Etiquetas de UI compartidas.
export const ui = {
  contact: {
    intro: {
      es: 'Abierto a conversar sobre arquitectura de plataformas, liderazgo técnico, modernización en la nube e integración de IA en canales digitales.',
      en: 'Open to conversations on platform architecture, technical leadership, cloud modernization and AI integration in digital channels.',
    } as L,
    emailLabel: { es: 'Correo', en: 'Email' } as L,
    locationLabel: { es: 'Ubicación', en: 'Location' } as L,
    writeEmail: { es: 'Escribir un correo', en: 'Send an email' } as L,
  },
  footer: {
    statement: {
      es: 'Tech Lead. Plataformas backend y automatización inteligente de misión crítica, del contrato de la API al pase a producción.',
      en: 'Tech Lead. Mission-critical backend platforms and intelligent automation, from API contract to production release.',
    } as L,
    rights: { es: 'Todos los derechos reservados.', en: 'All rights reserved.' } as L,
  },
} as const;
