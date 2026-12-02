import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { PILL_TABS } from '../../../../shared/components/pill-tabs/pill-tabs.component';
import { TuiButton, TuiIcon } from '@taiga-ui/core';

type TerminalCityKey = 'minsk' | 'grodno' | 'brest';

interface TerminalLocation {
  readonly key: TerminalCityKey;
  readonly tabLabel: string;
  readonly badge: string;
  readonly capacity: string;
  readonly address: string;
  readonly zoneTitle: string;
  readonly zoneDescription: string;
  readonly workingHours: string;
  readonly expertPhone: string;
  readonly terminalHeader: string;
  readonly terminalSubheader: string;
  readonly securityBadge: string;
  readonly mapQueryUrl: string;
  readonly cx: number; // X центра города на SVG (0..696)
  readonly cy: number; // Y центра города на SVG (0..200)
  readonly labelY: number; // Y подписи названия города (чуть выше кружка)
  readonly spotlightLeft: string; // позиция подсветки фона в %
  readonly spotlightTop: string;
}

interface InspectionTool {
  readonly title: string;
  readonly description: string;
}

const TERMINALS_DATA: Readonly<Record<TerminalCityKey, TerminalLocation>> = {
  minsk: {
    key: 'minsk',
    tabLabel: 'Минск',
    badge: 'Центральный терминал',
    capacity: 'Вместимость: 250 авто',
    address: 'г. Минск, 4-й Магистральный пер., 18К',
    zoneTitle: 'Логистический узел «Южный-2»',
    zoneDescription: 'Удобный съезд с внешнего кольца МКАД для автовозов, эвакуаторов и лафетов',
    workingHours: 'Пн-Сб: 09:00 - 19:00',
    expertPhone: '+375 (29) 000-39-14',
    terminalHeader: 'Терминал «Минск-Южный» • Сектор выдачи А',
    terminalSubheader: 'GPS: 53.8210° N, 27.5930° E • Асфальтированный периметр с крытым боксом',
    securityBadge: 'Видеонаблюдение 24/7',
    mapQueryUrl: 'https://yandex.by/maps/?text=Минск',
    cx: 316,
    cy: 48,
    labelY: 31,
    spotlightLeft: '45%',
    spotlightTop: '24%',
  },
  grodno: {
    key: 'grodno',
    tabLabel: 'Гродно',
    badge: 'Западный филиал',
    capacity: 'Вместимость: 90 авто',
    address: 'г. Гродно, Индустриальный пр-д, 11/4',
    zoneTitle: 'Промзона «Аульс-Восток»',
    zoneDescription:
      'Выезд на трассу М6 • Оборудованная рампа и площадка для маневрирования лафетов',
    workingHours: 'Пн-Сб: 09:00 - 18:00',
    expertPhone: '+375 (33) 000-64-28',
    terminalHeader: 'Терминал «Гродно-Транзит» • Сектор выдачи B',
    terminalSubheader: 'GPS: 53.6690° N, 23.8940° E • Бетонированная площадка и линия дефектовки',
    securityBadge: 'КПП и охрана 24/7',
    mapQueryUrl: 'https://yandex.by/maps/?text=Гродно',
    cx: 58,
    cy: 28,
    labelY: 15,
    spotlightLeft: '9%',
    spotlightTop: '16%',
  },
  brest: {
    key: 'brest',
    tabLabel: 'Брест',
    badge: 'Юго-Западный филиал',
    capacity: 'Вместимость: 110 авто',
    address: 'г. Брест, Транспортный тупик, 7Б',
    zoneTitle: 'Промзона «Задворцы-Север»',
    zoneDescription:
      'Прямая развязка на магистраль М1 / Е30 • Вилочный погрузчик для аварийных лотов',
    workingHours: 'Пн-Сб: 09:00 - 18:00',
    expertPhone: '+375 (29) 000-81-55',
    terminalHeader: 'Терминал «Брест-Магистраль» • Сектор выдачи C',
    terminalSubheader: 'GPS: 52.1140° N, 23.7710° E • Огороженный сектор хранения страховых авто',
    securityBadge: 'Видеонаблюдение 24/7',
    mapQueryUrl: 'https://yandex.by/maps/?text=Брест',
    cx: 46,
    cy: 162,
    labelY: 145,
    spotlightLeft: '8%',
    spotlightTop: '80%',
  },
};

const INSPECTION_TOOLS: readonly InspectionTool[] = [
  {
    title: 'Толщиномер и эндоскоп',
    description: 'Свободный замер целых элементов кузова',
  },
  {
    title: 'Ваш OBD-II сканер',
    description: 'Чтение блоков в присутствии инженера',
  },
  {
    title: 'Бустер и погрузчик',
    description: 'Пуск при севшем АКБ и бережная погрузка',
  },
];

@Component({
  selector: 'app-about-terminals',
  imports: [PILL_TABS, TuiIcon, TuiButton],
  standalone: true,
  templateUrl: './about-terminals.component.html',
  styleUrl: './about-terminals.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutTerminalsComponent {
  protected readonly terminalsList: readonly TerminalLocation[] = Object.values(TERMINALS_DATA);
  protected readonly inspectionTools: readonly InspectionTool[] = INSPECTION_TOOLS;

  protected readonly selectedCity = signal<TerminalCityKey>('minsk');
  protected readonly activeTerminal = computed<TerminalLocation>(
    () => TERMINALS_DATA[this.selectedCity()],
  );

  protected selectCity(city: TerminalCityKey): void {
    this.selectedCity.set(city);
  }
}
