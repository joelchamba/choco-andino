import { Component, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  template: `
    <div class="empty-state card">
      <div class="empty-state__icon" aria-hidden="true">{{ icon() }}</div>
      <h3>{{ title() }}</h3>
      <p>{{ description() }}</p>
      <ng-content />
    </div>
  `,
  styles: `
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding: 2.5rem 1.25rem;
      gap: 0.6rem;
    }

    .empty-state__icon {
      font-size: 2rem;
      margin-bottom: 0.25rem;
    }

    h3 {
      font-size: 1.05rem;
    }

    p {
      max-width: 420px;
      font-size: 0.875rem;
      color: var(--text-secondary);
      margin-bottom: 0.5rem;
    }
  `,
})
export class EmptyStateComponent {
  readonly icon = input('📋');
  readonly title = input.required<string>();
  readonly description = input.required<string>();
}
