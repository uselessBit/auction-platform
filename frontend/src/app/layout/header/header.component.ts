import { ChangeDetectionStrategy, Component, inject, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TuiButton } from '@taiga-ui/core';
import { AuthModalService } from '../../core/services/auth-modal.service';
import { AuthService } from '../../core/services/auth.service';
import { PILL_TABS } from '../../shared/components/pill-tabs/pill-tabs.component';
import { NAV_ITEMS, NavItem } from '../../shared/config/navigation.config';
import { HeaderMobileMenuComponent } from './components/header-mobile-menu/header-mobile-menu.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, TuiButton, PILL_TABS, HeaderMobileMenuComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  private readonly authModal = inject(AuthModalService);
  private readonly authService = inject(AuthService);

  private readonly mobileMenu = viewChild.required(HeaderMobileMenuComponent);

  protected readonly isAuthenticated = this.authService.isAuthenticated;

  protected readonly navItems: readonly NavItem[] = NAV_ITEMS;

  protected openDialog(): void {
    this.authModal.open();
  }

  protected openMobileMenu(): void {
    this.mobileMenu().open();
  }
}
