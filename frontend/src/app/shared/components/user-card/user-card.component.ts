import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { KycStatusBadgeComponent } from '../kyc-status-badge/kyc-status-badge.component';
import { KycStatusBlockComponent } from '../kyc-status-block/kyc-status-block.component';
import { TuiIcon } from '@taiga-ui/core';
import { PhonePipe } from '../../pipes/phone.pipe';
import { User, UserVerificationStatus } from '../../../core/models/auth.model';

@Component({
  selector: 'app-user-card',
  imports: [KycStatusBadgeComponent, KycStatusBlockComponent, TuiIcon, PhonePipe],
  standalone: true,
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserCardComponent {
  readonly user = input.required<User>();
  readonly verificationStatus = input.required<UserVerificationStatus>();
}
