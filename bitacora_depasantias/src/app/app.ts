import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { BitacoraService } from './core/services/bitacora.service';
import { UserRole } from './core/models/bitacora.model';

interface NavItem {
  path: string;
  label: string;
  shortLabel: string;
  icon: string;
  badgeCount?: () => number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly store = inject(BitacoraService);

  protected readonly sidebarCollapsed = signal(false);
  protected readonly mobileDrawerOpen = signal(false);

  protected readonly pendingCount = computed(
    () => this.store.summary().conteoPorEstado.pendiente
  );

  protected readonly navItems: NavItem[] = [
    { path: '/dashboard', label: 'Panel Principal', shortLabel: 'Inicio', icon: '📊' },
    { path: '/bitacora', label: 'Bitácora Diaria', shortLabel: 'Bitácora', icon: '📝' },
    {
      path: '/validacion',
      label: 'Validación Tutor',
      shortLabel: 'Validar',
      icon: '✅',
      badgeCount: () => this.pendingCount(),
    },
    { path: '/informe', label: 'Informe Final', shortLabel: 'Informe', icon: '📄' },
  ];

  protected toggleSidebar(): void {
    this.sidebarCollapsed.update((v) => !v);
  }

  protected toggleMobileDrawer(): void {
    this.mobileDrawerOpen.update((v) => !v);
  }

  protected closeMobileDrawer(): void {
    this.mobileDrawerOpen.set(false);
  }

  protected setRole(role: UserRole): void {
    this.store.setRole(role);
  }

  protected resetDemo(): void {
    this.store.resetDemoData();
    this.closeMobileDrawer();
  }
}
