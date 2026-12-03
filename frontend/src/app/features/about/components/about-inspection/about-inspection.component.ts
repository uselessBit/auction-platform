import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DecimalPipe } from '@angular/common';

interface InspectionItem {
  readonly step: number;
  readonly badgeTitle: string;
  readonly title: string;
  readonly description: string;
  readonly footer: string;
}

const INSPECTION_CONFIG: readonly InspectionItem[] = [
  {
    step: 1,
    badgeTitle: 'Кузов',
    title: 'Запрет на маскировку',
    description:
      'Мы не вытягиваем кузовные панели, не сбрасываем ошибки подушек безопасности (Airbag) и не ставим бутафорские детали для улучшения внешнего вида на фото.',
    footer: 'Реальная картина повреждений',
  },
  {
    step: 2,
    badgeTitle: 'Агрегаты',
    title: 'Тест запуска и КПП',
    description:
      'Статус «Заводится и едет» присваивается только после контрольного запуска двигателя и проверки способности авто самостоятельно двигаться по площадке.',
    footer: 'Честная проверка хода',
  },
  {
    step: 3,
    badgeTitle: 'Галерея',
    title: 'HD-фотофиксация узлов',
    description:
      'Делаем подробный фотоотчет общих планов, салона, приборной панели с пробегом, подкапотного пространства и геометрии силовых элементов с зумом до 200%.',
    footer: 'До 20 ракурсов каждого авто',
  },
  {
    step: 4,
    badgeTitle: 'Базы РБ',
    title: 'Юридическая очистка',
    description:
      'Проверяем каждый 17-значный VIN по реестру залогов, базам розыска ГАИ и подтверждаем 100% таможенную очистку на территории Республики Беларусь.',
    footer: 'Готовность к постановке на учет',
  },
];

@Component({
  selector: 'app-about-inspection',
  imports: [DecimalPipe],
  standalone: true,
  templateUrl: './about-inspection.component.html',
  styleUrl: './about-inspection.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutInspectionComponent {
  protected readonly inspectionItems: readonly InspectionItem[] = INSPECTION_CONFIG;
}
