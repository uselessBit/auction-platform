import {
  ChangeDetectionStrategy,
  Component,
  contentChildren,
  effect,
  inject,
  input,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { PillTabDirective } from './pill-tab.directive';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-pill-tabs',
  imports: [],
  standalone: true,
  templateUrl: './pill-tabs.component.html',
  styleUrl: './pill-tabs.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class PillTabsComponent {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly isVertical = input<boolean>(false);

  private readonly tabs = contentChildren(PillTabDirective);
  private isInitialized = false;

  protected readonly sliderPosition = signal({ left: 0, top: 0, width: 0, height: 0, opacity: 0 });
  protected readonly isAnimated = signal<boolean>(false);

  constructor() {
    effect(
      () => {
        if (!this.isBrowser) {
          return;
        }

        const activeTab = this.tabs().find((tab) => tab.pillActive());

        if (activeTab) {
          const el = activeTab.elementRef.nativeElement;
          this.sliderPosition.set({
            left: el.offsetLeft,
            top: el.offsetTop,
            width: el.offsetWidth,
            height: el.offsetHeight,
            opacity: 1,
          });

          if (!this.isInitialized) {
            this.isInitialized = true;
            requestAnimationFrame(() => requestAnimationFrame(() => this.isAnimated.set(true)));
          }
        } else {
          this.sliderPosition.update((prev) => ({ ...prev, opacity: 0 }));
        }
      },
      { allowSignalWrites: true },
    );
  }
}

export const PILL_TABS = [PillTabsComponent, PillTabDirective] as const;
