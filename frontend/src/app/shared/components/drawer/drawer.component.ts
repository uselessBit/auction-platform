import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { TuiButton, TuiIcon } from '@taiga-ui/core';
import { PillTabDirective } from '../pill-tabs/pill-tab.directive';
import { PillTabsComponent } from '../pill-tabs/pill-tabs.component';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NavItem } from '../../config/navigation.config';

@Component({
  selector: 'app-drawer',
  imports: [TuiButton, PillTabDirective, PillTabsComponent, RouterLinkActive, RouterLink, TuiIcon],
  standalone: true,
  templateUrl: './drawer.component.html',
  styleUrl: './drawer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DrawerComponent {
  readonly navItems = input.required<readonly NavItem[]>();

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dlg');

  protected readonly isClosing = signal<boolean>(false);

  open(): void {
    this.dialog().nativeElement.showModal();
    this.dialog().nativeElement.focus();
  }

  close(): void {
    if (!this.dialog().nativeElement.open || this.isClosing()) {
      return;
    }
    this.isClosing.set(true);
  }

  protected onAnimationEnd(event: AnimationEvent): void {
    if (this.isClosing()) {
      this.dialog().nativeElement.close();
      this.isClosing.set(false);
    }
  }
}
