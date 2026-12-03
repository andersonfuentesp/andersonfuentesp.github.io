// Caso de estudio: Pacífico Seguros · plataforma de notificaciones push.
// Contenido depurado para web pública: sin cifras operativas del cliente (volúmenes,
// clientes, hallazgos de seguridad), ni repositorios, servidores, tickets o personas.
import type { IconName, L, Metric } from './profile';

type Text = string | L;

export interface ArchNode {
  icon: IconName;
  name: Text;
  detail: Text;
  subs?: L[];
}

export interface Initiative {
  icon: IconName;
  title: L;
  status: 'live' | 'progress';
  statusLabel: L;
  outcome: L;
}

export const pacificoCase = {
  eyebrow: { es: 'Caso de estudio · Seguros · 2026', en: 'Case study · Insurance · 2026' } as L,
  title: {
    es: 'Plataforma de notificaciones push para Mi Espacio Pacífico',
    en: 'Push notification platform for Mi Espacio Pacífico',
  } as L,
  lead: {
    es: 'Diseño y puesta en producción de los servicios con los que el canal de autoservicio de Pacífico Seguros notifica a sus clientes, sobre Azure.',
    en: 'Design and production rollout of the services Pacífico Seguros’ self-service channel uses to notify its customers, on Azure.',
  } as L,

  facts: [
    { label: { es: 'Rol', en: 'Role' }, value: { es: 'Senior Backend Engineer', en: 'Senior Backend Engineer' } },
    { label: { es: 'Cliente', en: 'Client' }, value: { es: 'Pacífico Seguros · vía IDM Technology', en: 'Pacífico Seguros · via IDM Technology' } },
    { label: { es: 'Periodo', en: 'Period' }, value: { es: 'Jul. – Dic. 2026', en: 'Jul – Dec 2026' } },
    { label: { es: 'Equipo', en: 'Team' }, value: { es: 'Chapter de backend digital', en: 'Digital backend chapter' } },
    { label: { es: 'Forma de trabajo', en: 'Way of working' }, value: { es: 'Scrum · de punta a punta', en: 'Scrum · end to end' } },
  ] as { label: L; value: L }[],

  // Indicadores propios de la entrega, sin datos operativos del cliente.
  kpis: [
    { value: '5', label: { es: 'iniciativas llevadas a producción', en: 'initiatives taken to production' }, icon: 'send' },
    { value: '100%', label: { es: 'de la base migrada, sin reactivar notificaciones', en: 'of the base migrated, no re-opt-in needed' }, icon: 'database' },
    { value: '0', label: { es: 'vulnerabilidades de dependencias al pasar a producción', en: 'dependency vulnerabilities when shipping' }, icon: 'shield' },
    { value: '3', label: { es: 'tipos de envío: individual, toda la base y segmentos', en: 'delivery types: individual, whole base and segments' }, icon: 'workflow' },
  ] as Metric[],

  challenge: {
    title: { es: 'Una plataforma propia para notificar a los clientes', en: 'A platform of its own to notify customers' } as L,
    text: {
      es: 'Las notificaciones del aplicativo dependían de una solución anterior, fuera de su arquitectura. La iniciativa le dio una plataforma propia sobre Azure, con el mismo ciclo de calidad y seguridad que el resto de sus servicios.',
      en: 'The app’s notifications depended on a legacy solution outside its architecture. The initiative gave it a platform of its own on Azure, under the same quality and security cycle as the rest of its services.',
    } as L,
    outcomes: [
      {
        icon: 'phone',
        title: { es: 'Para el cliente', en: 'For the customer' },
        items: {
          es: ['Preferencias por categoría', 'Bandeja de los últimos seis meses', 'Indicador de no leídas'],
          en: ['Per-category preferences', 'Six-month inbox', 'Unread indicator'],
        },
      },
      {
        icon: 'briefcase',
        title: { es: 'Para el negocio', en: 'For the business' },
        items: {
          es: ['Envíos individuales con trazabilidad', 'Campañas a toda la base o por segmento', 'Integración con canales de IA'],
          en: ['Individual messages with traceability', 'Campaigns to the whole base or a segment', 'Integration with AI channels'],
        },
      },
    ] as { icon: IconName; title: L; items: L<string[]> }[],
  },

  architecture: {
    note: { es: 'Vista simplificada', en: 'Simplified view' } as L,
    runtime: { es: 'Microservicios reactivos desplegados en AKS', en: 'Reactive microservices deployed on AKS' } as L,
    stages: [
      {
        label: { es: 'Canal', en: 'Channel' },
        nodes: [
          { icon: 'phone', name: { es: 'App Mi Espacio Pacífico', en: 'Mi Espacio Pacífico app' }, detail: { es: 'Autoservicio del cliente', en: 'Customer self-service' } },
          { icon: 'layers', name: 'Azure API Management', detail: { es: 'Publicación y gobierno de APIs', en: 'API publishing and governance' } },
          { icon: 'shield', name: { es: 'Microservicio de canal', en: 'Channel microservice' }, detail: { es: 'Valida la sesión', en: 'Validates the session' } },
        ],
      },
      {
        label: { es: 'Núcleo', en: 'Core' },
        nodes: [
          { icon: 'server', name: { es: 'Microservicio de soporte', en: 'Support microservice' }, detail: 'Java 17 · WebFlux · R2DBC' },
          { icon: 'database', name: 'Azure SQL', detail: { es: 'Clientes, preferencias y bandeja', en: 'Customers, preferences and inbox' } },
          { icon: 'lock', name: 'Key Vault', detail: { es: 'Secretos y credenciales', en: 'Secrets and credentials' } },
        ],
      },
      {
        label: { es: 'Mensajería', en: 'Messaging' },
        nodes: [
          {
            icon: 'workflow',
            name: { es: 'Azure Service Bus · tópico', en: 'Azure Service Bus · topic' },
            detail: { es: 'Al menos una vez, idempotente', en: 'At least once, idempotent' },
            subs: [
              { es: 'Individual', en: 'Individual' },
              { es: 'Toda la base', en: 'Whole base' },
              { es: 'Segmento', en: 'Segment' },
            ],
          },
          { icon: 'file', name: 'Azure Storage', detail: { es: 'Segmentos por archivo', en: 'File-based segments' } },
        ],
      },
      {
        label: { es: 'Entrega', en: 'Delivery' },
        nodes: [
          { icon: 'zap', name: { es: 'Consumidores', en: 'Consumers' }, detail: { es: 'Uno por tipo de envío', en: 'One per delivery type' } },
          { icon: 'send', name: 'Firebase Cloud Messaging', detail: 'HTTP v1' },
          { icon: 'bell', name: { es: 'Dispositivo del cliente', en: 'Customer device' }, detail: { es: 'Notificación push', en: 'Push notification' } },
        ],
      },
    ] as { label: L; nodes: ArchNode[] }[],
    aiLane: {
      label: { es: 'Canal de IA conversacional · en curso', en: 'Conversational AI channel · in progress' } as L,
      steps: [
        { es: 'Asistente conversacional', en: 'Conversational assistant' },
        { es: 'Fachada · API Management', en: 'Facade · API Management' },
        { es: 'API de comunicaciones', en: 'Communications API' },
        { es: 'Microservicio de soporte', en: 'Support microservice' },
      ] as L[],
    },
  },

  initiatives: [
    {
      icon: 'bell',
      title: { es: 'Plataforma de notificaciones', en: 'Notification platform' },
      status: 'live',
      statusLabel: { es: 'En producción', en: 'Live' },
      outcome: {
        es: 'Enrolamiento, preferencias y bandeja sobre microservicios reactivos, diseñados API-First.',
        en: 'Enrollment, preferences and inbox on reactive microservices, designed API-first.',
      },
    },
    {
      icon: 'database',
      title: { es: 'Migración de clientes', en: 'Customer migration' },
      status: 'live',
      statusLabel: { es: 'En producción', en: 'Live' },
      outcome: {
        es: 'Toda la base trasladada en ventanas nocturnas, con script idempotente y plan de reversa.',
        en: 'The whole base moved in overnight windows, with an idempotent script and rollback plan.',
      },
    },
    {
      icon: 'workflow',
      title: { es: 'Campañas masivas', en: 'Mass campaigns' },
      status: 'live',
      statusLabel: { es: 'En producción', en: 'Live' },
      outcome: {
        es: 'Tópicos de Service Bus con suscripciones filtradas y segmentos por archivo.',
        en: 'Service Bus topics with filtered subscriptions and file-based segments.',
      },
    },
    {
      icon: 'shield',
      title: { es: 'Spring Boot 4 y seguridad', en: 'Spring Boot 4 and security' },
      status: 'live',
      statusLabel: { es: 'En producción', en: 'Live' },
      outcome: {
        es: 'Catálogo de versiones corporativo y vulnerabilidades de dependencias en cero.',
        en: 'Corporate version catalog and zero dependency vulnerabilities.',
      },
    },
    {
      icon: 'check-circle',
      title: { es: 'Indicador de no leídas', en: 'Unread indicator' },
      status: 'live',
      statusLabel: { es: 'En producción', en: 'Live' },
      outcome: {
        es: 'Evolución retrocompatible del contrato, sin romper el aplicativo.',
        en: 'Backward-compatible contract evolution, without breaking the app.',
      },
    },
    {
      icon: 'message',
      title: { es: 'Asistente conversacional', en: 'Conversational assistant' },
      status: 'progress',
      statusLabel: { es: 'En curso', en: 'In progress' },
      outcome: {
        es: 'Envíos por la nueva arquitectura, con una sola fuente de clientes y preferencias.',
        en: 'Delivery through the new architecture, with a single source of customers and preferences.',
      },
    },
    {
      icon: 'bot',
      title: { es: 'APIs para un agente de IA', en: 'APIs for an AI agent' },
      status: 'progress',
      statusLabel: { es: 'En curso', en: 'In progress' },
      outcome: {
        es: 'Fachadas gobernadas en API Management para consultas de pólizas y pagos.',
        en: 'Governed API Management facades for policy and payment queries.',
      },
    },
    {
      icon: 'send',
      title: { es: 'Envío a Firebase', en: 'Firebase delivery' },
      status: 'progress',
      statusLabel: { es: 'En desarrollo', en: 'In development' },
      outcome: {
        es: 'Definición técnica y acompañamiento del microservicio que reemplaza al componente heredado.',
        en: 'Technical definition and coaching for the microservice replacing the legacy component.',
      },
    },
  ] as Initiative[],

  pipeline: [
    { icon: 'file', title: { es: 'Contrato', en: 'Contract' }, desc: { es: 'OpenAPI en SwaggerHub, registrado en Port.', en: 'OpenAPI in SwaggerHub, registered in Port.' } },
    { icon: 'git-branch', title: { es: 'Pull request', en: 'Pull request' }, desc: { es: 'TDD, ambiente efímero en AKS y doble aprobación.', en: 'TDD, ephemeral AKS environment and two approvals.' } },
    { icon: 'layers', title: { es: 'Integración', en: 'Integration' }, desc: { es: 'Despliegue y pruebas con QA.', en: 'Deployment and testing with QA.' } },
    { icon: 'shield', title: { es: 'Certificación', en: 'Certification' }, desc: { es: 'QA, DAST y Ethical Hacking.', en: 'QA, DAST and ethical hacking.' } },
    { icon: 'send', title: { es: 'Producción', en: 'Production' }, desc: { es: 'Gestión de cambios con plan de reversa.', en: 'Change management with a rollback plan.' } },
  ] as { icon: IconName; title: L; desc: L }[],

  decisions: [
    {
      icon: 'database',
      title: { es: 'Migración idempotente', en: 'Idempotent migration' },
      why: { es: 'Re-ejecutable sin duplicar y sin perder a quien se reactiva entre ventanas.', en: 'Re-runnable without duplicates, and no one lost between windows.' },
    },
    {
      icon: 'workflow',
      title: { es: 'Enrutamiento por propiedades', en: 'Property-based routing' },
      why: { es: 'Filtros de Service Bus sobre propiedades del mensaje, no sobre el cuerpo.', en: 'Service Bus filters on message properties, not on the body.' },
    },
    {
      icon: 'activity',
      title: { es: 'Streaming y cursor', en: 'Streaming and cursors' },
      why: { es: 'Grandes volúmenes sin cargar archivos en memoria ni degradar consultas.', en: 'Large volumes without loading files into memory or slowing queries.' },
    },
    {
      icon: 'check-circle',
      title: { es: 'Al menos una vez', en: 'At least once' },
      why: { es: 'Entrega garantizada e idempotente: nadie recibe la misma notificación dos veces.', en: 'Guaranteed, idempotent delivery: no one gets the same notification twice.' },
    },
    {
      icon: 'file',
      title: { es: 'Contratos retrocompatibles', en: 'Backward-compatible contracts' },
      why: { es: 'Campos opcionales: el aplicativo en producción nunca se rompe.', en: 'Optional fields: the production app never breaks.' },
    },
    {
      icon: 'zap',
      title: { es: 'Sin bloquear el event loop', en: 'Never block the event loop' },
      why: { es: 'Llamadas bloqueantes aisladas fuera del hilo reactivo.', en: 'Blocking calls isolated off the reactive thread.' },
    },
  ] as { icon: IconName; title: L; why: L }[],

  governance: [
    { icon: 'book', label: { es: 'Guía de lineamientos backend', en: 'Backend guidelines' } },
    { icon: 'file', label: { es: 'Manuales de pase con rollback', en: 'Release runbooks with rollback' } },
    { icon: 'check-circle', label: { es: 'Historias con DoR y DoD', en: 'Stories with DoR and DoD' } },
    { icon: 'briefcase', label: { es: 'Reporte diario a la Product Owner', en: 'Daily reporting to the Product Owner' } },
    { icon: 'users', label: { es: 'Acompañamiento a desarrolladores y QA', en: 'Coaching for developers and QA' } },
    { icon: 'compass', label: { es: 'Coordinación con arquitectura, DevOps y seguridad', en: 'Coordination with architecture, DevOps and security' } },
  ] as { icon: IconName; label: L }[],

  // Cada tecnología con su logo (simple-icons) o, si no existe, un icono de línea.
  stack: [
    {
      icon: 'code',
      title: { es: 'Backend', en: 'Backend' },
      items: [
        { label: 'Java 17', si: 'siOpenjdk' },
        { label: 'Spring Boot 4', si: 'siSpringboot' },
        { label: 'Spring WebFlux', si: 'siSpring' },
        { label: 'Project Reactor', icon: 'zap' },
        { label: 'R2DBC', icon: 'database' },
        { label: 'Gradle', si: 'siGradle' },
      ],
    },
    {
      icon: 'cloud',
      title: { es: 'Azure', en: 'Azure' },
      items: [
        { label: 'AKS', si: 'siKubernetes' },
        { label: 'API Management', icon: 'layers' },
        { label: 'Service Bus', icon: 'send' },
        { label: 'Azure SQL', icon: 'database' },
        { label: 'Key Vault', icon: 'lock' },
        { label: 'Storage', icon: 'server' },
      ],
    },
    {
      icon: 'git-branch',
      title: { es: 'Entrega', en: 'Delivery' },
      items: [
        { label: 'GitHub Actions', si: 'siGithubactions' },
        { label: 'Docker', si: 'siDocker' },
        { label: 'Terraform', si: 'siTerraform' },
        { label: 'Port', icon: 'compass' },
        { label: 'SwaggerHub', si: 'siSwagger' },
      ],
    },
    {
      icon: 'shield',
      title: { es: 'Calidad y seguridad', en: 'Quality & security' },
      items: [
        { label: 'JUnit', si: 'siJunit5' },
        { label: 'Mockito', icon: 'code' },
        { label: 'StepVerifier', icon: 'check-circle' },
        { label: 'Karate', icon: 'activity' },
        { label: 'SonarQube', si: 'siSonarqubeserver' },
        { label: 'DAST', icon: 'shield' },
        { label: 'Ethical Hacking', icon: 'target' },
      ],
    },
    {
      icon: 'database',
      title: { es: 'Datos y mensajería', en: 'Data & messaging' },
      items: [
        { label: 'SQL Server · T-SQL', icon: 'database' },
        { label: 'Liquibase', si: 'siLiquibase' },
        { label: 'Firebase Cloud Messaging', si: 'siFirebase' },
      ],
    },
  ] as { icon: IconName; title: L; items: { label: string; si?: string; icon?: IconName }[] }[],

  timeline: [
    { when: { es: 'Jul.', en: 'Jul' }, text: { es: 'Contratos API-First y modelo de datos.', en: 'API-first contracts and data model.' } },
    { when: { es: 'Ago.', en: 'Aug' }, text: { es: 'Servicios y aprovisionamiento en Azure.', en: 'Services and Azure provisioning.' } },
    { when: { es: 'Set.', en: 'Sep' }, text: { es: 'Seguridad en cero y primeros pases a producción.', en: 'Zero vulnerabilities and first production releases.' } },
    { when: { es: 'Oct.', en: 'Oct' }, text: { es: 'Migración y salida de la solución anterior.', en: 'Migration and legacy shutdown.' } },
    { when: { es: 'Nov.', en: 'Nov' }, text: { es: 'Campañas masivas y canales de IA.', en: 'Mass campaigns and AI channels.' } },
  ] as { when: L; text: L }[],
};
