import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TuiIcon } from '@taiga-ui/core';

interface HeroCard {
  readonly title: string;
  readonly accentTitle: string;
  readonly description: string;
  readonly footerIcon: string;
  readonly footer: string;
}

const HERO_CARDS: readonly HeroCard[] = [
  {
    title: '10',
    accentTitle: '%',
    description: 'Возвратный холд',
    footerIcon: '/assets/icons/check.svg',
    footer: 'Авто-разморозка',
  },
  {
    title: '+5',
    accentTitle: ' мин',
    description: 'Анти-снайпер',
    footerIcon: '/assets/icons/upcoming.svg',
    footer: 'Защита таймера',
  },
  {
    title: '3',
    accentTitle: ' дня',
    description: 'Срок выкупа',
    footerIcon: '/assets/icons/credit-card.svg',
    footer: 'ЕРИП / Безнал',
  },
];

@Component({
  selector: 'app-rules-hero',
  imports: [TuiIcon],
  standalone: true,
  templateUrl: './rules-hero.component.html',
  styleUrl: './rules-hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RulesHeroComponent {
  protected readonly heroCards: readonly HeroCard[] = HERO_CARDS;
}
