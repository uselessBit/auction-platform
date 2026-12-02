import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TuiIcon } from '@taiga-ui/core';

type BidRuleKey = 'step' | 'sniper' | 'security';

interface BidRule {
  readonly key: BidRuleKey;
  readonly title: string;
  readonly badgeTitle: string;
  readonly badgeIcon?: string;
  readonly description: string;
}

const BID_RULES: Readonly<Record<BidRuleKey, BidRule>> = {
  step: {
    key: 'step',
    title: 'Шаг повышения',
    badgeTitle: '+1...+10',
    description:
      'Ставку можно поднять в один клик быстрыми кнопками (+1, +2, +5, +10 шагов) либо ввести произвольную сумму не ниже текущей цены плюс один шаг лота.',
  },
  sniper: {
    key: 'sniper',
    title: 'Анти-снайпер',
    badgeTitle: '+5 мин',
    badgeIcon: '/assets/icons/time-forward.svg',
    description:
      'Любая ставка на последних минутах автоматически сдвигает время окончания торгов вперед, чтобы другие участники успели принять решение без ботов.',
  },
  security: {
    key: 'security',
    title: 'Безотзывность',
    badgeTitle: 'Фиксация',
    badgeIcon: '/assets/icons/lock.svg',
    description:
      'Перед отправкой сумма проверяется в окне подтверждения от случайных опечаток. Принятая ставка юридически обязывает к выкупу и не отменяется участником.',
  },
};

@Component({
  selector: 'app-rules-bidding',
  imports: [TuiIcon],
  standalone: true,
  templateUrl: './rules-bidding.component.html',
  styleUrl: './rules-bidding.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RulesBiddingComponent {
  protected readonly bidRules: readonly BidRule[] = Object.values(BID_RULES);
}
