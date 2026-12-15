import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BitacoraEntry } from '../../core/models/bitacora.model';
import { BitacoraService } from '../../core/services/bitacora.service';
import { EvidenceListComponent } from '../../shared/components/evidence-list/evidence-list.component';
import { ProgressBarComponent } from '../../shared/components/progress-bar/progress-bar.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

interface GroupedAreaReport {
  area: string;
  horas: number;
  entries: BitacoraEntry[];
}

@Component({
  selector: 'app-informe-final',
  standalone: true,
  imports: [
    FormsModule,
    ProgressBarComponent,
    StatusBadgeComponent,
    EvidenceListComponent,
  ],
  template: `
    <section class="page-header no-print">
      <div>
        <h1>Informe Final FCT</h1>
        <p class="page-subtitle">
          Consolidado oficial de actividades, horas cumplidas y evidencias de pasantía.
        </p>
      </div>
      <div class="export-actions">
        <button type="button" class="btn btn-secondary" (click)="downloadTextSummary()">
          📄 Descargar .TXT
        </button>
        <button type="button" class="btn btn-secondary" (click)="downloadJsonBackup()">
          📦 Exportar .JSON
        </button>
        <button type="button" class="btn btn-primary" (click)="printReport()">
          🖨️ Imprimir / PDF
        </button>
      </div>
    </section>

    <div class="report-controls card no-print">
      <label class="toggle-check">
        <input
          type="checkbox"
          [ngModel]="onlyValidated()"
          (ngModelChange)="onlyValidated.set($event)"
        />
        <span>Incluir únicamente actividades <strong>validadas por el tutor</strong></span>
      </label>
      <span class="report-count">
        {{ includedEntries().length }} actividad(es) incluidas en este informe
      </span>
    </div>

    <!-- Documento consolidado (optimizado para pantalla y @media print) -->
    <article class="report-sheet card">
      <header class="report-header">
        <div>
          <span class="report-kicker">FORMACIÓN EN CENTROS DE TRABAJO (FCT)</span>
          <h2>Informe Consolidado de Pasantías</h2>
        </div>
        <div class="report-date">
          <span>Fecha de emisión</span>
          <strong>{{ todayDate }}</strong>
        </div>
      </header>

      <!-- Datos generales -->
      <section class="report-section">
        <h3>1. Datos Generales del Periodo</h3>
        <div class="info-grid">
          <div class="info-item">
            <span>Estudiante</span>
            <strong>{{ store.config().estudianteNombre }}</strong>
          </div>
          <div class="info-item">
            <span>Identificación</span>
            <strong>{{ store.config().estudianteCedula }}</strong>
          </div>
          <div class="info-item">
            <span>Carrera / Especialidad</span>
            <strong>{{ store.config().carrera }}</strong>
          </div>
          <div class="info-item">
            <span>Empresa Receptora</span>
            <strong>{{ store.config().empresaNombre }}</strong>
          </div>
          <div class="info-item">
            <span>Tutor Empresarial</span>
            <strong>{{ store.config().tutorEmpresarial }}</strong>
          </div>
          <div class="info-item">
            <span>Tutor Académico</span>
            <strong>{{ store.config().tutorAcademico }}</strong>
          </div>
          <div class="info-item">
            <span>Periodo de Pasantía</span>
            <strong>{{ store.config().fechaInicio }} al {{ store.config().fechaFin }}</strong>
          </div>
          <div class="info-item">
            <span>Cumplimiento de Horas</span>
            <strong>
              {{ store.summary().horasValidadas }}h validadas /
              {{ store.summary().horasTotalesRegistradas }}h registradas
              (Meta: {{ store.summary().horasRequeridas }}h)
            </strong>
          </div>
        </div>

        <div class="report-progress">
          <app-progress-bar
            [value]="store.summary().porcentajeValidadas"
            [secondaryValue]="store.summary().porcentajeRegistradas"
            label="Avance oficial certificado"
          />
        </div>
      </section>

      <!-- Resumen agrupado por área -->
      <section class="report-section">
        <h3>2. Actividades y Evidencias Agrupadas por Área</h3>

        @if (groupedByArea().length === 0) {
          <p class="empty-msg">
            No existen registros que cumplan con el filtro seleccionado.
          </p>
        } @else {
          <div class="area-groups">
            @for (group of groupedByArea(); track group.area) {
              <div class="area-group">
                <div class="area-group__head">
                  <h4>{{ group.area }}</h4>
                  <span class="area-hours">
                    {{ group.horas }} horas · {{ group.entries.length }} actividad(es)
                  </span>
                </div>

                <div class="area-entries">
                  @for (entry of group.entries; track entry.id) {
                    <div class="report-entry">
                      <div class="report-entry__top">
                        <span class="entry-date">{{ entry.fecha }} ({{ entry.horas }}h)</span>
                        <app-status-badge [status]="entry.estado" />
                      </div>
                      <strong>{{ entry.titulo }}</strong>
                      <p>{{ entry.descripcion }}</p>
                      <app-evidence-list [links]="entry.enlaces" [files]="entry.archivos" />
                      @if (entry.comentarioTutor) {
                        <small class="tutor-note">
                          Revisión tutor ({{ entry.fechaRevision }}): {{ entry.comentarioTutor }}
                        </small>
                      }
                    </div>
                  }
                </div>
              </div>
            }
          </div>
        }
      </section>

      <!-- Firmas -->
      <section class="report-section signatures-section">
        <h3>3. Conformidad y Firmas</h3>
        <div class="signatures-grid">
          <div class="signature-box">
            <div class="signature-line"></div>
            <strong>{{ store.config().estudianteNombre }}</strong>
            <span>Estudiante Pasante</span>
          </div>
          <div class="signature-box">
            <div class="signature-line"></div>
            <strong>{{ store.config().tutorEmpresarial }}</strong>
            <span>Tutor Empresarial · {{ store.config().empresaNombre }}</span>
          </div>
          <div class="signature-box">
            <div class="signature-line"></div>
            <strong>{{ store.config().tutorAcademico }}</strong>
            <span>Tutor Académico FCT</span>
          </div>
        </div>
      </section>
    </article>
  `,
  styles: `
    .export-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.55rem;
    }

    .report-controls {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1.25rem;
    }

    .toggle-check {
      display: inline-flex;
      align-items: center;
      gap: 0.55rem;
      cursor: pointer;
      font-size: 0.9rem;

      input {
        width: 17px;
        height: 17px;
        accent-color: var(--accent-primary);
      }
    }

    .report-count {
      font-size: 0.82rem;
      color: var(--text-muted);
      font-weight: 600;
    }

    .report-sheet {
      display: flex;
      flex-direction: column;
      gap: 1.75rem;
      padding: 1.75rem;
    }

    .report-header {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-start;
      gap: 1rem;
      padding-bottom: 1.1rem;
      border-bottom: 2px solid var(--border-strong);

      h2 {
        font-size: 1.4rem;
        margin-top: 0.25rem;
      }
    }

    .report-kicker {
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: var(--accent-primary);
    }

    .report-date {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      font-size: 0.82rem;
      color: var(--text-secondary);

      strong {
        color: var(--text-primary);
      }
    }

    .report-section {
      display: flex;
      flex-direction: column;
      gap: 0.95rem;

      h3 {
        font-size: 1.05rem;
        padding-bottom: 0.4rem;
        border-bottom: 1px solid var(--border-color);
      }
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 0.85rem;
    }

    .info-item {
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
      padding: 0.7rem 0.85rem;
      border-radius: 9px;
      background-color: var(--bg-surface-alt);
      border: 1px solid var(--border-color);

      span {
        font-size: 0.74rem;
        font-weight: 600;
        color: var(--text-muted);
      }

      strong {
        font-size: 0.88rem;
        color: var(--text-primary);
      }
    }

    .report-progress {
      margin-top: 0.25rem;
    }

    .area-groups {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .area-group {
      border: 1px solid var(--border-color);
      border-radius: 10px;
      overflow: hidden;

      &__head {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 0.5rem;
        padding: 0.75rem 1rem;
        background-color: var(--bg-surface-alt);
        border-bottom: 1px solid var(--border-color);

        h4 {
          font-size: 0.96rem;
        }
      }
    }

    .area-hours {
      font-size: 0.8rem;
      font-weight: 700;
      color: var(--accent-primary);
    }

    .area-entries {
      display: flex;
      flex-direction: column;
      divide-y: 1px solid var(--border-color);
    }

    .report-entry {
      padding: 0.9rem 1rem;
      border-bottom: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
      gap: 0.45rem;

      &:last-child {
        border-bottom: none;
      }

      &__top {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 0.4rem;
      }

      p {
        font-size: 0.86rem;
        color: var(--text-secondary);
        line-height: 1.5;
      }
    }

    .entry-date {
      font-size: 0.78rem;
      font-weight: 700;
      color: var(--text-muted);
    }

    .tutor-note {
      font-size: 0.78rem;
      color: var(--status-validado-text);
    }

    .signatures-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1.5rem;
      margin-top: 1.5rem;
    }

    .signature-box {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 0.25rem;

      strong {
        font-size: 0.85rem;
      }

      span {
        font-size: 0.75rem;
        color: var(--text-muted);
      }
    }

    .signature-line {
      width: 100%;
      height: 44px;
      border-bottom: 1px solid var(--border-strong);
      margin-bottom: 0.35rem;
    }

    .empty-msg {
      font-size: 0.9rem;
      color: var(--text-muted);
    }

    @media (max-width: 768px) {
      .report-sheet {
        padding: 1.1rem;
      }

      .report-date {
        align-items: flex-start;
      }

      .signatures-grid {
        grid-template-columns: 1fr;
        gap: 1.25rem;
      }
    }
  `,
})
export class InformeFinalComponent {
  protected readonly store = inject(BitacoraService);
  protected readonly onlyValidated = signal(false);
  protected readonly todayDate = new Date().toISOString().slice(0, 10);

  protected readonly includedEntries = computed(() => {
    const entries = this.store.sortedEntries();
    return this.onlyValidated()
      ? entries.filter((e) => e.estado === 'validado')
      : entries;
  });

  protected readonly groupedByArea = computed<GroupedAreaReport[]>(() => {
    const map = new Map<string, GroupedAreaReport>();
    for (const entry of this.includedEntries()) {
      const current = map.get(entry.area) ?? {
        area: entry.area,
        horas: 0,
        entries: [],
      };
      current.horas = Number((current.horas + entry.horas).toFixed(1));
      current.entries.push(entry);
      map.set(entry.area, current);
    }
    return [...map.values()].sort((a, b) => b.horas - a.horas);
  });

  protected printReport(): void {
    if (typeof window !== 'undefined') {
      window.print();
    }
  }

  protected downloadTextSummary(): void {
    const cfg = this.store.config();
    const sum = this.store.summary();
    const lines: string[] = [
      'INFORME FINAL DE PASANTÍAS FCT',
      '==============================',
      `Estudiante: ${cfg.estudianteNombre} (${cfg.estudianteCedula})`,
      `Carrera: ${cfg.carrera}`,
      `Empresa: ${cfg.empresaNombre}`,
      `Tutor Empresarial: ${cfg.tutorEmpresarial}`,
      `Tutor Académico: ${cfg.tutorAcademico}`,
      `Periodo: ${cfg.fechaInicio} al ${cfg.fechaFin}`,
      `Horas Validadas: ${sum.horasValidadas}h / ${sum.horasRequeridas}h (${sum.porcentajeValidadas}%)`,
      `Horas Totales Registradas: ${sum.horasTotalesRegistradas}h`,
      '',
      'ACTIVIDADES POR ÁREA:',
      '---------------------',
    ];

    for (const group of this.groupedByArea()) {
      lines.push(`\n[${group.area}] - ${group.horas}h`);
      for (const entry of group.entries) {
        lines.push(`  - ${entry.fecha} (${entry.horas}h) [${entry.estado.toUpperCase()}]: ${entry.titulo}`);
        lines.push(`    ${entry.descripcion}`);
      }
    }

    this.triggerDownload(
      `informe-fct-${this.todayDate}.txt`,
      lines.join('\n'),
      'text/plain;charset=utf-8'
    );
  }

  protected downloadJsonBackup(): void {
    const payload = {
      generadoEn: new Date().toISOString(),
      configuracion: this.store.config(),
      resumen: this.store.summary(),
      registros: this.includedEntries(),
    };
    this.triggerDownload(
      `bitacora-fct-${this.todayDate}.json`,
      JSON.stringify(payload, null, 2),
      'application/json;charset=utf-8'
    );
  }

  private triggerDownload(filename: string, content: string, mimeType: string): void {
    if (typeof document === 'undefined') return;
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(url);
  }
}
