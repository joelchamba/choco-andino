import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import {
  BitacoraEntry,
  EntryStatus,
  EvidenceFile,
  EvidenceLink,
} from '../../core/models/bitacora.model';
import { BitacoraService } from '../../core/services/bitacora.service';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { EvidenceListComponent } from '../../shared/components/evidence-list/evidence-list.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

type FilterStatus = 'todos' | EntryStatus;

@Component({
  selector: 'app-bitacora-diaria',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    StatusBadgeComponent,
    EvidenceListComponent,
    EmptyStateComponent,
  ],
  template: `
    <section class="page-header">
      <div>
        <h1>Bitácora Diaria de Actividades</h1>
        <p class="page-subtitle">
          Registra tus jornadas, horas trabajadas y evidencias de pasantías FCT.
        </p>
      </div>
      <button
        type="button"
        class="btn btn-primary"
        (click)="openNewForm()"
      >
        {{ formOpen() && !editingId() ? 'Ocultar formulario' : '+ Registrar jornada' }}
      </button>
    </section>

    <!-- Formulario de creación / edición -->
    @if (formOpen()) {
      <section class="card entry-form-card">
        <div class="form-card-header">
          <div>
            <h2>{{ editingId() ? 'Editar registro de actividad' : 'Nuevo registro diario' }}</h2>
            @if (editingTutorComment()) {
              <p class="tutor-alert">
                <strong>Observación del tutor:</strong> {{ editingTutorComment() }}
              </p>
            }
          </div>
          <button type="button" class="btn btn-ghost btn-sm" (click)="cancelForm()">
            ✕ Cerrar
          </button>
        </div>

        <form [formGroup]="form" (ngSubmit)="submitEntry()" class="entry-form">
          <div class="form-row-3">
            <div class="form-field">
              <label for="entry-fecha">Fecha *</label>
              <input id="entry-fecha" type="date" formControlName="fecha" />
              @if (hasError('fecha')) {
                <span class="field-error">Selecciona una fecha válida.</span>
              }
            </div>

            <div class="form-field">
              <label for="entry-horas">Horas realizadas (0.5 - 12h) *</label>
              <input
                id="entry-horas"
                type="number"
                min="0.5"
                max="12"
                step="0.5"
                formControlName="horas"
              />
              @if (hasError('horas')) {
                <span class="field-error">Ingresa entre 0.5 y 12 horas válidas.</span>
              }
            </div>

            <div class="form-field">
              <label for="entry-area">Área / Departamento *</label>
              <select id="entry-area" formControlName="area">
                @for (area of store.config().areasDisponibles; track area) {
                  <option [value]="area">{{ area }}</option>
                }
              </select>
            </div>
          </div>

          <div class="form-field">
            <label for="entry-titulo">Título / Resumen de actividad *</label>
            <input
              id="entry-titulo"
              type="text"
              placeholder="Ej. Implementación de endpoints de autenticación JWT"
              formControlName="titulo"
            />
            @if (hasError('titulo')) {
              <span class="field-error">El título debe tener al menos 5 caracteres.</span>
            }
          </div>

          <div class="form-field">
            <label for="entry-desc">Descripción detallada *</label>
            <textarea
              id="entry-desc"
              rows="3"
              placeholder="Describe las tareas ejecutadas, herramientas utilizadas y resultados obtenidos..."
              formControlName="descripcion"
            ></textarea>
            @if (hasError('descripcion')) {
              <span class="field-error">Describe la actividad (mínimo 10 caracteres).</span>
            }
          </div>

          <!-- Evidencias: Enlaces y Archivos -->
          <div class="evidence-builder">
            <div class="evidence-block">
              <label>Enlaces de evidencia (Repositorios, Drive, Documentos)</label>
              <div class="link-adder">
                <input
                  type="text"
                  placeholder="Etiqueta (ej. PR #48)"
                  [(ngModel)]="draftLinkLabel"
                  [ngModelOptions]="{ standalone: true }"
                />
                <input
                  type="url"
                  placeholder="https://..."
                  [(ngModel)]="draftLinkUrl"
                  [ngModelOptions]="{ standalone: true }"
                />
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  (click)="addDraftLink()"
                >
                  + Enlace
                </button>
              </div>

              @if (draftLinks().length > 0) {
                <ul class="draft-list">
                  @for (lnk of draftLinks(); track lnk.id) {
                    <li>
                      <span>🔗 <strong>{{ lnk.label }}</strong> ({{ lnk.url }})</span>
                      <button
                        type="button"
                        class="btn btn-ghost btn-sm"
                        (click)="removeDraftLink(lnk.id)"
                      >
                        ✕
                      </button>
                    </li>
                  }
                </ul>
              }
            </div>

            <div class="evidence-block">
              <label>Archivos adjuntos (Capturas, PDF, Informes)</label>
              <div class="file-adder">
                <label class="btn btn-secondary btn-sm file-upload-btn">
                  📎 Seleccionar archivo(s)
                  <input
                    type="file"
                    multiple
                    hidden
                    (change)="onFilesSelected($event)"
                  />
                </label>
                <button
                  type="button"
                  class="btn btn-ghost btn-sm"
                  (click)="simulateAttachment()"
                >
                  + Simular adjunto PDF
                </button>
              </div>

              @if (draftFiles().length > 0) {
                <ul class="draft-list">
                  @for (fil of draftFiles(); track fil.id) {
                    <li>
                      <span>📎 {{ fil.name }} ({{ formatSize(fil.sizeBytes) }})</span>
                      <button
                        type="button"
                        class="btn btn-ghost btn-sm"
                        (click)="removeDraftFile(fil.id)"
                      >
                        ✕
                      </button>
                    </li>
                  }
                </ul>
              }
            </div>
          </div>

          <div class="form-actions">
            <button type="button" class="btn btn-secondary" (click)="cancelForm()">
              Cancelar
            </button>
            <button type="submit" class="btn btn-primary">
              {{ editingId() ? 'Guardar y reenviar a validación' : 'Guardar registro' }}
            </button>
          </div>
        </form>
      </section>
    }

    <!-- Barra de filtros -->
    <section class="card filters-card">
      <div class="filters-grid">
        <div class="form-field">
          <label for="flt-query">Buscar palabra clave</label>
          <input
            id="flt-query"
            type="search"
            placeholder="Título, descripción o área..."
            [ngModel]="filterQuery()"
            (ngModelChange)="filterQuery.set($event)"
          />
        </div>

        <div class="form-field">
          <label for="flt-status">Estado</label>
          <select
            id="flt-status"
            [ngModel]="filterStatus()"
            (ngModelChange)="filterStatus.set($event)"
          >
            <option value="todos">Todos los estados</option>
            <option value="pendiente">Pendiente de validación</option>
            <option value="validado">Validado por tutor</option>
            <option value="observado">Observado / Corrección</option>
          </select>
        </div>

        <div class="form-field">
          <label for="flt-from">Desde</label>
          <input
            id="flt-from"
            type="date"
            [ngModel]="filterFrom()"
            (ngModelChange)="filterFrom.set($event)"
          />
        </div>

        <div class="form-field">
          <label for="flt-to">Hasta</label>
          <input
            id="flt-to"
            type="date"
            [ngModel]="filterTo()"
            (ngModelChange)="filterTo.set($event)"
          />
        </div>
      </div>

      <div class="filters-meta">
        <span>
          Mostrando <strong>{{ filteredEntries().length }}</strong> de
          {{ store.sortedEntries().length }} registros
        </span>
        @if (hasActiveFilters()) {
          <button type="button" class="btn btn-ghost btn-sm" (click)="clearFilters()">
            Limpiar filtros
          </button>
        }
      </div>
    </section>

    <!-- Listado de registros -->
    @if (filteredEntries().length === 0) {
      <app-empty-state
        icon="🔍"
        title="No hay registros que coincidan"
        description="Ajusta los filtros de búsqueda o registra una nueva jornada de pasantías."
      >
        <button type="button" class="btn btn-primary btn-sm" (click)="clearFilters()">
          Restablecer filtros
        </button>
      </app-empty-state>
    } @else {
      <section class="entries-list">
        @for (entry of filteredEntries(); track entry.id) {
          <article class="card entry-card">
            <div class="entry-card__head">
              <div class="entry-meta">
                <span class="meta-chip">📅 {{ entry.fecha }}</span>
                <span class="meta-chip meta-chip--hours">⏱ {{ entry.horas }}h</span>
                <span class="meta-chip">🏢 {{ entry.area }}</span>
              </div>
              <app-status-badge [status]="entry.estado" />
            </div>

            <h3 class="entry-title">{{ entry.titulo }}</h3>
            <p class="entry-desc">{{ entry.descripcion }}</p>

            <div class="entry-evidences">
              <app-evidence-list [links]="entry.enlaces" [files]="entry.archivos" />
            </div>

            @if (entry.comentarioTutor) {
              <div
                class="tutor-feedback"
                [class.tutor-feedback--observed]="entry.estado === 'observado'"
              >
                <strong>Comentario del tutor ({{ entry.fechaRevision || 'Revisión' }}):</strong>
                <span>{{ entry.comentarioTutor }}</span>
              </div>
            }

            <div class="entry-card__footer">
              @if (entry.estado === 'validado') {
                <span class="locked-note">
                  🔒 Registro validado por el tutor (no editable)
                </span>
              } @else {
                <div class="entry-actions">
                  <button
                    type="button"
                    class="btn btn-secondary btn-sm"
                    (click)="startEdit(entry)"
                  >
                    ✏️ Editar
                  </button>
                  <button
                    type="button"
                    class="btn btn-ghost btn-sm delete-btn"
                    (click)="deleteEntry(entry)"
                  >
                    🗑️ Eliminar
                  </button>
                </div>
              }
            </div>
          </article>
        }
      </section>
    }
  `,
  styles: `
    .entry-form-card {
      margin-bottom: 1.25rem;
    }

    .form-card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 1rem;
      margin-bottom: 1rem;

      h2 {
        font-size: 1.1rem;
      }
    }

    .tutor-alert {
      margin-top: 0.45rem;
      padding: 0.55rem 0.75rem;
      border-radius: 8px;
      background-color: var(--status-observado-bg);
      color: var(--status-observado-text);
      border: 1px solid var(--status-observado-border);
      font-size: 0.85rem;
    }

    .entry-form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .form-row-3 {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 0.9rem;
    }

    .evidence-builder {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1rem;
      padding: 0.95rem;
      border-radius: 10px;
      background-color: var(--bg-surface-alt);
      border: 1px solid var(--border-color);
    }

    .evidence-block {
      display: flex;
      flex-direction: column;
      gap: 0.55rem;

      > label {
        font-size: 0.8125rem;
        font-weight: 600;
        color: var(--text-secondary);
      }
    }

    .link-adder {
      display: grid;
      grid-template-columns: 1fr 1.4fr auto;
      gap: 0.45rem;

      input {
        padding: 0.48rem 0.65rem;
        border-radius: 8px;
        border: 1px solid var(--border-strong);
        background-color: var(--bg-surface);
        color: var(--text-primary);
        min-width: 0;
      }
    }

    .file-adder {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .file-upload-btn {
      cursor: pointer;
    }

    .draft-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 0.35rem;

      li {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        font-size: 0.8rem;
        padding: 0.35rem 0.55rem;
        border-radius: 8px;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);

        span {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }
    }

    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 0.65rem;
    }

    .filters-card {
      margin-bottom: 1.25rem;
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }

    .filters-grid {
      display: grid;
      grid-template-columns: 1.5fr 1fr 0.85fr 0.85fr;
      gap: 0.8rem;
    }

    .filters-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.82rem;
      color: var(--text-secondary);
    }

    .entries-list {
      display: flex;
      flex-direction: column;
      gap: 0.9rem;
    }

    .entry-card {
      display: flex;
      flex-direction: column;
      gap: 0.7rem;

      &__head {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 0.5rem;
      }

      &__footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-top: 0.55rem;
        border-top: 1px solid var(--border-color);
      }
    }

    .entry-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
    }

    .meta-chip {
      font-size: 0.78rem;
      font-weight: 600;
      padding: 0.22rem 0.55rem;
      border-radius: 7px;
      background-color: var(--bg-surface-alt);
      border: 1px solid var(--border-color);
      color: var(--text-secondary);

      &--hours {
        color: var(--accent-primary);
        border-color: var(--accent-primary-soft);
      }
    }

    .entry-title {
      font-size: 1.05rem;
      font-weight: 700;
    }

    .entry-desc {
      font-size: 0.9rem;
      color: var(--text-secondary);
      line-height: 1.55;
    }

    .tutor-feedback {
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
      padding: 0.7rem 0.85rem;
      border-radius: 9px;
      background-color: var(--status-validado-bg);
      color: var(--status-validado-text);
      border: 1px solid var(--status-validado-border);
      font-size: 0.84rem;

      &--observed {
        background-color: var(--status-observado-bg);
        color: var(--status-observado-text);
        border-color: var(--status-observado-border);
      }
    }

    .locked-note {
      font-size: 0.8rem;
      color: var(--text-muted);
      font-weight: 500;
    }

    .entry-actions {
      display: flex;
      gap: 0.5rem;
    }

    .delete-btn:hover {
      color: var(--status-observado-text);
    }

    @media (max-width: 900px) {
      .form-row-3,
      .evidence-builder,
      .filters-grid {
        grid-template-columns: 1fr;
      }

      .link-adder {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class BitacoraDiariaComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  protected readonly store = inject(BitacoraService);

  protected readonly formOpen = signal(false);
  protected readonly editingId = signal<string | null>(null);
  protected readonly editingTutorComment = signal<string | null>(null);

  protected readonly draftLinks = signal<EvidenceLink[]>([]);
  protected readonly draftFiles = signal<EvidenceFile[]>([]);
  protected draftLinkLabel = '';
  protected draftLinkUrl = '';

  protected readonly filterQuery = signal('');
  protected readonly filterStatus = signal<FilterStatus>('todos');
  protected readonly filterFrom = signal('');
  protected readonly filterTo = signal('');

  protected readonly form = this.fb.nonNullable.group({
    fecha: [new Date().toISOString().slice(0, 10), [Validators.required]],
    horas: [8, [Validators.required, Validators.min(0.5), Validators.max(12)]],
    area: [this.store.config().areasDisponibles[0] ?? 'Desarrollo Frontend', [Validators.required]],
    titulo: ['', [Validators.required, Validators.minLength(5)]],
    descripcion: ['', [Validators.required, Validators.minLength(10)]],
  });

  protected readonly filteredEntries = computed(() => {
    const query = this.filterQuery().trim().toLowerCase();
    const status = this.filterStatus();
    const from = this.filterFrom();
    const to = this.filterTo();

    return this.store.sortedEntries().filter((entry) => {
      if (status !== 'todos' && entry.estado !== status) return false;
      if (from && entry.fecha < from) return false;
      if (to && entry.fecha > to) return false;
      if (query) {
        const haystack = `${entry.titulo} ${entry.descripcion} ${entry.area}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  });

  protected readonly hasActiveFilters = computed(
    () =>
      Boolean(
        this.filterQuery() ||
          this.filterStatus() !== 'todos' ||
          this.filterFrom() ||
          this.filterTo()
      )
  );

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      if (params['nuevo'] === '1') {
        this.openNewForm(true);
      }
      const estado = params['estado'] as FilterStatus | undefined;
      if (estado && ['todos', 'pendiente', 'validado', 'observado'].includes(estado)) {
        this.filterStatus.set(estado);
      }
    });
  }

  protected openNewForm(forceOpen = false): void {
    if (!forceOpen && this.formOpen() && !this.editingId()) {
      this.cancelForm();
      return;
    }
    this.resetFormState();
    this.formOpen.set(true);
  }

  protected startEdit(entry: BitacoraEntry): void {
    if (entry.estado === 'validado') return;
    this.editingId.set(entry.id);
    this.editingTutorComment.set(entry.comentarioTutor ?? null);
    this.form.patchValue({
      fecha: entry.fecha,
      horas: entry.horas,
      area: entry.area,
      titulo: entry.titulo,
      descripcion: entry.descripcion,
    });
    this.draftLinks.set(structuredClone(entry.enlaces));
    this.draftFiles.set(structuredClone(entry.archivos));
    this.formOpen.set(true);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  protected cancelForm(): void {
    this.formOpen.set(false);
    this.resetFormState();
  }

  protected submitEntry(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const payload = {
      fecha: raw.fecha,
      horas: Number(raw.horas),
      area: raw.area,
      titulo: raw.titulo.trim(),
      descripcion: raw.descripcion.trim(),
      enlaces: this.draftLinks(),
      archivos: this.draftFiles(),
    };

    const currentEditId = this.editingId();
    if (currentEditId) {
      this.store.updateEntry(currentEditId, payload);
    } else {
      this.store.addEntry(payload);
    }

    this.cancelForm();
  }

  protected deleteEntry(entry: BitacoraEntry): void {
    if (entry.estado === 'validado') return;
    this.store.deleteEntry(entry.id);
  }

  protected addDraftLink(): void {
    const url = this.draftLinkUrl.trim();
    if (!url) return;
    const normalizedUrl = /^https?:\/\//i.test(url) ? url : `https://${url}`;
    const label = this.draftLinkLabel.trim() || normalizedUrl;

    this.draftLinks.update((list) => [
      ...list,
      { id: this.store.generateId('lnk'), label, url: normalizedUrl },
    ]);
    this.draftLinkLabel = '';
    this.draftLinkUrl = '';
  }

  protected removeDraftLink(id: string): void {
    this.draftLinks.update((list) => list.filter((item) => item.id !== id));
  }

  protected onFilesSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;
    const added: EvidenceFile[] = Array.from(input.files).map((file) => ({
      id: this.store.generateId('fil'),
      name: file.name,
      type: file.type || 'application/octet-stream',
      sizeBytes: file.size,
    }));
    this.draftFiles.update((list) => [...list, ...added]);
    input.value = '';
  }

  protected simulateAttachment(): void {
    const num = this.draftFiles().length + 1;
    this.draftFiles.update((list) => [
      ...list,
      {
        id: this.store.generateId('fil'),
        name: `evidencia-jornada-${num}.pdf`,
        type: 'application/pdf',
        sizeBytes: 185400,
      },
    ]);
  }

  protected removeDraftFile(id: string): void {
    this.draftFiles.update((list) => list.filter((item) => item.id !== id));
  }

  protected clearFilters(): void {
    this.filterQuery.set('');
    this.filterStatus.set('todos');
    this.filterFrom.set('');
    this.filterTo.set('');
  }

  protected hasError(controlName: keyof typeof this.form.controls): boolean {
    const ctrl = this.form.controls[controlName];
    return ctrl.invalid && (ctrl.touched || ctrl.dirty);
  }

  protected formatSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    const kb = bytes / 1024;
    return kb < 1024 ? `${kb.toFixed(0)} KB` : `${(kb / 1024).toFixed(1)} MB`;
  }

  private resetFormState(): void {
    this.editingId.set(null);
    this.editingTutorComment.set(null);
    this.draftLinks.set([]);
    this.draftFiles.set([]);
    this.draftLinkLabel = '';
    this.draftLinkUrl = '';
    this.form.reset({
      fecha: new Date().toISOString().slice(0, 10),
      horas: 8,
      area: this.store.config().areasDisponibles[0] ?? 'Desarrollo Frontend',
      titulo: '',
      descripcion: '',
    });
  }
}
