import { ChangeDetectionStrategy, Component, inject, signal, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TuiButton } from '@taiga-ui/core';
import { AuthModalService } from '../../core/services/auth-modal.service';
import { AuthService } from '../../core/services/auth.service';
import { PILL_TABS } from '../../shared/components/pill-tabs/pill-tabs.component';
import { DrawerComponent } from '../../shared/components/drawer/drawer.component';
import { NAV_ITEMS, NavItem } from '../../shared/config/navigation.config';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, TuiButton, PILL_TABS, DrawerComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  private readonly authModal = inject(AuthModalService);
  private readonly authService = inject(AuthService);

  private readonly drawer = viewChild.required(DrawerComponent);

  protected readonly isAuthenticated = this.authService.isAuthenticated;

  protected readonly navItems: readonly NavItem[] = NAV_ITEMS;

  protected openDialog(): void {
    this.authModal.open();
  }

  protected openDrawer(): void {
    this.drawer().open();
  }
}
