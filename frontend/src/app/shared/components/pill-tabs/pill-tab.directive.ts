import { computed, Directive, ElementRef, inject, input, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLinkActive } from '@angular/router';

@Directive({
  selector: '[appPillTab]',
  exportAs: 'appPillTab',
  standalone: true,
  host: {
    class:
      'z-10 flex items-center rounded-[var(--pill-radius,0.5rem)] px-4 py-2 text-xs text-text/70 transition-colors duration-300 ease-out hover:bg-stroke/30 hover:text-text active:bg-stroke/50',
    '[class.!text-accent]': 'isActive()',
    '[class.font-semibold]': 'isActive()',
    '[class]':
      "pillText() ? 'flex-col justify-center after:invisible after:block after:h-0 after:overflow-hidden after:font-semibold after:content-[attr(data-text)]' : ''",
    '[attr.data-text]': 'pillText() || null',
  },
})
export class PillTabDirective {
  readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly pillActive = input<boolean>(false);
  readonly pillText = input<string>('');

  private readonly rla = inject(RouterLinkActive, { self: true, optional: true });
  private readonly routerActive = this.rla
    ? toSignal(this.rla.isActiveChange, { initialValue: this.rla.isActive })
    : signal(false);

  readonly isActive = computed(() => this.pillActive() || this.routerActive());
}
