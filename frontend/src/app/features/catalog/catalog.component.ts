import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LotCardComponent } from '../../shared/components/lot-card/lot-card.component';
import { LotsService } from '../../core/services/lots.service';
import { ACTIVE_CATALOG_STATUSES, Lot } from '../../core/models/lot.model';
import { map, Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { SKELETON_ITEMS } from '../../shared/config/catalog.config';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-catalog',
  imports: [LotCardComponent, AsyncPipe, EmptyStateComponent],
  standalone: true,
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogComponent {
  private readonly lotsService = inject(LotsService);
  protected readonly activeLots$: Observable<readonly Lot[]> = this.lotsService
    .getLots()
    .pipe(map((lots) => lots.filter((lot) => ACTIVE_CATALOG_STATUSES.has(lot.status))));

  protected readonly skeletonItems: readonly number[] = SKELETON_ITEMS;
}
