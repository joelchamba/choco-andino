import { Component, input } from '@angular/core';
import { EvidenceFile, EvidenceLink } from '../../../core/models/bitacora.model';

@Component({
  selector: 'app-evidence-list',
  standalone: true,
  template: `
    @if (links().length > 0 || files().length > 0) {
      <div class="evidence-list">
        @for (link of links(); track link.id) {
          <a
            class="evidence-chip evidence-chip--link"
            [href]="link.url"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span class="chip-icon" aria-hidden="true">🔗</span>
            <span class="chip-text">{{ link.label || link.url }}</span>
          </a>
        }
        @for (file of files(); track file.id) {
          <span class="evidence-chip evidence-chip--file" [title]="file.type">
            <span class="chip-icon" aria-hidden="true">📎</span>
            <span class="chip-text">{{ file.name }}</span>
            <span class="chip-size">({{ formatSize(file.sizeBytes) }})</span>
          </span>
        }
      </div>
    } @else {
      <span class="no-evidence">Sin evidencias adjuntas</span>
    }
  `,
  styles: `
    .evidence-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
    }

    .evidence-chip {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.3rem 0.6rem;
      border-radius: 8px;
      font-size: 0.78rem;
      font-weight: 500;
      border: 1px solid var(--border-color);
      background-color: var(--bg-surface-alt);
      color: var(--text-primary);
      max-width: 100%;
    }

    .evidence-chip--link {
      color: var(--accent-primary);
      border-color: var(--accent-primary-soft);

      &:hover {
        background-color: var(--accent-primary-soft);
        text-decoration: none;
      }
    }

    .chip-text {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 240px;
    }

    .chip-size {
      color: var(--text-muted);
      font-size: 0.72rem;
    }

    .no-evidence {
      font-size: 0.8rem;
      color: var(--text-muted);
      font-style: italic;
    }
  `,
})
export class EvidenceListComponent {
  readonly links = input<EvidenceLink[]>([]);
  readonly files = input<EvidenceFile[]>([]);

  protected formatSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    const kb = bytes / 1024;
    if (kb < 1024) return `${kb.toFixed(0)} KB`;
    return `${(kb / 1024).toFixed(1)} MB`;
  }
}
