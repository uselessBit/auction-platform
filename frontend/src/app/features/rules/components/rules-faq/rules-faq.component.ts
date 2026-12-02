import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TuiButton, TuiExpand, TuiIcon } from '@taiga-ui/core';
import { RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';

interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'outbid-hold',
    question: 'Что происходит с моим депозитом 10%, если мою ставку перебили во время торгов?',
    answer:
      'Во время активных торгов депозит остается замороженным до момента завершения таймера лота. Благодаря этому вам не нужно привязывать карту заново - вы можете в любой момент сделать новую ставку. Если по окончании торгов победителем станет другой участник, весь ваш холд автоматически разморозится (Void) без комиссий.',
  },
  {
    id: 'deposit-offset',
    question: 'Засчитывается ли замороженный депозит 10% в стоимость автомобиля при победе?',
    answer:
      'Да. В момент закрытия аукциона замороженный 10% депозит победителя автоматически направляется в счет оплаты лота (Capture), а на оставшуюся разницу от финальной ставки в личном кабинете выставляется инвойс со сроком погашения 3 рабочих дня через ЕРИП или банковским переводом.',
  },
  {
    id: 'reserve-price',
    question: 'Есть ли на аукционе скрытая «минимальная резервная цена» продавца?',
    answer:
      'Нет, на SeconDrive.by проводятся открытые прямые торги без закрытых резервов. Стартовая цена, указанная в карточке лота, уже согласована со страховой или лизинговой компанией - участник, предложивший наивысшую ставку к концу таймера, гарантированно выкупает автомобиль.',
  },
  {
    id: 'as-is-defects',
    question: 'Что делать, если после покупки обнаружился скрытый дефект?',
    answer:
      'Все аварийные и страховые автомобили реализуются строго на условиях «Как есть» (As-Is) и возврату после выкупа не подлежат. Именно поэтому до завершения торгов каждый активный лот открыт для бесплатного личного осмотра на терминале со своим автоподборщиком, толщиномером и сканером OBD-II.',
  },
  {
    id: 'b2b-entities',
    question: 'Могут ли участвовать в аукционах юридические лица и ИП (СТО, авторазборки)?',
    answer:
      'Да, корпоративные участники проходят верификацию по карточке УНП и доверенности представителя. Оплата выигранных лотов производится безналичным платежным поручением с расчетного счета резидента РБ с предоставлением полного пакета закрывающих документов и ЭСЧФ.',
  },
];

@Component({
  selector: 'app-rules-faq',
  imports: [TuiIcon, RouterLink, TuiButton, TuiExpand, DecimalPipe],
  standalone: true,
  templateUrl: './rules-faq.component.html',
  styleUrl: './rules-faq.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RulesFaqComponent {
  protected readonly faqItems: readonly FaqItem[] = FAQ_ITEMS;

  protected readonly openedId = signal<string>('outbid-hold');

  protected toggleFaq(id: string): void {
    this.openedId.set(id);
  }
}
