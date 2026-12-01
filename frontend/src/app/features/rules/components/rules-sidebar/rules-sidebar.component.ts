import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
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
  protected readonly navItems: readonly NavItem[] = NAV_ITEMS;
  protected readonly legalDocuments: readonly LegalDocument[] = LEGAL_DOCUMENTS;

  protected readonly selectedItem = signal<NavItemKey>('access');

  protected selectItem(item: NavItemKey): void {
    this.selectedItem.set(item);
  }
}
