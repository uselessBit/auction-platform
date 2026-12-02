import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { TuiIcon, TuiKeySteps, TuiSlider } from '@taiga-ui/core';
import { CurrencyComponent } from '../../../../shared/components/currency/currency.component';
import { LotStatus } from '../../../../core/models/lot.model';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';

interface BidFinanceStatus {
  readonly icon: string;
  readonly title: string;
  readonly statusTitle: string;
  readonly status: LotStatus | 'accent';
  readonly textClass: string;
}

const BID_FINANCE_STATUSES: readonly BidFinanceStatus[] = [
  {
    icon: '/assets/icons/check.svg',
    title: '1. Вы не выиграли торги',
    statusTitle: 'Разморожен',
    status: 'accent',
    textClass: 'text-accent',
  },
  {
    icon: '/assets/icons/finished.svg',
    title: '2. Вы победили в торгах',
    statusTitle: 'В счет оплаты',
    status: 'finished',
    textClass: 'text-finished',
  },
  {
    icon: '/assets/icons/cancelled.svg',
    title: '3. Отказ победителя от выкупа',
    statusTitle: 'Штраф и отмена',
    status: 'cancelled',
    textClass: 'text-cancelled',
  },
];

const SCALE_PRICES_BYN: readonly number[] = [2_000, 15_000, 50_000, 150_000];

const PRICE_KEY_STEPS: TuiKeySteps = [
  [0, 2_000],
  [100 / 3, 15_000],
  [(100 / 3) * 2, 50_000],
  [100, 150_000],
];

@Component({
  selector: 'app-rules-finance',
  imports: [TuiIcon, CurrencyComponent, TuiSlider, ReactiveFormsModule, DecimalPipe],
  standalone: true,
  templateUrl: './rules-finance.component.html',
  styleUrl: './rules-finance.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RulesFinanceComponent {
  protected readonly bidFinanceStatuses: readonly BidFinanceStatus[] = BID_FINANCE_STATUSES;

  protected readonly scalePricesByn: readonly number[] = SCALE_PRICES_BYN;
  protected readonly keySteps: TuiKeySteps = PRICE_KEY_STEPS;
  protected readonly segments: number = SCALE_PRICES_BYN.length - 1;

  private readonly totalSteps: number = this.segments * 20;
  protected readonly sliderStep: number = 100 / this.totalSteps;

  protected readonly priceControl = new FormControl<number>(15_000, { nonNullable: true });

  protected readonly startPriceByn = toSignal(this.priceControl.valueChanges, {
    initialValue: this.priceControl.getRawValue(),
  });

  protected readonly roundedStartPriceByn = computed<number>(
    () => Math.round(this.startPriceByn() / 100) * 100,
  );
  protected readonly holdAmountByn = computed<number>(() =>
    Math.round(this.roundedStartPriceByn() * 0.1),
  );
}
