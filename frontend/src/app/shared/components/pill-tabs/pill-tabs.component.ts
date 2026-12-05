import {
  afterNextRender,
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  contentChildren,
  DestroyRef,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { PillTabDirective } from './pill-tab.directive';

@Component({
  selector: 'app-pill-tabs',
  standalone: true,
  templateUrl: './pill-tabs.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class PillTabsComponent {
  private readonly hostEl = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  readonly isVertical = input<boolean>(false);

  private readonly tabs = contentChildren(PillTabDirective);
  private readonly slider = viewChild.required<ElementRef<HTMLElement>>('slider');
  private readonly resizeTick = signal(0);
  private isAnimated = false;

  constructor() {
    afterNextRender(() => {
      const observer = new ResizeObserver(() => this.resizeTick.update((v) => v + 1));
      observer.observe(this.hostEl.nativeElement);
      this.destroyRef.onDestroy(() => observer.disconnect());
    });

    afterRenderEffect({
      earlyRead: () => {
        this.resizeTick();
        const activeTab = this.tabs().find((tab) => tab.isActive());

        if (!activeTab) {
          return null;
        }

        const el = activeTab.elementRef.nativeElement;
        if (el.offsetWidth === 0 || el.offsetHeight === 0) {
        }

        return {
          left: el.offsetLeft,
          top: el.offsetTop,
          width: el.offsetWidth,
          height: el.offsetHeight,
        };
      },
      write: (rectSignal) => {
        const rect = rectSignal();
        const sliderEl = this.slider().nativeElement;

        if (rect === undefined) {
          return;
        }

        if (rect === null) {
          sliderEl.style.opacity = '0';
          return;
        }

        sliderEl.style.transform = `translate3d(${rect.left}px, ${rect.top}px, 0)`;
        sliderEl.style.width = `${rect.width}px`;
        sliderEl.style.height = `${rect.height}px`;
        sliderEl.style.opacity = '1';

        if (!this.isAnimated) {
          this.isAnimated = true;
          requestAnimationFrame(() => {
            sliderEl.classList.add(
              'transition-[transform,width,height,opacity]',
              'duration-300',
              'ease-out',
            );
          });
        }
      },
    });
  }
}

export const PILL_TABS = [PillTabsComponent, PillTabDirective] as const;
