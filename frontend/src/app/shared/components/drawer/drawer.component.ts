import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { TuiButton, TuiIcon } from '@taiga-ui/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NavItem } from '../../config/navigation.config';
import { PILL_TABS } from '../pill-tabs/pill-tabs.component';

@Component({
  selector: 'app-drawer',
  imports: [TuiButton, RouterLinkActive, RouterLink, TuiIcon, PILL_TABS],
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
    if (this.isClosing() && event.target === this.dialog().nativeElement) {
      this.dialog().nativeElement.close();
      this.isClosing.set(false);
    }
  }
}
