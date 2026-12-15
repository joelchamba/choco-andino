export type UserRole = 'estudiante' | 'tutor';
export type ThemeMode = 'light' | 'dark';
export type EntryStatus = 'pendiente' | 'validado' | 'observado';

export interface EvidenceLink {
  id: string;
  label: string;
  url: string;
}

export interface EvidenceFile {
  id: string;
  name: string;
  type: string;
  sizeBytes: number;
}

export interface BitacoraEntry {
  id: string;
  fecha: string;
  titulo: string;
  descripcion: string;
  horas: number;
  area: string;
  enlaces: EvidenceLink[];
  archivos: EvidenceFile[];
  estado: EntryStatus;
  comentarioTutor?: string;
  fechaRevision?: string;
  creadoEn: string;
  actualizadoEn: string;
}

export interface InternshipConfig {
  estudianteNombre: string;
  estudianteCedula: string;
  carrera: string;
  empresaNombre: string;
  tutorEmpresarial: string;
  tutorAcademico: string;
  fechaInicio: string;
  fechaFin: string;
  horasRequeridas: number;
  areasDisponibles: string[];
}

export interface HoursSummary {
  horasValidadas: number;
  horasPendientes: number;
  horasObservadas: number;
  horasTotalesRegistradas: number;
  horasRequeridas: number;
  horasRestantes: number;
  porcentajeValidadas: number;
  porcentajeRegistradas: number;
  conteoPorEstado: Record<EntryStatus, number>;
  totalRegistros: number;
}
