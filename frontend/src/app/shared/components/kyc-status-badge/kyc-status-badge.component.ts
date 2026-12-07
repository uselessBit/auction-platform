import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TuiIcon } from '@taiga-ui/core';
import { UserVerificationStatus } from '../../../core/models/auth.model';

interface KycStatusConfig {
  readonly label: string;
  readonly textClass: string;
}

const KYC_STATUSES: Readonly<Record<UserVerificationStatus, KycStatusConfig>> = {
  contacts_unverified: {
    label: 'Не подтвержден',
    textClass: 'text-finished',
  },
  none: {
    label: 'Не верифицирован',
    textClass: 'text-cancelled',
  },
  pending: {
    label: 'На проверке',
    textClass: 'text-upcoming',
  },
  approved: {
    label: 'Верифицирован',
    textClass: 'text-accent',
  },
  rejected: {
    label: 'Не верифицирован',
    textClass: 'text-cancelled',
  },
};

@Component({
  selector: 'app-kyc-status-badge',
  imports: [TuiIcon],
  standalone: true,
  templateUrl: './kyc-status-badge.component.html',
  styleUrl: './kyc-status-badge.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KycStatusBadgeComponent {
  readonly status = input.required<UserVerificationStatus>();

  protected readonly kycStatus = computed(() => KYC_STATUSES[this.status()]);
}
