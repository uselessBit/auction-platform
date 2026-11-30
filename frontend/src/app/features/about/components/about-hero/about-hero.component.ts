import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LotStatusBadgeComponent } from '../../../../shared/components/lot-status-badge/lot-status-badge.component';
import { LotsService } from '../../../../core/services/lots.service';
import { AsyncPipe, DecimalPipe } from '@angular/common';
import { CurrencyComponent } from '../../../../shared/components/currency/currency.component';
import { map } from 'rxjs';
import { TuiButton, TuiIcon } from '@taiga-ui/core';
import { RouterLink } from '@angular/router';

const LOT_ID = '19349';
const PDR_COST = 2100;
const RB_MARKET = 21000;

@Component({
  selector: 'app-about-hero',
  imports: [
    LotStatusBadgeComponent,
    AsyncPipe,
    DecimalPipe,
    CurrencyComponent,
    TuiButton,
    RouterLink,
    TuiIcon,
  ],
  standalone: true,
  templateUrl: './about-hero.component.html',
  styleUrl: './about-hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutHeroComponent {
  private readonly lotsService = inject(LotsService);

  protected readonly lot$ = this.lotsService.getLotById(LOT_ID).pipe(
    map((lot) => {
      if (!lot) {
        return null;
      }

      const totalKeyCostByn = lot.currentBidByn + PDR_COST;
      const benefitByn = RB_MARKET - totalKeyCostByn;

      const lotPercent = Math.round((lot.currentBidByn / RB_MARKET) * 100);
      const repairPercent = Math.round((PDR_COST / RB_MARKET) * 100);
      const benefitPercent = 100 - lotPercent - repairPercent;

      return {
        ...lot,
        repairCostByn: PDR_COST,
        marketPriceByn: RB_MARKET,
        totalKeyCostByn,
        benefitByn,
        lotPercent,
        repairPercent,
        benefitPercent,
      };
    }),
  );
}
