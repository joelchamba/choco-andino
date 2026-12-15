import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BitacoraService } from '../../core/services/bitacora.service';
import { ProgressBarComponent } from '../../shared/components/progress-bar/progress-bar.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, FormsModule, ProgressBarComponent, StatusBadgeComponent],
  template: `
    <section class="page-header">
      <div>
        <h1>Panel Principal FCT</h1>
        <p class="page-subtitle">
          {{ store.config().estudianteNombre }} · {{ store.config().empresaNombre }}
        </p>
      </div>
      <div class="header-actions">
        <button
          type="button"
          class="btn btn-secondary"
          (click)="showConfig.set(!showConfig())"
        >
          ⚙️ {{ showConfig() ? 'Cerrar configuración' : 'Configurar pasantía' }}
        </button>
        <a
          routerLink="/bitacora"
          [queryParams]="{ nuevo: '1' }"
          class="btn btn-primary"
        >
          + Nuevo registro diario
        </a>
      </div>
    </section>

    <!-- Panel de configuración rápida de pasantía -->
    @if (showConfig()) {
      <section class="card config-panel">
        <div class="config-panel__header">
          <div>
            <h2>Configuración de Pasantía</h2>
            <p>Ajusta la meta de horas requeridas y los datos generales del periodo.</p>
          </div>
        </div>
        <form class="config-grid" (ngSubmit)="saveConfig()">
          <div class="form-field">
            <label for="cfg-horas">Horas requeridas FCT</label>
            <input
              id="cfg-horas"
              type="number"
              min="10"
              max="2000"
              step="1"
              [(ngModel)]="draftHorasRequeridas"
              name="horasRequeridas"
              required
            />
          </div>
          <div class="form-field">
            <label for="cfg-estudiante">Estudiante</label>
            <input
              id="cfg-estudiante"
              type="text"
              [(ngModel)]="draftEstudiante"
              name="estudianteNombre"
              required
            />
          </div>
          <div class="form-field">
            <label for="cfg-empresa">Empresa receptora</label>
            <input
              id="cfg-empresa"
              type="text"
              [(ngModel)]="draftEmpresa"
              name="empresaNombre"
              required
            />
          </div>
          <div class="form-field">
            <label for="cfg-tutor">Tutor empresarial</label>
            <input
              id="cfg-tutor"
              type="text"
              [(ngModel)]="draftTutorEmp"
              name="tutorEmpresarial"
              required
            />
          </div>
          <div class="config-actions">
            <button type="submit" class="btn btn-primary">Guardar cambios</button>
            @if (configSaved()) {
              <span class="saved-hint">✓ Configuración guardada</span>
            }
          </div>
        </form>
      </section>
    }

    <!-- Tarjetas KPI -->
    <section class="kpi-grid">
      <article class="card kpi-card">
        <span class="kpi-label">Horas validadas</span>
        <div class="kpi-value-row">
          <strong class="kpi-value">{{ store.summary().horasValidadas }}h</strong>
          <span class="kpi-pill kpi-pill--accent">
            {{ store.summary().porcentajeValidadas }}%
          </span>
        </div>
        <small class="kpi-sub">
          De {{ store.summary().horasRequeridas }}h requeridas por la institución
        </small>
      </article>

      <article class="card kpi-card">
        <span class="kpi-label">Total registradas</span>
        <div class="kpi-value-row">
          <strong class="kpi-value">{{ store.summary().horasTotalesRegistradas }}h</strong>
          <span class="kpi-pill">{{ store.summary().porcentajeRegistradas }}%</span>
        </div>
        <small class="kpi-sub">
          Incluye {{ store.summary().horasPendientes }}h pendientes y
          {{ store.summary().horasObservadas }}h observadas
        </small>
      </article>

      <article class="card kpi-card">
        <span class="kpi-label">Horas restantes</span>
        <div class="kpi-value-row">
          <strong class="kpi-value">{{ store.summary().horasRestantes }}h</strong>
        </div>
        <small class="kpi-sub">
          @if (store.summary().horasRestantes === 0) {
            ¡Meta de horas validadas completada!
          } @else {
            Faltan por validar para completar la FCT
          }
        </small>
      </article>

      <article class="card kpi-card">
        <span class="kpi-label">Registros en bitácora</span>
        <div class="kpi-value-row">
          <strong class="kpi-value">{{ store.summary().totalRegistros }}</strong>
        </div>
        <small class="kpi-sub">
          {{ store.summary().conteoPorEstado.validado }} validados ·
          {{ store.summary().conteoPorEstado.pendiente }} pendientes ·
          {{ store.summary().conteoPorEstado.observado }} observados
        </small>
      </article>
    </section>

    <!-- Barra de progreso principal -->
    <section class="card progress-card">
      <div class="progress-card__top">
        <div>
          <h2>Avance General de Pasantías</h2>
          <p>
            La barra sólida refleja las horas <strong>validadas por el tutor</strong>; la sombra
            suave muestra el total de horas registradas.
          </p>
        </div>
        <span class="progress-ratio">
          {{ store.summary().horasValidadas }} / {{ store.summary().horasRequeridas }} h
        </span>
      </div>
      <app-progress-bar
        [value]="store.summary().porcentajeValidadas"
        [secondaryValue]="store.summary().porcentajeRegistradas"
        label="Progreso hacia la meta FCT"
      />
    </section>

    <!-- Estado de registros y actividad reciente -->
    <section class="dashboard-split">
      <div class="left-col">
        <article class="card">
          <div class="section-head">
            <h2>Resumen por Estado</h2>
            <a routerLink="/validacion" class="link-inline">Ir a validación →</a>
          </div>
          <div class="status-grid">
            <a
              class="status-tile status-tile--validado"
              routerLink="/bitacora"
              [queryParams]="{ estado: 'validado' }"
            >
              <span class="status-tile__title">Validado por tutor</span>
              <strong class="status-tile__count">
                {{ store.summary().conteoPorEstado.validado }} registros
              </strong>
              <span class="status-tile__hours">{{ store.summary().horasValidadas }} horas</span>
            </a>

            <a
              class="status-tile status-tile--pendiente"
              routerLink="/bitacora"
              [queryParams]="{ estado: 'pendiente' }"
            >
              <span class="status-tile__title">Pendiente de validación</span>
              <strong class="status-tile__count">
                {{ store.summary().conteoPorEstado.pendiente }} registros
              </strong>
              <span class="status-tile__hours">{{ store.summary().horasPendientes }} horas</span>
            </a>

            <a
              class="status-tile status-tile--observado"
              routerLink="/bitacora"
              [queryParams]="{ estado: 'observado' }"
            >
              <span class="status-tile__title">Observado / Rechazado</span>
              <strong class="status-tile__count">
                {{ store.summary().conteoPorEstado.observado }} registros
              </strong>
              <span class="status-tile__hours">{{ store.summary().horasObservadas }} horas</span>
            </a>
          </div>
        </article>

        <article class="card">
          <div class="section-head">
            <h2>Horas por Área / Departamento</h2>
          </div>
          <div class="area-list">
            @for (item of store.areaBreakdown(); track item.area) {
              <div class="area-row">
                <div class="area-row__info">
                  <span>{{ item.area }}</span>
                  <strong>{{ item.horasTotales }}h ({{ item.registros }})</strong>
                </div>
                <app-progress-bar
                  [value]="areaPercent(item.horasTotales)"
                />
              </div>
            }
          </div>
        </article>
      </div>

      <article class="card recent-card">
        <div class="section-head">
          <h2>Registros Recientes</h2>
          <a routerLink="/bitacora" class="link-inline">Ver todos →</a>
        </div>
        <div class="recent-list">
          @for (entry of recentEntries(); track entry.id) {
            <div class="recent-item">
              <div class="recent-item__top">
                <span class="recent-date">{{ entry.fecha }} · {{ entry.horas }}h</span>
                <app-status-badge [status]="entry.estado" />
              </div>
              <h3>{{ entry.titulo }}</h3>
              <p class="recent-area">{{ entry.area }}</p>
            </div>
          }
        </div>
      </article>
    </section>
  `,
  styles: `
    .header-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.65rem;
    }

    .config-panel {
      margin-bottom: 1.25rem;

      &__header {
        margin-bottom: 1rem;

        h2 {
          font-size: 1.05rem;
        }
        p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-top: 0.2rem;
        }
      }
    }

    .config-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 0.9rem;
      align-items: end;
    }

    .config-actions {
      grid-column: 1 / -1;
      display: flex;
      align-items: center;
      gap: 0.9rem;
    }

    .saved-hint {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--status-validado-text);
    }

    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 1rem;
      margin-bottom: 1rem;
    }

    .kpi-card {
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
    }

    .kpi-label {
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--text-secondary);
    }

    .kpi-value-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
    }

    .kpi-value {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 1.65rem;
      font-weight: 800;
    }

    .kpi-pill {
      padding: 0.2rem 0.55rem;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 700;
      background-color: var(--bg-surface-alt);
      border: 1px solid var(--border-color);

      &--accent {
        background-color: var(--accent-primary-soft);
        color: var(--accent-primary);
        border-color: transparent;
      }
    }

    .kpi-sub {
      font-size: 0.78rem;
      color: var(--text-muted);
      line-height: 1.35;
    }

    .progress-card {
      margin-bottom: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.9rem;

      &__top {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: flex-start;
        gap: 0.75rem;

        h2 {
          font-size: 1.05rem;
        }

        p {
          margin-top: 0.2rem;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }
      }
    }

    .progress-ratio {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-weight: 700;
      font-size: 1rem;
      color: var(--accent-primary);
    }

    .dashboard-split {
      display: grid;
      grid-template-columns: 1.15fr 1fr;
      gap: 1rem;
      align-items: start;
    }

    .left-col {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .section-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.9rem;

      h2 {
        font-size: 1.05rem;
      }
    }

    .link-inline {
      font-size: 0.82rem;
      font-weight: 600;
    }

    .status-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 0.75rem;
    }

    .status-tile {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      padding: 0.85rem;
      border-radius: 10px;
      border: 1px solid var(--border-color);
      text-decoration: none;
      transition: transform 0.14s ease;

      &:hover {
        transform: translateY(-2px);
        text-decoration: none;
      }

      &--validado {
        background-color: var(--status-validado-bg);
        border-color: var(--status-validado-border);
        color: var(--status-validado-text);
      }

      &--pendiente {
        background-color: var(--status-pendiente-bg);
        border-color: var(--status-pendiente-border);
        color: var(--status-pendiente-text);
      }

      &--observado {
        background-color: var(--status-observado-bg);
        border-color: var(--status-observado-border);
        color: var(--status-observado-text);
      }

      &__title {
        font-size: 0.75rem;
        font-weight: 600;
      }

      &__count {
        font-size: 1.05rem;
      }

      &__hours {
        font-size: 0.78rem;
        opacity: 0.9;
      }
    }

    .area-list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .area-row {
      display: flex;
      flex-direction: column;
      gap: 0.3rem;

      &__info {
        display: flex;
        justify-content: space-between;
        font-size: 0.82rem;
        color: var(--text-secondary);

        strong {
          color: var(--text-primary);
        }
      }
    }

    .recent-list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .recent-item {
      padding: 0.85rem;
      border-radius: 10px;
      background-color: var(--bg-surface-alt);
      border: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
      gap: 0.35rem;

      &__top {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 0.4rem;
      }

      h3 {
        font-size: 0.92rem;
        line-height: 1.35;
      }
    }

    .recent-date {
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--text-muted);
    }

    .recent-area {
      font-size: 0.78rem;
      color: var(--text-secondary);
    }

    @media (max-width: 1100px) {
      .kpi-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .dashboard-split {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 640px) {
      .kpi-grid,
      .status-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class DashboardComponent {
  protected readonly store = inject(BitacoraService);

  protected readonly showConfig = signal(false);
  protected readonly configSaved = signal(false);

  protected draftHorasRequeridas = this.store.config().horasRequeridas;
  protected draftEstudiante = this.store.config().estudianteNombre;
  protected draftEmpresa = this.store.config().empresaNombre;
  protected draftTutorEmp = this.store.config().tutorEmpresarial;

  protected readonly recentEntries = computed(() =>
    this.store.sortedEntries().slice(0, 4)
  );

  protected areaPercent(horas: number): number {
    const total = Math.max(1, this.store.summary().horasTotalesRegistradas);
    return Math.round((horas / total) * 100);
  }

  protected saveConfig(): void {
    this.store.updateConfig({
      horasRequeridas: this.draftHorasRequeridas,
      estudianteNombre: this.draftEstudiante.trim() || this.store.config().estudianteNombre,
      empresaNombre: this.draftEmpresa.trim() || this.store.config().empresaNombre,
      tutorEmpresarial: this.draftTutorEmp.trim() || this.store.config().tutorEmpresarial,
    });
    this.configSaved.set(true);
    setTimeout(() => this.configSaved.set(false), 2500);
  }
}
