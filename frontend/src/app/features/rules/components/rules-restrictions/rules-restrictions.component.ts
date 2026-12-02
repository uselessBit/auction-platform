import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TuiIcon } from '@taiga-ui/core';

type RightKey = 'positive' | 'negative';

interface RightRow {
  readonly key: number;
  readonly title: string;
  readonly badge: string;
  readonly description: string;
}

interface RightTable {
  readonly key: RightKey;
  readonly textClass: string;
  readonly chipClass: string;
  readonly badgeTitle: string;
  readonly badgeIcon: string;
  readonly title: string;
  readonly rows: readonly RightRow[];
}

const RIGHTS_TABLE: Readonly<Record<RightKey, RightTable>> = {
  positive: {
    key: 'positive',
    textClass: 'text-accent',
    chipClass: 'chip--accent',
    badgeTitle: 'Разрешено участникам',
    badgeIcon: '/assets/icons/check.svg',
    title: 'Права покупателя',
    rows: [
      {
        key: 1,
        title: 'Инструментальная диагностика',
        badge: 'Бесплатно до ставки',
        description:
          'Осмотр авто на терминале в Минске, Гродно или Бресте с толщиномером ЛКП, эндоскопом и подключением OBD-II сканера.',
      },
      {
        key: 2,
        title: 'Контрольный запуск двигателя',
        badge: 'С бустером стоянки',
        description:
          'Для лотов с бейджем «Заводится и едет» разрешен пуск мотора от пускового устройства в присутствии дежурного инженера.',
      },
      {
        key: 3,
        title: 'Параллельные торги и B2B-выкуп',
        badge: 'Физлица и Юрлица',
        description:
          'Участие в нескольких аукционах одновременно (под каждый лот свой возвратный холд 10%) и оформление на физлицо или ИП/ООО.',
      },
    ],
  },
  negative: {
    key: 'negative',
    textClass: 'text-cancelled',
    chipClass: 'chip--cancelled',
    badgeTitle: 'Строго запрещено',
    badgeIcon: '/assets/icons/x.svg',
    title: 'Санкции и блокировка',
    rows: [
      {
        key: 1,
        title: 'Отказ победителя от выкупа авто',
        badge: 'Штраф 10%',
        description:
          'Неоплата выставленного инвойса в течение 3 рабочих дней после победы влечет удержание депозита 10% и блокировку профиля.',
      },
      {
        key: 2,
        title: 'Демонтаж деталей при осмотре',
        badge: 'Удаление с терминала',
        description:
          'Запрещено разбирать узлы авто, снимать бамперы или обшивку салона, а также самостоятельно трогаться с места на стоянке.',
      },
      {
        key: 3,
        title: 'Мультиаккаунты, подлог KYC и боты',
        badge: 'Пожизненный бан',
        description:
          'Загрузка чужих документов при верификации и использование скриптов автоматизации ставок ведут к блокировке по УНП/паспорту.',
      },
    ],
  },
};

@Component({
  selector: 'app-rules-restrictions',
  imports: [TuiIcon],
  standalone: true,
  templateUrl: './rules-restrictions.component.html',
  styleUrl: './rules-restrictions.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RulesRestrictionsComponent {
  protected readonly rightsTable: readonly RightTable[] = Object.values(RIGHTS_TABLE);
}
