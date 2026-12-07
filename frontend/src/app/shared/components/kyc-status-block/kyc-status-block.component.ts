import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { UserVerificationStatus } from '../../../core/models/auth.model';
import { TuiIcon } from '@taiga-ui/core';

interface KycStatusConfig {
  readonly label: string;
  readonly blockClass: string;
}

const KYC_STATUSES: Readonly<Record<Exclude<UserVerificationStatus, 'approved'>, KycStatusConfig>> =
  {
    contacts_unverified: {
      label: 'Подтвердите телефон и email',
      blockClass: 'text-finished border-finished bg-finished-back',
    },
    none: {
      label: 'Подтвердите вашу личность',
      blockClass: 'text-cancelled border-cancelled bg-cancelled-back',
    },
    pending: {
      label: 'Ожидайте проверки модератором',
      blockClass: 'text-upcoming border-upcoming bg-upcoming-back',
    },
    rejected: {
      label: 'Подтвердите вашу личность',
      blockClass: 'text-cancelled border-cancelled bg-cancelled-back',
    },
  };

@Component({
  selector: 'app-kyc-status-block',
  imports: [TuiIcon],
  standalone: true,
  templateUrl: './kyc-status-block.component.html',
  styleUrl: './kyc-status-block.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KycStatusBlockComponent {
  readonly status = input.required<Exclude<UserVerificationStatus, 'approved'>>();

  protected readonly kycStatus = computed(() => KYC_STATUSES[this.status()]);
}
