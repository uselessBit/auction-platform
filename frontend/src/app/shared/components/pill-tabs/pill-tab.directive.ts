import { Directive, ElementRef, inject, input } from '@angular/core';

@Directive({
  selector: '[appPillTab]',
  standalone: true,
  host: {
    class:
      'z-10 flex flex-col items-center justify-center rounded-lg px-4 py-2 text-xs text-text/70 transition-colors duration-300 ease-out after:invisible after:block after:h-0 after:overflow-hidden after:font-semibold after:content-[attr(data-text)] hover:bg-stroke/30 hover:text-text active:bg-stroke/50',
    '[class.!text-accent]': 'pillActive()',
    '[class.font-semibold]': 'pillActive()',
    '[attr.data-text]': 'pillText()',
  },
})
export class PillTabDirective {
  readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly pillActive = input<boolean>(false);
  readonly pillText = input<string>('');
}
