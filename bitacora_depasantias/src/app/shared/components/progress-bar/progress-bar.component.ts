import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-progress-bar',
  standalone: true,
  template: `
    <div class="progress-wrapper">
      @if (label()) {
        <div class="progress-header">
          <span class="progress-label">{{ label() }}</span>
          <span class="progress-value">{{ clampedPrimary() }}%</span>
        </div>
      }
      <div
        class="progress-track"
        role="progressbar"
        [attr.aria-valuenow]="clampedPrimary()"
        aria-valuemin="0"
        aria-valuemax="100"
      >
        @if (clampedSecondary() > clampedPrimary()) {
          <div
            class="progress-fill progress-fill--secondary"
            [style.width.%]="clampedSecondary()"
          ></div>
        }
        <div
          class="progress-fill progress-fill--primary"
          [style.width.%]="clampedPrimary()"
        ></div>
      </div>
    </div>
  `,
  styles: `
    .progress-wrapper {
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
      width: 100%;
    }

    .progress-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.8125rem;
    }

    .progress-label {
      color: var(--text-secondary);
      font-weight: 500;
    }

    .progress-value {
      color: var(--text-primary);
      font-weight: 700;
    }

    .progress-track {
      position: relative;
      height: 10px;
      width: 100%;
      background-color: var(--bg-surface-alt);
      border: 1px solid var(--border-color);
      border-radius: 999px;
      overflow: hidden;
    }

    .progress-fill {
      position: absolute;
      inset: 0 auto 0 0;
      border-radius: 999px;
      transition: width 0.35s ease;
    }

    .progress-fill--primary {
      background: linear-gradient(90deg, var(--accent-primary), #10b981);
    }

    .progress-fill--secondary {
      background-color: var(--accent-primary-soft);
    }
  `,
})
export class ProgressBarComponent {
  readonly value = input.required<number>();
  readonly secondaryValue = input<number>(0);
  readonly label = input<string>('');

  protected readonly clampedPrimary = computed(() =>
    Math.max(0, Math.min(100, this.value()))
  );
  protected readonly clampedSecondary = computed(() =>
    Math.max(0, Math.min(100, this.secondaryValue()))
  );
}
