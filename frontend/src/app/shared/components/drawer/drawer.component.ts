import { ChangeDetectionStrategy, Component, ElementRef, signal, viewChild } from '@angular/core';

@Component({
  selector: 'app-drawer',
  standalone: true,
  templateUrl: './drawer.component.html',
  styleUrl: './drawer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DrawerComponent {
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dlg');

  protected readonly isClosing = signal<boolean>(false);

  open(): void {
    this.dialog().nativeElement.showModal();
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
