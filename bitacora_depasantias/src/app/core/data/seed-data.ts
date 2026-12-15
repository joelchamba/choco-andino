import { BitacoraEntry, InternshipConfig } from '../models/bitacora.model';

export const DEFAULT_INTERNSHIP_CONFIG: InternshipConfig = {
  estudianteNombre: 'Mateo Sebastián Paredes López',
  estudianteCedula: '1724589310',
  carrera: 'Desarrollo de Software / FCT',
  empresaNombre: 'AndesTech Soluciones Digitales S.A.',
  tutorEmpresarial: 'Ing. Carolina Mendoza',
  tutorAcademico: 'Mgs. Roberto Villavicencio',
  fechaInicio: '2026-10-05',
  fechaFin: '2026-12-18',
  horasRequeridas: 240,
  areasDisponibles: [
    'Desarrollo Frontend',
    'Desarrollo Backend',
    'Control de Calidad (QA)',
    'Base de Datos',
    'Soporte y DevOps',
    'Documentación Técnica',
  ],
};

export const SEED_BITACORA_ENTRIES: BitacoraEntry[] = [
  {
    id: 'fct-001',
    fecha: '2026-11-16',
    titulo: 'Inducción corporativa y configuración de entorno de desarrollo',
    descripcion:
      'Participación en la sesión de bienvenida sobre políticas de seguridad de la información, flujo GitFlow y arquitectura del sistema. Instalación de Node.js, Angular CLI, Docker y acceso al repositorio institucional.',
    horas: 8,
    area: 'Soporte y DevOps',
    enlaces: [
      {
        id: 'lnk-1',
        label: 'Guía de Onboarding Técnico',
        url: 'https://docs.andestech.example.com/onboarding',
      },
    ],
    archivos: [
      {
        id: 'fil-1',
        name: 'acta-induccion-fct.pdf',
        type: 'application/pdf',
        sizeBytes: 342180,
      },
    ],
    estado: 'validado',
    comentarioTutor: 'Excelente arranque. Entorno configurado sin inconvenientes.',
    fechaRevision: '2026-11-17',
    creadoEn: '2026-11-16T17:10:00.000Z',
    actualizadoEn: '2026-11-17T09:30:00.000Z',
  },
  {
    id: 'fct-002',
    fecha: '2026-11-18',
    titulo: 'Maquetación responsive del módulo de clientes',
    descripcion:
      'Implementación de vistas de listado y detalle de clientes utilizando componentes standalone y CSS Grid/Flexbox con soporte para pantallas móviles y tablets.',
    horas: 8,
    area: 'Desarrollo Frontend',
    enlaces: [
      {
        id: 'lnk-2',
        label: 'Pull Request #42 - Vista Clientes',
        url: 'https://git.andestech.example.com/crm/pulls/42',
      },
    ],
    archivos: [
      {
        id: 'fil-2',
        name: 'captura-responsive-clientes.png',
        type: 'image/png',
        sizeBytes: 814500,
      },
    ],
    estado: 'validado',
    comentarioTutor: 'Diseño limpio y sin desbordamientos en móvil.',
    fechaRevision: '2026-11-19',
    creadoEn: '2026-11-18T17:30:00.000Z',
    actualizadoEn: '2026-11-19T10:15:00.000Z',
  },
  {
    id: 'fct-003',
    fecha: '2026-11-23',
    titulo: 'Optimización de consultas SQL en reportes mensuales',
    descripcion:
      'Análisis de planes de ejecución en PostgreSQL para el reporte de facturación. Creación de índices compuestos que redujeron el tiempo de respuesta de 4.2s a 380ms.',
    horas: 7.5,
    area: 'Base de Datos',
    enlaces: [
      {
        id: 'lnk-3',
        label: 'Script de migración de índices',
        url: 'https://git.andestech.example.com/crm/blob/main/db/migrations/019_idx.sql',
      },
    ],
    archivos: [
      {
        id: 'fil-3',
        name: 'benchmark-consultas.csv',
        type: 'text/csv',
        sizeBytes: 24890,
      },
    ],
    estado: 'validado',
    comentarioTutor: 'Gran mejora de rendimiento verificada en ambiente de pruebas.',
    fechaRevision: '2026-11-24',
    creadoEn: '2026-11-23T16:45:00.000Z',
    actualizadoEn: '2026-11-24T11:00:00.000Z',
  },
  {
    id: 'fct-004',
    fecha: '2026-11-27',
    titulo: 'Implementación de validaciones y manejo de errores en API REST',
    descripcion:
      'Estandarización de respuestas de error HTTP 400/422 en los endpoints de registro de órdenes y pruebas de integración con colección de Postman.',
    horas: 8,
    area: 'Desarrollo Backend',
    enlaces: [
      {
        id: 'lnk-4',
        label: 'Colección Postman v2',
        url: 'https://drive.andestech.example.com/qa/ordenes-api.json',
      },
    ],
    archivos: [],
    estado: 'validado',
    comentarioTutor: 'Validado. Contratos de API alineados con frontend.',
    fechaRevision: '2026-11-28',
    creadoEn: '2026-11-27T17:20:00.000Z',
    actualizadoEn: '2026-11-28T08:50:00.000Z',
  },
  {
    id: 'fct-005',
    fecha: '2026-12-02',
    titulo: 'Ejecución de pruebas funcionales y reporte de incidencias sprint 4',
    descripcion:
      'Revisión de 18 casos de prueba sobre el flujo de autenticación y recuperación de contraseña. Registro de 3 defectos menores en tablero Jira.',
    horas: 6,
    area: 'Control de Calidad (QA)',
    enlaces: [
      {
        id: 'lnk-5',
        label: 'Tablero QA Sprint 4',
        url: 'https://jira.andestech.example.com/boards/14',
      },
    ],
    archivos: [
      {
        id: 'fil-4',
        name: 'matriz-pruebas-sprint4.xlsx',
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        sizeBytes: 129400,
      },
    ],
    estado: 'observado',
    comentarioTutor:
      'Por favor adjunta las capturas de evidencia de los 3 bugs reportados o el enlace directo a los tickets.',
    fechaRevision: '2026-12-03',
    creadoEn: '2026-12-02T17:00:00.000Z',
    actualizadoEn: '2026-12-03T09:10:00.000Z',
  },
  {
    id: 'fct-006',
    fecha: '2026-12-09',
    titulo: 'Documentación de endpoints y diagramas de secuencia del módulo FCT',
    descripcion:
      'Elaboración de la documentación técnica en Markdown y OpenAPI para el servicio de notificaciones, incluyendo ejemplos de payload y códigos de estado.',
    horas: 7,
    area: 'Documentación Técnica',
    enlaces: [
      {
        id: 'lnk-6',
        label: 'Wiki Técnica - Notificaciones',
        url: 'https://docs.andestech.example.com/api/notificaciones',
      },
    ],
    archivos: [
      {
        id: 'fil-5',
        name: 'especificacion-openapi.yaml',
        type: 'text/yaml',
        sizeBytes: 48200,
      },
    ],
    estado: 'pendiente',
    creadoEn: '2026-12-09T17:15:00.000Z',
    actualizadoEn: '2026-12-09T17:15:00.000Z',
  },
  {
    id: 'fct-007',
    fecha: '2026-12-14',
    titulo: 'Desarrollo de panel de métricas con Signals y exportación de reportes',
    descripcion:
      'Construcción de tarjetas KPI reactivas y vista imprimible con estilos @media print para consolidar el seguimiento semanal de actividades.',
    horas: 8,
    area: 'Desarrollo Frontend',
    enlaces: [
      {
        id: 'lnk-7',
        label: 'Commit feat/metricas-fct',
        url: 'https://git.andestech.example.com/crm/commit/9b4e12a',
      },
    ],
    archivos: [
      {
        id: 'fil-6',
        name: 'vista-previa-reporte.pdf',
        type: 'application/pdf',
        sizeBytes: 512000,
      },
    ],
    estado: 'pendiente',
    creadoEn: '2026-12-14T18:00:00.000Z',
    actualizadoEn: '2026-12-14T18:00:00.000Z',
  },
];
