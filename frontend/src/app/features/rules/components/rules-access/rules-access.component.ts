import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TuiIcon } from '@taiga-ui/core';

type AccessStepVariant = 'muted' | 'step' | 'completed';

interface AccessStepItem {
  readonly stepNumber: number;
  readonly variant: AccessStepVariant;
  readonly title: string;
  readonly progressPercent: number;
  readonly featureIcon?: string;
  readonly featureText: string;
  readonly nextStepBadge: string;
}

const ACCESS_STEP_ITEMS: readonly AccessStepItem[] = [
  {
    stepNumber: 0,
    variant: 'muted',
    title: 'Гость (без авторизации)',
    progressPercent: 0,
    featureText: 'VIN скрыт (8 из 17 симв.)',
    nextStepBadge: 'Шаг 1: Вход',
  },
  {
    stepNumber: 1,
    variant: 'step',
    title: 'Создан аккаунт (+375 и Email)',
    progressPercent: 25,
    featureIcon: '/assets/icons/check.svg',
    featureText: 'Полный VIN + Избранное',
    nextStepBadge: 'Шаг 2: Код SMS и Email',
  },
  {
    stepNumber: 2,
    variant: 'step',
    title: 'Подтверждены SMS и Email',
    progressPercent: 50,
    featureIcon: '/assets/icons/plus.svg',
    featureText: 'Уведомления о торгах',
    nextStepBadge: 'Шаг 3: Паспорт (KYC)',
  },
  {
    stepNumber: 3,
    variant: 'step',
    title: 'Подтвержден паспорт (KYC)',
    progressPercent: 75,
    featureIcon: '/assets/icons/plus.svg',
    featureText: 'Доступ к холдированию',
    nextStepBadge: 'Шаг 4: Холд 10%',
  },
  {
    stepNumber: 4,
    variant: 'completed',
    title: 'Заморожен холд 10% на лот',
    progressPercent: 100,
    featureIcon: '/assets/icons/check.svg',
    featureText: 'Полный доступ к лоту',
    nextStepBadge: 'Допуск открыт',
  },
];

@Component({
  selector: 'app-rules-access',
  imports: [TuiIcon],
  standalone: true,
  templateUrl: './rules-access.component.html',
  styleUrl: './rules-access.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RulesAccessComponent {
  protected readonly accessStepItems: readonly AccessStepItem[] = ACCESS_STEP_ITEMS;
}
