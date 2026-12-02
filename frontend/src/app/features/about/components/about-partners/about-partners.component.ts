import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TuiButton, TuiIcon } from '@taiga-ui/core';
import { RouterLink } from '@angular/router';

interface OperatorRequisite {
  readonly label: string;
  readonly value: string;
  readonly isAccent?: boolean;
}

const OPERATOR_REQUISITES: readonly OperatorRequisite[] = [
  { label: 'Юридическое лицо:', value: 'ООО «СеконДрайв Аукцион»' },
  { label: 'УНП:', value: '193748291' },
  { label: 'Юридический адрес:', value: '220024, г. Минск, ул. Бабушкина, 39' },
  { label: 'Защита данных (KYC):', value: 'ЦОД РБ (Указ Президента №60)', isAccent: true },
];

@Component({
  selector: 'app-about-partners',
  imports: [TuiIcon, TuiButton, RouterLink],
  standalone: true,
  templateUrl: './about-partners.component.html',
  styleUrl: './about-partners.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutPartnersComponent {
  protected readonly requisites: readonly OperatorRequisite[] = OPERATOR_REQUISITES;
}
