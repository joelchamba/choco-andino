import { Injectable, computed, effect, signal } from '@angular/core';
import {
  BitacoraEntry,
  EntryStatus,
  HoursSummary,
  InternshipConfig,
  ThemeMode,
  UserRole,
} from '../models/bitacora.model';
import { DEFAULT_INTERNSHIP_CONFIG, SEED_BITACORA_ENTRIES } from '../data/seed-data';

const STORAGE_KEYS = {
  ENTRIES: 'fct_bitacora_entries_v1',
  CONFIG: 'fct_bitacora_config_v1',
  ROLE: 'fct_bitacora_role_v1',
  THEME: 'fct_bitacora_theme_v1',
} as const;

export interface AreaStats {
  area: string;
  horasValidadas: number;
  horasTotales: number;
  registros: number;
}

@Injectable({
  providedIn: 'root',
})
export class BitacoraService {
  private readonly _entries = signal<BitacoraEntry[]>(this.loadEntries());
  private readonly _config = signal<InternshipConfig>(this.loadConfig());
  private readonly _role = signal<UserRole>(this.loadRole());
  private readonly _theme = signal<ThemeMode>(this.loadTheme());

  readonly entries = this._entries.asReadonly();
  readonly config = this._config.asReadonly();
  readonly role = this._role.asReadonly();
  readonly theme = this._theme.asReadonly();

  readonly sortedEntries = computed(() =>
    [...this._entries()].sort((a, b) => {
      const dateDiff = b.fecha.localeCompare(a.fecha);
      return dateDiff !== 0 ? dateDiff : b.creadoEn.localeCompare(a.creadoEn);
    })
  );

  readonly summary = computed<HoursSummary>(() => {
    const list = this._entries();
    const horasRequeridas = Math.max(1, this._config().horasRequeridas || 240);

    let horasValidadas = 0;
    let horasPendientes = 0;
    let horasObservadas = 0;
    const conteoPorEstado: Record<EntryStatus, number> = {
      pendiente: 0,
      validado: 0,
      observado: 0,
    };

    for (const item of list) {
      conteoPorEstado[item.estado]++;
      if (item.estado === 'validado') {
        horasValidadas += item.horas;
      } else if (item.estado === 'pendiente') {
        horasPendientes += item.horas;
      } else {
        horasObservadas += item.horas;
      }
    }

    const horasTotalesRegistradas = horasValidadas + horasPendientes + horasObservadas;
    const horasRestantes = Math.max(0, Number((horasRequeridas - horasValidadas).toFixed(1)));
    const porcentajeValidadas = Math.min(
      100,
      Math.round((horasValidadas / horasRequeridas) * 1000) / 10
    );
    const porcentajeRegistradas = Math.min(
      100,
      Math.round((horasTotalesRegistradas / horasRequeridas) * 1000) / 10
    );

    return {
      horasValidadas: Number(horasValidadas.toFixed(1)),
      horasPendientes: Number(horasPendientes.toFixed(1)),
      horasObservadas: Number(horasObservadas.toFixed(1)),
      horasTotalesRegistradas: Number(horasTotalesRegistradas.toFixed(1)),
      horasRequeridas,
      horasRestantes,
      porcentajeValidadas,
      porcentajeRegistradas,
      conteoPorEstado,
      totalRegistros: list.length,
    };
  });

  readonly areaBreakdown = computed<AreaStats[]>(() => {
    const map = new Map<string, AreaStats>();
    for (const entry of this._entries()) {
      const current = map.get(entry.area) ?? {
        area: entry.area,
        horasValidadas: 0,
        horasTotales: 0,
        registros: 0,
      };
      current.horasTotales = Number((current.horasTotales + entry.horas).toFixed(1));
      if (entry.estado === 'validado') {
        current.horasValidadas = Number((current.horasValidadas + entry.horas).toFixed(1));
      }
      current.registros += 1;
      map.set(entry.area, current);
    }
    return [...map.values()].sort((a, b) => b.horasTotales - a.horasTotales);
  });

  constructor() {
    effect(() => {
      this.saveToStorage(STORAGE_KEYS.ENTRIES, this._entries());
    });
    effect(() => {
      this.saveToStorage(STORAGE_KEYS.CONFIG, this._config());
    });
    effect(() => {
      this.saveToStorage(STORAGE_KEYS.ROLE, this._role());
    });
    effect(() => {
      const theme = this._theme();
      this.saveToStorage(STORAGE_KEYS.THEME, theme);
      if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('data-theme', theme);
      }
    });
  }

  setRole(role: UserRole): void {
    this._role.set(role);
  }

  toggleTheme(): void {
    this._theme.update((current) => (current === 'light' ? 'dark' : 'light'));
  }

  setTheme(theme: ThemeMode): void {
    this._theme.set(theme);
  }

  updateConfig(partial: Partial<InternshipConfig>): void {
    this._config.update((prev) => ({
      ...prev,
      ...partial,
      horasRequeridas: Math.max(1, Number(partial.horasRequeridas ?? prev.horasRequeridas)),
    }));
  }

  addEntry(
    payload: Omit<BitacoraEntry, 'id' | 'estado' | 'creadoEn' | 'actualizadoEn'>
  ): BitacoraEntry {
    const now = new Date().toISOString();
    const newEntry: BitacoraEntry = {
      ...payload,
      id: this.generateId('fct'),
      estado: 'pendiente',
      creadoEn: now,
      actualizadoEn: now,
    };
    this._entries.update((list) => [newEntry, ...list]);
    return newEntry;
  }

  updateEntry(
    id: string,
    payload: Partial<
      Pick<
        BitacoraEntry,
        'fecha' | 'titulo' | 'descripcion' | 'horas' | 'area' | 'enlaces' | 'archivos'
      >
    >
  ): boolean {
    let updated = false;
    const now = new Date().toISOString();

    this._entries.update((list) =>
      list.map((entry) => {
        if (entry.id !== id || entry.estado === 'validado') {
          return entry;
        }
        updated = true;
        return {
          ...entry,
          ...payload,
          // Si estaba observado y el estudiante lo corrige, vuelve a pendiente de revisión
          estado: 'pendiente',
          actualizadoEn: now,
        };
      })
    );
    return updated;
  }

  deleteEntry(id: string): boolean {
    const target = this._entries().find((item) => item.id === id);
    if (!target || target.estado === 'validado') {
      return false;
    }
    this._entries.update((list) => list.filter((item) => item.id !== id));
    return true;
  }

  reviewEntry(
    id: string,
    decision: Extract<EntryStatus, 'validado' | 'observado'>,
    comentarioTutor: string
  ): boolean {
    let reviewed = false;
    const today = new Date().toISOString().slice(0, 10);
    const now = new Date().toISOString();

    this._entries.update((list) =>
      list.map((entry) => {
        if (entry.id !== id) {
          return entry;
        }
        reviewed = true;
        return {
          ...entry,
          estado: decision,
          comentarioTutor: comentarioTutor.trim() || undefined,
          fechaRevision: today,
          actualizadoEn: now,
        };
      })
    );
    return reviewed;
  }

  resetDemoData(): void {
    this._entries.set(structuredClone(SEED_BITACORA_ENTRIES));
    this._config.set(structuredClone(DEFAULT_INTERNSHIP_CONFIG));
  }

  generateId(prefix = 'id'): string {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
    }
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }

  private loadEntries(): BitacoraEntry[] {
    const parsed = this.readFromStorage<BitacoraEntry[]>(STORAGE_KEYS.ENTRIES);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return structuredClone(SEED_BITACORA_ENTRIES);
  }

  private loadConfig(): InternshipConfig {
    const parsed = this.readFromStorage<InternshipConfig>(STORAGE_KEYS.CONFIG);
    if (parsed && typeof parsed.horasRequeridas === 'number') {
      return { ...DEFAULT_INTERNSHIP_CONFIG, ...parsed };
    }
    return structuredClone(DEFAULT_INTERNSHIP_CONFIG);
  }

  private loadRole(): UserRole {
    const parsed = this.readFromStorage<UserRole>(STORAGE_KEYS.ROLE);
    return parsed === 'tutor' ? 'tutor' : 'estudiante';
  }

  private loadTheme(): ThemeMode {
    const parsed = this.readFromStorage<ThemeMode>(STORAGE_KEYS.THEME);
    if (parsed === 'dark' || parsed === 'light') {
      return parsed;
    }
    return 'light';
  }

  private readFromStorage<T>(key: string): T | null {
    try {
      if (typeof localStorage === 'undefined') return null;
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  }

  private saveToStorage(key: string, value: unknown): void {
    try {
      if (typeof localStorage === 'undefined') return;
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignora errores de cuota en navegadores restringidos
    }
  }
}
