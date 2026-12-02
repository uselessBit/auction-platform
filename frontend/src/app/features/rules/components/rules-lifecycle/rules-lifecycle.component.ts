import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { LotStatus } from '../../../../core/models/lot.model';
import { LotStatusBadgeComponent } from '../../../../shared/components/lot-status-badge/lot-status-badge.component';
import { TuiIcon } from '@taiga-ui/core';

type LifecycleRowKey = 'lot' | 'deposit' | 'inspection';

interface LifecycleRowTitle {
  readonly key: LifecycleRowKey;
  readonly label: string;
}

interface LifecycleRuleValue {
  readonly hint: string;
  readonly text: string;
}

interface LifecyclePhase {
  readonly status: LotStatus;
  readonly navStepLabel: string;
  readonly stageHeader: string;
  readonly title: string;
  readonly badgeHint: string;
  readonly textClass: string;
  readonly lot: LifecycleRuleValue;
  readonly deposit: LifecycleRuleValue;
  readonly inspection: LifecycleRuleValue;
}

const LIFECYCLE_ROW_TITLES: readonly LifecycleRowTitle[] = [
  { key: 'lot', label: 'Что происходит с лотом' },
  { key: 'deposit', label: 'Гарантийный депозит 10%' },
  { key: 'inspection', label: 'Осмотр на терминале' },
];

const LIFECYCLE_PHASES: Readonly<Record<LotStatus, LifecyclePhase>> = {
  upcoming: {
    status: 'upcoming',
    navStepLabel: '01',
    stageHeader: 'Этап 01 из 04 • Анонс и пре-инспекция',
    title: 'Статус «Ожидает старта» (Подготовка к торгам)',
    badgeHint: 'Прием ставок закрыт до старта',
    textClass: 'text-upcoming',
    lot: {
      hint: 'Анонс анкеты и фото',
      text: 'Лот опубликован в каталоге со стартовой ценой, шагом ставки и полным фотоотчетом дефектовки. Участники добавляют авто в избранное.',
    },
    deposit: {
      hint: 'Предварительный холд 10%',
      text: 'Верифицированные участники уже могут заранее заморозить 10% депозит по лоту, чтобы в секунду старта сразу делать ставки.',
    },
    inspection: {
      hint: 'Свободный доступ Пн-Сб',
      text: 'Автомобиль уже физически стоит на терминале хранения и открыт для личного осмотра с автоподборщиком.',
    },
  },
  active: {
    status: 'active',
    navStepLabel: '02',
    stageHeader: 'Этап 02 из 04 • Основной цикл',
    title: 'Статус «Идут торги» (Активный аукцион)',
    badgeHint: 'Ставки принимаются в реальном времени',
    textClass: 'text-active',
    lot: {
      hint: 'Таймер и Анти-снайпер',
      text: 'Таймер ведет отсчет до закрытия. Участники повышают цену быстрыми кнопками или вручную. Ставка на последних 5 минутах продлевает торги.',
    },
    deposit: {
      hint: 'Активный холд Pre-auth',
      text: 'При перебитии вашей ставки холд 10% не снимается до окончания аукциона - вы можете повышать цену дальше без повторного ввода карты.',
    },
    inspection: {
      hint: 'Свободный доступ Пн-Сб',
      text: 'Автомобиль открыт для бесплатного осмотра с толщиномером и сканером на стоянке (Минск / Гродно / Брест) в рабочие часы.',
    },
  },
  finished: {
    status: 'finished',
    navStepLabel: '03',
    stageHeader: 'Этап 03 из 04 • Оформление итогов',
    title: 'Статус «Завершён» (Определение победителя)',
    badgeHint: 'Прием ставок остановлен',
    textClass: 'text-finished',
    lot: {
      hint: 'Фиксация финальной ставки',
      text: 'Торги закрыты, лидер последней ставки признается Победителем и получает договор-счет на оплату автомобиля в течение 3 рабочих дней.',
    },
    deposit: {
      hint: 'Авто-разморозка (0 BYN)',
      text: 'Всем участникам кроме Победителя отправляется авто-отмена холда (Voided) в полном объеме. Холд Победителя списывается в счет сбора площадки.',
    },
    inspection: {
      hint: 'Доступ закрыт (резерв)',
      text: 'Автомобиль перемещается в сектор выдачи и резервируется исключительно за Победителем торгов до поступления оплаты.',
    },
  },
  sold: {
    status: 'sold',
    navStepLabel: '04',
    stageHeader: 'Этап 04 из 04 • Закрытие сделки',
    title: 'Статус «Продан» (Выдача автомобиля)',
    badgeHint: 'Сделка полностью оплачена',
    textClass: 'text-sold',
    lot: {
      hint: 'Передача в архив каталога',
      text: 'Полная оплата по счету зачислена. Оформляются акт приема-передачи, счет-справка / договор купли-продажи и пакет документов для ГАИ.',
    },
    deposit: {
      hint: 'Обязательства исполнены',
      text: 'Финансовые расчеты завершены, сделка закрыта без задолженностей. Итоговая цена фиксируется в архиве завершенных торгов.',
    },
    inspection: {
      hint: 'Отгрузка по пропуску',
      text: 'Победитель забирает автомобиль с терминала самостоятельно либо на эвакуаторе / лафете при бесплатной помощи вилочного погрузчика.',
    },
  },
  cancelled: {
    status: 'cancelled',
    navStepLabel: '',
    stageHeader: 'Внештатный сценарий • Исключение',
    title: 'Статус «Отменён» (Снятие лота с торгов)',
    badgeHint: 'Торги аннулированы оператором',
    textClass: 'text-cancelled',
    lot: {
      hint: 'Аннулирование всех ставок',
      text: 'Применяется в исключительных случаях: при выявлении вновь открывшихся юридических обременений либо технической ошибке в описании актива.',
    },
    deposit: {
      hint: '100% возврат холдов',
      text: 'Гарантийные холды 10% абсолютно всех участников (включая текущего лидера) автоматически размораживаются (Voided) без каких-либо удержаний.',
    },
    inspection: {
      hint: 'Снят с сектора осмотра',
      text: 'Доступ к лоту прекращается, транспортное средство возвращается корпоративному поставщику по двустороннему акту.',
    },
  },
};

@Component({
  selector: 'app-rules-lifecycle',
  imports: [LotStatusBadgeComponent, TuiIcon],
  standalone: true,
  templateUrl: './rules-lifecycle.component.html',
  styleUrl: './rules-lifecycle.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RulesLifecycleComponent {
  protected readonly lifecycleRowTitles: readonly LifecycleRowTitle[] = LIFECYCLE_ROW_TITLES;
  protected readonly phasesList: readonly LifecyclePhase[] = Object.values(LIFECYCLE_PHASES);

  protected readonly selectedStatus = signal<LotStatus>('active');
  protected readonly selectedLifecycle = computed(() => LIFECYCLE_PHASES[this.selectedStatus()]);

  protected selectStatus(status: LotStatus): void {
    this.selectedStatus.set(status);
  }
}
