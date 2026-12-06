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
  host: { class: 'block', '[style.--pill-radius]': "isFlat() ? '0px' : '0.5rem'" },
})
export class PillTabsComponent {
  private readonly hostEl = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  private readonly tabs = contentChildren(PillTabDirective);
  private readonly slider = viewChild.required<ElementRef<HTMLElement>>('slider');

  readonly isVertical = input<boolean>(false);
  readonly isFlat = input<boolean>(false);

  private readonly resizeTick = signal(0);

  private isVisible = false;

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
          return null;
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

        if (!rect) {
          sliderEl.style.opacity = '0';
          this.isVisible = false;
          return;
        }

        if (!this.isVisible) {
          sliderEl.style.transition = 'none';
          this.isVisible = true;
        }

        sliderEl.style.transform = `translate3d(${rect.left}px, ${rect.top}px, 0)`;
        sliderEl.style.width = `${rect.width}px`;
        sliderEl.style.height = `${rect.height}px`;
        sliderEl.style.opacity = '1';

        requestAnimationFrame(() => {
          sliderEl.style.transition = '';
        });
      },
    });
  }
}

export const PILL_TABS = [PillTabsComponent, PillTabDirective] as const;
