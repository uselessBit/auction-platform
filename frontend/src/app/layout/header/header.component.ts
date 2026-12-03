import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TuiButton } from '@taiga-ui/core';
import { AuthModalService } from '../../core/services/auth-modal.service';
import { AuthService } from '../../core/services/auth.service';
import { PILL_TABS } from '../../shared/components/pill-tabs/pill-tabs.component';

interface NavItem {
  readonly label: string;
  readonly route: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Активные лоты', route: '/catalog' },
  { label: 'Завершённые лоты', route: '/catalog/ended' },
  { label: 'О компании', route: '/about' },
  { label: 'Правила', route: '/rules' },
];

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, TuiButton, PILL_TABS],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  private readonly authModal = inject(AuthModalService);
  private readonly authService = inject(AuthService);

  protected readonly isAuthenticated = this.authService.isAuthenticated;

  protected readonly navItems: readonly NavItem[] = NAV_ITEMS;

  protected openDialog(): void {
    this.authModal.open();
  }
}
