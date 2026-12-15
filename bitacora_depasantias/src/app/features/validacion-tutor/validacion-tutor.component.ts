import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BitacoraEntry, EntryStatus } from '../../core/models/bitacora.model';
import { BitacoraService } from '../../core/services/bitacora.service';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { EvidenceListComponent } from '../../shared/components/evidence-list/evidence-list.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

type ReviewTab = 'pendiente' | 'observado' | 'validado' | 'todos';

@Component({
  selector: 'app-validacion-tutor',
  standalone: true,
  imports: [FormsModule, StatusBadgeComponent, EvidenceListComponent, EmptyStateComponent],
  template: `
    <section class="page-header">
      <div>
        <h1>Validación del Tutor</h1>
        <p class="page-subtitle">
          Revisa las actividades diarias, verifica evidencias y aprueba o solicita correcciones.
        </p>
      </div>

      <div class="role-indicator">
        <span class="role-label">Rol activo:</span>
        <button
          type="button"
          class="btn btn-sm"
          [class.btn-primary]="store.role() === 'tutor'"
          [class.btn-secondary]="store.role() !== 'tutor'"
          (click)="store.setRole(store.role() === 'tutor' ? 'estudiante' : 'tutor')"
        >
          {{ store.role() === 'tutor' ? '👨‍🏫 Modo Tutor activo' : '🎓 Cambiar a Modo Tutor' }}
        </button>
      </div>
    </section>

    @if (store.role() !== 'tutor') {
      <section class="card role-banner">
        <div>
          <h3>Estás navegando en modo Estudiante</h3>
          <p>
            Para aprobar o devolver registros con observaciones, cambia al modo Tutor usando el
            selector lateral o el botón de arriba.
          </p>
        </div>
        <button type="button" class="btn btn-primary" (click)="store.setRole('tutor')">
          Activar Modo Tutor
        </button>
      </section>
    }

    <!-- Pestañas de estado -->
    <section class="tabs-bar">
      <button
        type="button"
        class="tab-btn"
        [class.is-active]="activeTab() === 'pendiente'"
        (click)="activeTab.set('pendiente')"
      >
        Pendientes
        <span class="tab-count">{{ store.summary().conteoPorEstado.pendiente }}</span>
      </button>
      <button
        type="button"
        class="tab-btn"
        [class.is-active]="activeTab() === 'observado'"
        (click)="activeTab.set('observado')"
      >
        Observados
        <span class="tab-count">{{ store.summary().conteoPorEstado.observado }}</span>
      </button>
      <button
        type="button"
        class="tab-btn"
        [class.is-active]="activeTab() === 'validado'"
        (click)="activeTab.set('validado')"
      >
        Validados
        <span class="tab-count">{{ store.summary().conteoPorEstado.validado }}</span>
      </button>
      <button
        type="button"
        class="tab-btn"
        [class.is-active]="activeTab() === 'todos'"
        (click)="activeTab.set('todos')"
      >
        Todos
        <span class="tab-count">{{ store.summary().totalRegistros }}</span>
      </button>
    </section>

    @if (visibleEntries().length === 0) {
      <app-empty-state
        icon="✅"
        title="Sin registros en esta bandeja"
        description="No hay actividades pendientes o filtradas en esta categoría."
      />
    } @else {
      <section class="review-list">
        @for (entry of visibleEntries(); track entry.id) {
          <article class="card review-card">
            <div class="review-card__top">
              <div class="meta-group">
                <span class="meta-chip">📅 {{ entry.fecha }}</span>
                <span class="meta-chip meta-chip--hours">⏱ {{ entry.horas }}h</span>
                <span class="meta-chip">🏢 {{ entry.area }}</span>
              </div>
              <app-status-badge [status]="entry.estado" />
            </div>

            <h3>{{ entry.titulo }}</h3>
            <p class="review-desc">{{ entry.descripcion }}</p>

            <div class="review-evidences">
              <span class="sub-label">Evidencias adjuntas:</span>
              <app-evidence-list [links]="entry.enlaces" [files]="entry.archivos" />
            </div>

            @if (entry.fechaRevision) {
              <div class="revision-info">
                Última revisión: <strong>{{ entry.fechaRevision }}</strong>
                @if (entry.comentarioTutor) {
                  <span> · "{{ entry.comentarioTutor }}"</span>
                }
              </div>
            }

            @if (store.role() === 'tutor') {
              <div class="review-box">
                <div class="form-field">
                  <label [for]="'comment-' + entry.id">
                    Comentario / Retroalimentación del tutor
                  </label>
                  <textarea
                    [id]="'comment-' + entry.id"
                    rows="2"
                    placeholder="Escribe una observación o nota de aprobación..."
                    [ngModel]="getCommentDraft(entry)"
                    (ngModelChange)="setCommentDraft(entry.id, $event)"
                  ></textarea>
                  @if (validationErrorId() === entry.id) {
                    <span class="field-error">
                      Ingresa un comentario indicando qué debe corregir el estudiante.
                    </span>
                  }
                </div>

                <div class="review-actions">
                  <button
                    type="button"
                    class="btn btn-danger btn-sm"
                    (click)="submitDecision(entry, 'observado')"
                  >
                    ↩ Devolver con observación
                  </button>
                  <button
                    type="button"
                    class="btn btn-success btn-sm"
                    (click)="submitDecision(entry, 'validado')"
                  >
                    ✓ Aprobar y validar ({{ entry.horas }}h)
                  </button>
                </div>
              </div>
            }
          </article>
        }
      </section>
    }
  `,
  styles: `
    .role-indicator {
      display: flex;
      align-items: center;
      gap: 0.6rem;
    }

    .role-label {
      font-size: 0.82rem;
      color: var(--text-secondary);
      font-weight: 600;
    }

    .role-banner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      margin-bottom: 1.25rem;
      background-color: var(--accent-primary-soft);
      border-color: var(--accent-primary);

      h3 {
        font-size: 1rem;
      }

      p {
        margin-top: 0.2rem;
        font-size: 0.86rem;
        color: var(--text-secondary);
      }
    }

    .tabs-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 1.25rem;
    }

    .tab-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.5rem 0.9rem;
      border-radius: 10px;
      border: 1px solid var(--border-color);
      background-color: var(--bg-surface);
      color: var(--text-secondary);
      font-weight: 600;
      font-size: 0.85rem;
      cursor: pointer;
      transition: all 0.15s ease;

      &:hover {
        background-color: var(--bg-hover);
        color: var(--text-primary);
      }

      &.is-active {
        background-color: var(--accent-primary);
        border-color: var(--accent-primary);
        color: #ffffff;

        .tab-count {
          background-color: rgba(255, 255, 255, 0.22);
          color: #ffffff;
        }
      }
    }

    .tab-count {
      padding: 0.1rem 0.45rem;
      border-radius: 999px;
      font-size: 0.75rem;
      background-color: var(--bg-surface-alt);
      color: var(--text-primary);
    }

    .review-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .review-card {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;

      &__top {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 0.5rem;
      }

      h3 {
        font-size: 1.05rem;
      }
    }

    .meta-group {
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
      }
    }

    .review-desc {
      font-size: 0.9rem;
      color: var(--text-secondary);
      line-height: 1.55;
    }

    .review-evidences {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }

    .sub-label {
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--text-muted);
    }

    .revision-info {
      font-size: 0.8rem;
      color: var(--text-secondary);
      padding: 0.5rem 0.75rem;
      border-radius: 8px;
      background-color: var(--bg-surface-alt);
      border: 1px solid var(--border-color);
    }

    .review-box {
      padding-top: 0.75rem;
      border-top: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .review-actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 0.6rem;
    }
  `,
})
export class ValidacionTutorComponent {
  protected readonly store = inject(BitacoraService);

  protected readonly activeTab = signal<ReviewTab>('pendiente');
  protected readonly commentDrafts = signal<Record<string, string>>({});
  protected readonly validationErrorId = signal<string | null>(null);

  protected readonly visibleEntries = computed(() => {
    const tab = this.activeTab();
    const list = this.store.sortedEntries();
    if (tab === 'todos') return list;
    return list.filter((entry) => entry.estado === tab);
  });

  protected getCommentDraft(entry: BitacoraEntry): string {
    const drafts = this.commentDrafts();
    return drafts[entry.id] ?? entry.comentarioTutor ?? '';
  }

  protected setCommentDraft(id: string, value: string): void {
    this.commentDrafts.update((prev) => ({ ...prev, [id]: value }));
    if (this.validationErrorId() === id && value.trim()) {
      this.validationErrorId.set(null);
    }
  }

  protected submitDecision(
    entry: BitacoraEntry,
    decision: Extract<EntryStatus, 'validado' | 'observado'>
  ): void {
    const comment = this.getCommentDraft(entry).trim();
    if (decision === 'observado' && !comment) {
      this.validationErrorId.set(entry.id);
      return;
    }
    this.validationErrorId.set(null);
    this.store.reviewEntry(
      entry.id,
      decision,
      comment || 'Actividad verificada y aprobada.'
    );
  }
}
