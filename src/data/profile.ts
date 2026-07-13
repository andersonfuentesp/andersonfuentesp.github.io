// Contenido bilingüe del portafolio. Fuente única de verdad para ES/EN.
// Editar aquí actualiza ambos idiomas y todos los componentes.

export type Lang = 'es' | 'en';

export interface ExperienceItem {
  role: Record<Lang, string>;
  company: string;
  context: Record<Lang, string>;
  period: Record<Lang, string>;
  current?: boolean;
  highlights: Record<Lang, string[]>;
  stack: string[];
}

export interface CertItem {
  name: string;
  issuer: string;
  year: string;
  url?: string;
  logo: string; // ruta al logo de la entidad emisora
}

export interface EducationItem {
  title: Record<Lang, string>;
  org: string;
  period: string;
  lines?: Record<Lang, string[]>;
}

export const contact = {
  name: 'Anderson Fuentes',
  location: { es: 'Lima, Perú', en: 'Lima, Peru' } as Record<Lang, string>,
  email: 'andersonfuent@gmail.com',
  linkedin: 'https://www.linkedin.com/in/andersonfuentes',
  github: 'https://github.com/andersonfuentesp',
  photo: '/anderson-fuentes.jpg',
};

export const hero = {
  name: 'Anderson Fuentes',
  title: {
    es: 'Senior Backend Engineer',
    en: 'Senior Backend Engineer',
  } as Record<Lang, string>,
  subtitle: {
    es: 'Liderazgo técnico · Arquitectura de software · Automatización empresarial',
    en: 'Technical leadership · Software architecture · Enterprise automation',
  } as Record<Lang, string>,
  credentials: {
    location: { es: 'Lima, Perú', en: 'Lima, Peru' } as Record<Lang, string>,
    role: { es: 'Ingeniero de Sistemas', en: 'Systems Engineer' } as Record<Lang, string>,
    cip: 'CIP N.° 373783',
  },
  tagline: {
    es: 'Ingeniero de Sistemas con más de 5 años diseñando y liderando soluciones backend de misión crítica en banca, consultoría Big Four y servicios TI a escala empresarial.',
    en: 'Systems Engineer with 5+ years designing and leading mission-critical backend solutions across banking, Big Four consulting and enterprise-scale IT services.',
  } as Record<Lang, string>,
  ctaPrimary: { es: 'Ver portafolio', en: 'View portfolio' } as Record<Lang, string>,
  ctaSecondary: { es: 'Ver CV', en: 'View CV' } as Record<Lang, string>,
};

export const about = {
  title: { es: 'Sobre mí', en: 'About me' } as Record<Lang, string>,
  paragraphs: {
    es: [
      'Ingeniero de Sistemas titulado (Summa Cum Laude, primer puesto) con más de 5 años de experiencia en desarrollo de software, automatización de procesos (RPA) y transformación digital en entornos de banca, consultoría Big Four y servicios TI a escala empresarial.',
      'Me especializo en arquitecturas backend y full-stack (.NET, Python, Java, Node.js), integración de sistemas y APIs, ETL/datos (SQL Server, Oracle, SSIS) y soluciones de automatización inteligente en operaciones críticas.',
      'Perfil híbrido técnico-funcional con historial comprobado de optimización operativa, despliegues productivos y coordinación con stakeholders bajo marcos ágiles (Scrum).',
    ],
    en: [
      'Systems Engineer (Summa Cum Laude, top of class) with 5+ years of experience in software development, process automation (RPA) and digital transformation across banking, Big Four consulting and enterprise-scale IT services.',
      'I specialize in backend and full-stack architectures (.NET, Python, Java, Node.js), system & API integration, ETL/data (SQL Server, Oracle, SSIS) and intelligent automation for mission-critical operations.',
      'A hybrid technical-functional profile with a proven track record of operational optimization, production deployments and stakeholder coordination under agile frameworks (Scrum).',
    ],
  } as Record<Lang, string[]>,
  stats: [
    { value: '5+', label: { es: 'Años de experiencia', en: 'Years of experience' } },
    { value: '60+', label: { es: 'Proyectos entregados', en: 'Projects delivered' } },
    { value: '15K+', label: { es: 'Usuarios impactados en producción', en: 'Users impacted in production' } },
    { value: '+50%', label: { es: 'Productividad operativa optimizada', en: 'Operational productivity gained' } },
    { value: '6+', label: { es: 'Países en LATAM y Centroamérica', en: 'Countries across LATAM & Central America' } },
    { value: '3K+', label: { es: 'Horas/año automatizadas', en: 'Hours/year automated' } },
  ] as { value: string; label: Record<Lang, string> }[],
};

export const experience: ExperienceItem[] = [
  {
    role: { es: 'Senior Backend Engineer — Pacífico Seguros', en: 'Senior Backend Engineer — Pacífico Seguros' },
    company: 'IDM Technology',
    context: {
      es: 'Compañía de tecnología y desarrollo de productos digitales.',
      en: 'Technology company and digital product development.',
    },
    period: { es: 'Jul. 2026 – Actualidad', en: 'Jul 2026 – Present' },
    current: true,
    highlights: {
      es: [
        'Liderazgo técnico en el diseño y evolución de arquitecturas backend escalables para plataformas de alto tráfico del sector asegurador.',
        'Definición de estándares de ingeniería, buenas prácticas (Clean Code, testing) y mentoring técnico del equipo de desarrollo.',
        'Diseño de APIs, integraciones y servicios sobre infraestructura cloud, priorizando rendimiento, seguridad y observabilidad.',
      ],
      en: [
        'Technical leadership in the design and evolution of scalable backend architectures for high-traffic platforms in the insurance sector.',
        'Definition of engineering standards, best practices (Clean Code, testing) and technical mentoring of the development team.',
        'Design of APIs, integrations and services over cloud infrastructure, prioritizing performance, security and observability.',
      ],
    },
    stack: ['Arquitectura de software', 'Liderazgo técnico', 'Cloud', 'Microservicios', 'CI/CD'],
  },
  {
    role: { es: 'Software Engineer Semi Senior — Interbank', en: 'Semi Senior Software Engineer — Interbank' },
    company: 'EVOL (TSnet)',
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
      es: 'Ciudad de México (Remoto) — Consultoría TI y telecom con presencia en EE.UU. y LATAM.',
      en: 'Mexico City (Remote) — IT & telecom consulting across the US and LATAM.',
    },
    period: { es: 'Ene. 2023 – Nov. 2023', en: 'Jan 2023 – Nov 2023' },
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

// Capacidades de liderazgo / arquitectura — primer plano del Expertise (perfil senior).
export const leadershipAreas = [
  {
    title: { es: 'Arquitectura de Software', en: 'Software Architecture' } as Record<Lang, string>,
    desc: {
      es: 'Diseño de sistemas escalables y de bajo acoplamiento: microservicios, APIs, integración de plataformas y datos en operaciones de misión crítica.',
      en: 'Design of scalable, low-coupling systems: microservices, APIs, platform and data integration for mission-critical operations.',
    } as Record<Lang, string>,
  },
  {
    title: { es: 'Liderazgo Técnico · Tech Lead', en: 'Technical Leadership · Tech Lead' } as Record<Lang, string>,
    desc: {
      es: 'Mentoring de equipos multidisciplinarios, definición de estándares de ingeniería, coordinación con stakeholders y entregas bajo marcos ágiles (Scrum).',
      en: 'Mentoring of multidisciplinary teams, engineering standards, stakeholder coordination and delivery under agile frameworks (Scrum).',
    } as Record<Lang, string>,
  },
  {
    title: { es: 'Ingeniería Senior & Calidad', en: 'Senior Engineering & Quality' } as Record<Lang, string>,
    desc: {
      es: 'Clean Code, testing automatizado y alta cobertura, seguridad por diseño (OWASP, ISO 27001), CI/CD y despliegues productivos confiables end-to-end.',
      en: 'Clean Code, automated testing and high coverage, security by design (OWASP, ISO 27001), CI/CD and reliable end-to-end production deployments.',
    } as Record<Lang, string>,
  },
];

export const skillGroups = [
  {
    title: { es: 'Gestión, Seguridad & Estándares', en: 'Management, Security & Standards' } as Record<Lang, string>,
    items: ['Git', 'ISO 27001', 'Scrum', 'PMBOK', 'OWASP', 'OAuth / JWT'],
  },
  {
    title: { es: 'Desarrollo Full-Stack', en: 'Full-Stack Development' } as Record<Lang, string>,
    items: ['.NET / C#', 'Java / Spring', 'Python', 'Node.js', 'Laravel', 'Angular', 'React.js', 'Microservicios'],
  },
  {
    title: { es: 'Datos & ETL', en: 'Data & ETL' } as Record<Lang, string>,
    items: ['SQL Server (T-SQL)', 'Oracle', 'PostgreSQL', 'SSIS', 'MySQL', 'BigQuery'],
  },
  {
    title: { es: 'RPA & IA', en: 'RPA & AI' } as Record<Lang, string>,
    items: ['UiPath', 'Power Automate', 'Machine Learning', 'Automatización inteligente'],
  },
  {
    title: { es: 'Cloud, DevOps & Plataformas', en: 'Cloud, DevOps & Platforms' } as Record<Lang, string>,
    items: ['Azure', 'AWS', 'Power Platform', 'Docker', 'CI/CD', 'Linux', 'APIs REST'],
  },
];

export const certifications: CertItem[] = [
  {
    name: 'Microsoft Certified: Power Platform Fundamentals (PL-900)',
    issuer: 'Microsoft',
    year: '2026',
    url: 'https://learn.microsoft.com/es-es/users/andersonfuentes/credentials/980956dff277f011',
    logo: '/logos/microsoft.svg',
  },
  {
    name: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate',
    issuer: 'Oracle',
    year: '2025',
    url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=37E2EAE6A58F080C9395467C98466F6D21884BFB62917E0EA0CD6DD77140E021',
    logo: '/logos/oracle.svg',
  },
  {
    name: 'Intelligent Automation',
    issuer: 'Ernst & Young (EY)',
    year: '2025',
    url: 'https://www.credly.com/badges/927c1fab-adb6-4a17-bdc9-5b80b37ff8ba/public_url',
    logo: '/logos/ey.svg',
  },
  {
    name: 'Scrum Fundamentals Certified (SFC)',
    issuer: 'SCRUMstudy',
    year: '2025',
    url: 'https://c46e136a583f7e334124-ac22991740ab4ff17e21daf2ed577041.ssl.cf1.rackcdn.com/Certificate/ScrumFundamentalsCertified-AndersonFuentes-1105547.pdf',
    logo: '/logos/scrumstudy.svg',
  },
  {
    name: 'Colegiatura Profesional · CIP N.° 373783',
    issuer: 'Colegio de Ingenieros del Perú',
    year: '2025',
    logo: '/logos/cip.jpg',
  },
  {
    name: 'Software Development & Secure Programming',
    issuer: 'Universidad Autónoma del Perú',
    year: '2023',
    url: 'https://drive.google.com/file/d/14y3_kzXJISh7fjRJhYZDow3wQPZHNkbX/view?usp=sharing',
    logo: '/logos/uap.jpg',
  },
  {
    name: 'Congreso Internacional de Ingeniería y Arquitectura — IA aplicada',
    issuer: 'Universidad Autónoma del Perú',
    year: '2023',
    url: 'https://drive.google.com/file/d/1cmyvUKJVkmoW4GOnjSXV7lbsmwPL6_F7/view?usp=drive_link',
    logo: '/logos/uap.jpg',
  },
  {
    name: 'Chair — Rama Estudiantil IEEE, Universidad Autónoma del Perú',
    issuer: 'IEEE Peru Section',
    year: '2022',
    url: 'https://drive.google.com/file/d/1-zB0FnF-mWWu_v6kHFqFDpE8F-Xe5MRX/view?usp=drive_link',
    logo: '/logos/ieee.jpg',
  },
  {
    name: 'Ingeniería Inversa, Manufactura Aditiva y Diseño Industrial — SOLIDWORKS (CSWA)',
    issuer: 'Fundación Universitaria Konrad Lorenz',
    year: '2022',
    url: 'https://drive.google.com/file/d/1soN_QifRdY12VfIvVdU8Pi8wka8RG2JS/view?usp=drive_link',
    logo: '/logos/konradlorenz.jpg',
  },
  {
    name: 'IEEE Engineering International Research Conference (EIRCON 2021)',
    issuer: 'Sección Perú del IEEE',
    year: '2021',
    url: 'https://drive.google.com/file/d/1vzs6_RsAfZJPpxX-cRcsTYtQTjDn39dZ/view?usp=sharing',
    logo: '/logos/ieee.jpg',
  },
  {
    name: 'Diseño de Proyectos de Innovación',
    issuer: 'Pontificia Universidad Católica del Perú',
    year: '2021',
    url: 'https://drive.google.com/file/d/1XLCyBGxQZ9hUa_q27QhzLBjyWZ9ZUvlk/view?usp=sharing',
    logo: '/logos/pucp.jpg',
  },
  {
    name: 'Database Design & Programming (SQL · Java)',
    issuer: 'Universidad Autónoma del Perú',
    year: '2020',
    url: 'https://drive.google.com/file/d/14y3_kzXJISh7fjRJhYZDow3wQPZHNkbX/view?usp=sharing',
    logo: '/logos/uap.jpg',
  },
];

export const education: EducationItem[] = [
  {
    title: { es: 'Ingeniería de Sistemas', en: 'Systems Engineering' },
    org: 'Universidad Autónoma del Perú',
    period: '2019 – 2023',
    lines: {
      es: ['Título profesional · Summa Cum Laude (Primer puesto)', 'Bachiller en Ingeniería de Sistemas'],
      en: ['Professional degree · Summa Cum Laude (Top of class)', "Bachelor's in Systems Engineering"],
    },
  },
];

export const languages = [
  { name: { es: 'Español', en: 'Spanish' } as Record<Lang, string>, level: { es: 'Nativo', en: 'Native' } as Record<Lang, string> },
  { name: { es: 'Inglés', en: 'English' } as Record<Lang, string>, level: { es: 'Avanzado', en: 'Advanced' } as Record<Lang, string> },
];

export const leadership = {
  title: { es: 'Liderazgo & Voluntariado', en: 'Leadership & Volunteering' } as Record<Lang, string>,
  items: [
    {
      role: { es: 'Presidente — Rama IEEE', en: 'President — IEEE Branch' } as Record<Lang, string>,
      org: { es: 'Sección Perú IEEE · 2022', en: 'IEEE Peru Section · 2022' } as Record<Lang, string>,
    },
    {
      role: { es: 'Capacitador — Transformación Digital', en: 'Trainer — Digital Transformation' } as Record<Lang, string>,
      org: { es: 'Colegio de Ingenieros del Perú · 2019 – 2020', en: 'Peruvian Engineers Association · 2019 – 2020' } as Record<Lang, string>,
    },
  ],
};

// Perfil ejecutivo del CV (más profundo que el resumen de la home).
export const cvProfile: Record<Lang, string[]> = {
  es: [
    'Ingeniero de Sistemas colegiado, con más de 5 años de experiencia diseñando software y automatización en consultoría Big Four, banca y servicios TI corporativos. Convierto problemas complejos en soluciones robustas y escalables alineadas a los objetivos del negocio, con impacto medible en eficiencia operativa, cumplimiento normativo y continuidad del servicio.',
    'Especialista en arquitectura de soluciones backend, microservicios y operación en Cloud, con un dominio complementario de automatización inteligente y transformación digital mediante RPA y Power Platform. Intervengo procesos de extremo a extremo, rediseñando modelos operativos completos en lugar de soluciones aisladas, dentro de entornos regulados y de misión crítica.',
    'Con una visión técnica que orienta las decisiones de la dirección y el diseño de las soluciones de ingeniería, sostengo entornos de alto rendimiento con metodologías ágiles (Scrum) y prácticas DevOps, respaldadas por estándares internacionales de seguridad de la información y gestión de proyectos como ISO 27001 y PMBOK. Aporto criterio donde la decisión técnica pesa tanto como el resultado de negocio.',
  ],
  en: [
    'Chartered Systems Engineer with over 5 years of experience designing software and automation across Big Four consulting, banking and corporate IT services. I turn complex problems into robust, scalable solutions aligned with business objectives, with measurable impact on operational efficiency, regulatory compliance and service continuity.',
    'Specialist in backend solution architecture, microservices and cloud operations, complemented by intelligent automation and digital transformation through RPA and Power Platform. I work on processes end to end, redesigning complete operating models rather than isolated fixes, within regulated, mission-critical environments.',
    'With a technical vision that informs leadership decisions and engineering design, I sustain high-performing environments through agile methodologies (Scrum) and DevOps practices, backed by international standards for information security and project management such as ISO 27001 and PMBOK. I bring judgment where the technical call weighs as much as the business outcome.',
  ],
};

// ===== Portafolio de proyectos =====
export interface Project {
  name: Record<Lang, string>;
  client: string;
  org: string;
  country: Record<Lang, string>;
  period: string;
  summary: Record<Lang, string>;
  stack: string[];
}

export const projects: Project[] = [
  {
    name: { es: 'Core bancario — evolución del componente distribuido', en: 'Banking core — distributed component evolution' },
    client: 'Interbank',
    org: 'EVOL (TSnet)',
    country: { es: 'Lima, Perú', en: 'Lima, Peru' },
    period: '2025 – 2026',
    summary: {
      es: 'Evolución del core bancario en su componente distribuido, en coordinación con los sistemas host (mainframe) de la entidad: arquitectura de software para el procesamiento de servicios financieros, controles de cumplimiento AML/PLAFT con Stored Procedures y jobs críticos, y flujos de datos para reportes regulatorios, con gestión del proyecto bajo Scrum en Jira y pases certificados a producción.',
      en: 'Evolution of the banking core on its distributed side, in coordination with the bank’s host (mainframe) systems: software architecture for financial-service processing, AML/PLAFT compliance controls with stored procedures and critical jobs, and data flows for regulatory reporting, managed under Scrum in Jira with certified production releases.',
    },
    stack: ['Arquitectura de software', 'Desarrollo distribuido', 'Stored Procedures', 'Jobs batch', 'SSIS', 'Jira · Scrum', 'Azure'],
  },
  {
    name: { es: 'Radar Ciudadano — plataforma de atención municipal', en: 'Radar Ciudadano — municipal citizen-service platform' },
    client: 'Municipios de CDMX',
    org: 'Grupo ITAAI',
    country: { es: 'México · CDMX', en: 'Mexico · CDMX' },
    period: '2024',
    summary: {
      es: 'Plataforma de reporte y atención ciudadana para municipios de la CDMX: portal web administrativo para registrar, asignar y dar seguimiento a los reportes, y aplicación móvil para el ciudadano, con trazabilidad de extremo a extremo del ciclo de atención municipal.',
      en: 'Citizen reporting and service platform for CDMX municipalities: an administrative web portal to register, assign and track reports, plus a citizen-facing mobile app, with end-to-end traceability of the municipal service cycle.',
    },
    stack: ['Laravel', 'Flutter · Dart', 'Android', 'REST APIs', 'MySQL'],
  },
  {
    name: { es: 'Tablero operativo en tiempo real (tacómetro)', en: 'Real-time operations dashboard (tachometer)' },
    client: 'Vendemax',
    org: 'Grupo ITAAI',
    country: { es: 'México · CDMX', en: 'Mexico · CDMX' },
    period: '2024',
    summary: {
      es: 'Tablero de indicadores en tiempo real para la dirección del negocio: consolida la operación diaria de pedidos y ventas en métricas accionables al instante, sobre infraestructura Linux administrada en la nube de IONOS.',
      en: 'Real-time KPI dashboard for business leadership: it consolidates the daily order and sales operation into instantly actionable metrics, on Linux infrastructure managed on the IONOS cloud.',
    },
    stack: ['Next.js', 'Node.js', 'MySQL', 'Linux Ubuntu', 'PM2', 'IONOS'],
  },
  {
    name: { es: 'Plataforma web de pedidos en campo', en: 'Field ordering web platform' },
    client: 'Tortillas Mateo · Vendemax',
    org: 'Grupo ITAAI',
    country: { es: 'México · CDMX', en: 'Mexico · CDMX' },
    period: '2024',
    summary: {
      es: 'Aplicación web para el registro, gestión y trazabilidad de pedidos en campo, integrada mediante APIs REST con la operación central; agiliza la toma de pedidos del cliente y el control comercial de la distribución.',
      en: 'Web application for registering, managing and tracing field orders, integrated with the central operation through REST APIs; it streamlines customer order taking and the commercial control of distribution.',
    },
    stack: ['Laravel', 'Laravel Breeze', 'REST APIs', 'MySQL', 'IONOS'],
  },
  {
    name: { es: 'Gestión de procesos notariales', en: 'Notarial process management' },
    client: 'Notaría en CDMX',
    org: 'Grupo ITAAI',
    country: { es: 'México · CDMX', en: 'Mexico · CDMX' },
    period: '2024',
    summary: {
      es: 'Aplicativo web para la gestión integral de los procesos de una notaría: expedientes, documentos, clientes y catálogos, digitalizando el flujo documental y el control operativo del despacho.',
      en: 'Web application for the end-to-end management of a notary office’s processes: case files, documents, clients and catalogs, digitizing the document flow and the operational control of the practice.',
    },
    stack: ['Laravel', 'JavaScript', 'REST APIs', 'MySQL', 'IONOS'],
  },
  {
    name: { es: 'Transformación digital institucional', en: 'Institutional digital transformation' },
    client: 'Instituto Peruano de Psicología Contextual',
    org: '',
    country: { es: 'Lima, Perú', en: 'Lima, Peru' },
    period: '2024',
    summary: {
      es: 'Implementación integral de la plataforma institucional en la nube, digitalizando y automatizando los procesos académicos y administrativos del instituto sobre infraestructura escalable.',
      en: 'End-to-end implementation of the institutional cloud platform, digitizing and automating the institute’s academic and administrative processes on scalable infrastructure.',
    },
    stack: ['Microsoft Azure', 'Laravel', 'MySQL', 'Linux / Plesk'],
  },
  {
    name: { es: 'Plataforma web y automatización de procesos', en: 'Web platform & process automation' },
    client: 'Instituto Peruano de Terapias Conductuales',
    org: '',
    country: { es: 'Lima, Perú', en: 'Lima, Peru' },
    period: '2023',
    summary: {
      es: 'Presencia web institucional y digitalización de procesos internos, con integración de APIs REST y despliegue en infraestructura Linux/Plesk bajo entregas iterativas coordinadas directamente con el cliente.',
      en: 'Institutional web presence and internal process digitization, with REST API integration and deployment on Linux/Plesk infrastructure through iterative delivery coordinated directly with the client.',
    },
    stack: ['Laravel', 'MySQL', 'REST APIs', 'Linux / Plesk'],
  },
  {
    name: { es: 'Procesamiento y analítica de datos geoespaciales', en: 'Geospatial data processing & analytics' },
    client: 'Brightcomms',
    org: 'Brightcomms',
    country: { es: 'Guatemala · Nicaragua · El Salvador', en: 'Guatemala · Nicaragua · El Salvador' },
    period: '2023',
    summary: {
      es: 'Soluciones de procesamiento masivo de datos y analítica geoespacial con Machine Learning para cartografía y segmentación de operaciones de telecomunicaciones en Centroamérica, acelerando la entrega de información a las áreas de negocio.',
      en: 'Massive data processing and geospatial analytics with Machine Learning for cartography and segmentation of telecom operations across Central America, accelerating information delivery to business areas.',
    },
    stack: ['Python', 'Oracle / PostGIS', 'BigQuery', 'Machine Learning'],
  },
  {
    name: { es: 'Plataforma de Tax Technology (.NET)', en: 'Tax Technology platform (.NET)' },
    client: 'Ernst & Young (EY)',
    org: 'Ernst & Young',
    country: { es: 'Lima, Perú', en: 'Lima, Peru' },
    period: '2022 – 2025',
    summary: {
      es: 'Arquitectura central y canal único de servicios digitales del área para más de 600 usuarios, integrando IA/RPA, automatizaciones y controles tributario-contables en una operación escalable con control de accesos y monitoreo.',
      en: 'Central architecture and the area’s single digital-services channel for 600+ users, integrating AI/RPA, automations and tax-accounting controls into a scalable operation with access control and monitoring.',
    },
    stack: ['.NET', 'React.js', 'Power Platform', 'Python', 'UiPath'],
  },
  {
    name: { es: 'Integración tributaria con SUNAT', en: 'SUNAT tax integration' },
    client: 'Ernst & Young (EY)',
    org: 'Ernst & Young',
    country: { es: 'Lima, Perú', en: 'Lima, Peru' },
    period: '2022 – 2025',
    summary: {
      es: 'Servicios backend integrados con SUNAT (pruebas digitales SIRE, IGV mensual, Invoice Portal) para las validaciones tributarias de la cartera de clientes, con orquestación de APIs y colas; impacto de +30% en los ingresos del área.',
      en: 'Backend services integrated with SUNAT (SIRE digital testing, monthly IGV, Invoice Portal) for the client portfolio’s tax validations, with API and queue orchestration; +30% impact on area revenue.',
    },
    stack: ['.NET', 'Python', 'REST APIs', 'SUNAT', 'SQL Server'],
  },
  {
    name: { es: 'Automatización de estados financieros (EEFF)', en: 'Financial statements automation' },
    client: 'Ernst & Young (EY)',
    org: 'Tax Outsourcing Services',
    country: { es: 'Lima, Perú', en: 'Lima, Peru' },
    period: '2021 – 2022',
    summary: {
      es: 'Automatización de la preparación de estados financieros para clientes de múltiples industrias del área de Tax Outsourcing: extracción y procesamiento de datos desde SAP B1 y generación automática de EEFF y reportes, acelerando los cierres contables y liberando horas del equipo.',
      en: 'Automated preparation of financial statements for clients across industries in Tax Outsourcing: data extraction and processing from SAP B1 with automatic FS and report generation, accelerating closings and freeing team hours.',
    },
    stack: ['Python', 'VBA', 'RPA', 'SAP B1'],
  },
  {
    name: { es: 'Automatización contable sobre SAP B1', en: 'Accounting automation on SAP B1' },
    client: 'Ernst & Young (EY)',
    org: 'Ernst & Young',
    country: { es: 'Lima, Perú', en: 'Lima, Peru' },
    period: '2021 – 2023',
    summary: {
      es: 'Suite de automatización para los procesos contables de la cartera de clientes de la firma en SAP B1, bajo la metodología EY: conciliaciones bancarias, lectura y validación masiva de XML y herramientas de compras/ventas, elevando la calidad de datos y la puntualidad de los cierres.',
      en: 'Automation suite for the accounting processes of the firm’s SAP B1 client portfolio, under the EY methodology: bank reconciliations, massive XML reading and validation, and purchase/sales tools, raising data quality and closing punctuality.',
    },
    stack: ['Python', 'VBA', 'SQL', 'SAP B1', 'RPA'],
  },
];

// Etiquetas de UI (navegación, secciones, botones).
export const ui = {
  sections: {
    about: { es: 'Perfil profesional', en: 'Professional profile' },
    portfolio: { es: 'Portafolio', en: 'Portfolio' },
    experience: { es: 'Experiencia profesional', en: 'Professional experience' },
    skills: { es: 'Áreas de expertise', en: 'Areas of expertise' },
    certifications: { es: 'Certificaciones', en: 'Certifications' },
    education: { es: 'Formación académica', en: 'Education' },
    leadership: { es: 'Liderazgo y voluntariado', en: 'Leadership & volunteering' },
    contact: { es: 'Contacto', en: 'Contact' },
  },
  contact: {
    intro: {
      es: 'Disponible para conversaciones sobre arquitectura de software, liderazgo técnico y transformación digital.',
      en: 'Open to conversations on software architecture, technical leadership and digital transformation.',
    },
    emailLabel: { es: 'Correo', en: 'Email' },
    phoneLabel: { es: 'Teléfono', en: 'Phone' },
    locationLabel: { es: 'Ubicación', en: 'Location' },
    linkedinLabel: { es: 'LinkedIn', en: 'LinkedIn' },
    cvLabel: { es: 'Currículum', en: 'Résumé' },
  },
  footer: {
    rights: { es: 'Todos los derechos reservados.', en: 'All rights reserved.' },
    tagline: { es: 'Senior Backend Engineer', en: 'Senior Backend Engineer' },
  },
} as const;
