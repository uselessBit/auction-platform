import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { LotStatus } from '../../../core/models/lot.model';
import { LOT_STATUS_CONFIG } from '../../config/lot-status.config';

@Component({
  selector: 'app-currency',
  imports: [DecimalPipe],
  standalone: true,
  templateUrl: './currency.component.html',
  styleUrl: './currency.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CurrencyComponent {
  readonly value = input.required<number>();
  readonly color = input<LotStatus | 'accent'>('accent');
  readonly lineThrough = input<boolean>(false);

  protected readonly colorClass = computed(() => {
    const currentColor = this.color();
    return currentColor === 'accent' ? 'text-accent' : LOT_STATUS_CONFIG[currentColor].textClass;
  });
}
