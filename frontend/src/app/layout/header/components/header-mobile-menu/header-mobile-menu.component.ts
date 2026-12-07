import { ChangeDetectionStrategy, Component, inject, input, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TuiButton, TuiIcon } from '@taiga-ui/core';
import { DrawerComponent } from '../../../../shared/components/drawer/drawer.component';
import { NavItem } from '../../../../shared/config/navigation.config';
import { PILL_TABS } from '../../../../shared/components/pill-tabs/pill-tabs.component';
import { AuthService } from '../../../../core/services/auth.service';
import { UserCardComponent } from '../../../../shared/components/user-card/user-card.component';
import { AuthModalService } from '../../../../core/services/auth-modal.service';

@Component({
  selector: 'app-header-mobile-menu',
  imports: [
    RouterLink,
    RouterLinkActive,
    TuiButton,
    TuiIcon,
    DrawerComponent,
    PILL_TABS,
    UserCardComponent,
  ],
  standalone: true,
  templateUrl: './header-mobile-menu.component.html',
  styleUrl: './header-mobile-menu.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderMobileMenuComponent {
  private readonly authService = inject(AuthService);
  private readonly authModal = inject(AuthModalService);

  private readonly drawer = viewChild.required(DrawerComponent);

  readonly navItems = input.required<readonly NavItem[]>();

  protected readonly currentUser = this.authService.currentUser;
  protected readonly verificationStatus = this.authService.verificationStatus;

  open(): void {
    this.drawer().open();
  }

  close(): void {
    this.drawer().close();
  }

  protected openDialog(): void {
    this.close();
    this.authModal.open();
  }
}
