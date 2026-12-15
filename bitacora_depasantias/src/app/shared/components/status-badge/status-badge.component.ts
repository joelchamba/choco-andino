import { Component, input } from '@angular/core';
import { EntryStatus } from '../../../core/models/bitacora.model';

const STATUS_LABELS: Record<EntryStatus, string> = {
  pendiente: 'Pendiente de validación',
  validado: 'Validado por tutor',
  observado: 'Observado / Corrección',
};

@Component({
  selector: 'app-status-badge',
  standalone: true,
  template: `
    <span class="badge" [class]="'badge badge--' + status()">
      <span class="badge__dot" aria-hidden="true"></span>
      {{ label() }}
    </span>
  `,
  styles: `
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.25rem 0.65rem;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 600;
      border: 1px solid transparent;
      white-space: nowrap;
    }

    .badge__dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background-color: currentColor;
    }

    .badge--validado {
      background-color: var(--status-validado-bg);
      color: var(--status-validado-text);
      border-color: var(--status-validado-border);
    }

    .badge--pendiente {
      background-color: var(--status-pendiente-bg);
      color: var(--status-pendiente-text);
      border-color: var(--status-pendiente-border);
    }

    .badge--observado {
      background-color: var(--status-observado-bg);
      color: var(--status-observado-text);
      border-color: var(--status-observado-border);
    }
  `,
})
export class StatusBadgeComponent {
  readonly status = input.required<EntryStatus>();

  protected label(): string {
    return STATUS_LABELS[this.status()];
  }
}
