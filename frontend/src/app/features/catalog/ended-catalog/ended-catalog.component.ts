import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LotCardComponent } from '../../../shared/components/lot-card/lot-card.component';
import { LotsService } from '../../../core/services/lots.service';
import { ENDED_CATALOG_STATUSES, Lot } from '../../../core/models/lot.model';
import { map, Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { SKELETON_ITEMS } from '../../../shared/config/catalog.config';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-ended-catalog',
  imports: [LotCardComponent, AsyncPipe, EmptyStateComponent],
  standalone: true,
  templateUrl: './ended-catalog.component.html',
  styleUrl: './ended-catalog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EndedCatalogComponent {
  private readonly lotsService = inject(LotsService);
  protected readonly endedLots$: Observable<readonly Lot[]> = this.lotsService
    .getLots()
    .pipe(map((lots) => lots.filter((lot) => ENDED_CATALOG_STATUSES.has(lot.status))));

  protected readonly skeletonItems: readonly number[] = SKELETON_ITEMS;
}
