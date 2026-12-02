import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import { DecimalPipe, DOCUMENT } from '@angular/common';
import { TuiIcon } from '@taiga-ui/core';
import { PILL_TABS } from '../../../../shared/components/pill-tabs/pill-tabs.component';
import { RouterLink } from '@angular/router';

type NavItemKey = 'access' | 'lifecycle' | 'finance' | 'bidding' | 'restrictions' | 'faq';

interface NavItem {
  readonly key: NavItemKey;
  readonly label: string;
  readonly sectionId: string;
}

interface LegalDocument {
  readonly title: string;
  readonly subtitle: string;
  readonly icon: string;
  readonly url: string;
  readonly sizeLabel: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { key: 'access', label: 'Доступ и KYC', sectionId: 'sec-access' },
  { key: 'lifecycle', label: 'Статусы лотов', sectionId: 'sec-lifecycle' },
  { key: 'finance', label: 'Депозит 10%', sectionId: 'sec-finance' },
  { key: 'bidding', label: 'Анти-снайпер', sectionId: 'sec-bidding' },
  { key: 'restrictions', label: 'Права и запреты', sectionId: 'sec-restrictions' },
  { key: 'faq', label: 'Частые вопросы', sectionId: 'sec-faq' },
];

const LEGAL_DOCUMENTS: readonly LegalDocument[] = [
  {
    title: 'Публичная оферта',
    subtitle: 'Договор присоединения',
    icon: '/assets/icons/document.svg',
    url: '/assets/docs/public-offer.pdf',
    sizeLabel: '38 КБ',
  },
  {
    title: 'Политика KYC (№ 99-З)',
    subtitle: 'Защита перс. данных РБ',
    icon: '/assets/icons/shield-check.svg',
    url: '/assets/docs/kyc-privacy-policy.pdf',
    sizeLabel: '38 КБ',
  },
  {
    title: 'Оплата через ЕРИП',
    subtitle: 'Расчеты B2C и безнал B2B',
    icon: '/assets/icons/credit-card.svg',
    url: '/assets/docs/erip-payment-guide.pdf',
    sizeLabel: '39 КБ',
  },
];

@Component({
  selector: 'app-rules-sidebar',
  imports: [DecimalPipe, TuiIcon, PILL_TABS, RouterLink],
  standalone: true,
  templateUrl: './rules-sidebar.component.html',
  styleUrl: './rules-sidebar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RulesSidebarComponent {
  private readonly doc = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  private isClickScrolling = false;
  private scrollUnlockTimer: ReturnType<typeof setTimeout> | null = null;

  protected readonly navItems: readonly NavItem[] = NAV_ITEMS;
  protected readonly legalDocuments: readonly LegalDocument[] = LEGAL_DOCUMENTS;

  protected readonly selectedItem = signal<NavItemKey>('access');

  constructor() {
    afterNextRender(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          if (this.isClickScrolling) {
            return;
          }

          const activeEntry = entries.find((entry) => entry.isIntersecting);
          if (!activeEntry) {
            return;
          }

          const matchedItem = NAV_ITEMS.find((item) => item.sectionId === activeEntry.target.id);
          if (matchedItem) {
            this.selectedItem.set(matchedItem.key);
          }
        },
        { rootMargin: '-20% 0px -65% 0px' },
      );

      for (const item of NAV_ITEMS) {
        const selectionEl = this.doc.getElementById(item.sectionId);
        if (selectionEl) {
          observer.observe(selectionEl);
        }
      }

      this.destroyRef.onDestroy(() => {
        observer.disconnect();
        if (this.scrollUnlockTimer) {
          clearTimeout(this.scrollUnlockTimer);
        }
      });
    });
  }

  protected selectItem(item: NavItemKey): void {
    this.selectedItem.set(item);

    this.isClickScrolling = true;
    if (this.scrollUnlockTimer) {
      clearTimeout(this.scrollUnlockTimer);
    }
    this.scrollUnlockTimer = setTimeout(() => {
      this.isClickScrolling = false;
    }, 700);
  }
}
