import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TuiIcon } from '@taiga-ui/core';

interface SupplierItem {
  readonly badgeLabel: string;
  readonly badgeIcon: string;
  readonly sharePercent: number;
  readonly title: string;
  readonly description: string;
  readonly tags: readonly string[];
}

const SUPPLIERS_CONFIG: readonly SupplierItem[] = [
  {
    badgeLabel: 'Страховые случаи (КАСКО)',
    badgeIcon: '/assets/icons/shield-check.svg',
    sharePercent: 55,
    title: 'Страховые компании РБ',
    description:
      'Дилерские автомобили после урегулирования убытков по КАСКО. Эвакуируются напрямую с места ДТП на наш охраняемый терминал без заезда в сторонние кузовные мастерские.',
    tags: ['Прямая эвакуация', 'Без скрытого ремонта'],
  },
  {
    badgeLabel: 'Лизинг и банки',
    badgeIcon: '/assets/icons/building.svg',
    sharePercent: 30,
    title: 'Лизинговые операторы',
    description:
      'Изъятый или возвращенный лизинговый транспорт, требующий кузовного или слесарного восстановления. Полный комплект оригинальных документов и прозрачная сервисная история.',
    tags: ['Оригиналы документов', 'Чистый VIN'],
  },
  {
    badgeLabel: 'Дилеры и автопарки',
    badgeIcon: '/assets/icons/shop.svg',
    sharePercent: 15,
    title: 'Корпоративные парки РБ',
    description:
      'Свежие автомобили (2020 - 2026 г.в.) с небольшими пробегами из корпоративных парков и служб Trade-In официальных дилеров, реализуемые через открытый тендер.',
    tags: ['Работа с НДС 20%', '2020 - 2026 г.в.'],
  },
];

@Component({
  selector: 'app-about-suppliers',
  imports: [TuiIcon],
  standalone: true,
  templateUrl: './about-suppliers.component.html',
  styleUrl: './about-suppliers.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutSuppliersComponent {
  protected readonly suppliers: readonly SupplierItem[] = SUPPLIERS_CONFIG;
}
