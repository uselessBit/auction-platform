import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RulesHeroComponent } from './components/rules-hero/rules-hero.component';
import { RulesSidebarComponent } from './components/rules-sidebar/rules-sidebar.component';
import { RulesAccessComponent } from './components/rules-access/rules-access.component';
import { RulesLifecycleComponent } from './components/rules-lifecycle/rules-lifecycle.component';
import { RulesFinanceComponent } from './components/rules-finance/rules-finance.component';
import { RulesBiddingComponent } from './components/rules-bidding/rules-bidding.component';
import { RulesRestrictionsComponent } from './components/rules-restrictions/rules-restrictions.component';
import { RulesFaqComponent } from './components/rules-faq/rules-faq.component';

@Component({
  selector: 'app-rules',
  imports: [
    RulesHeroComponent,
    RulesSidebarComponent,
    RulesAccessComponent,
    RulesLifecycleComponent,
    RulesFinanceComponent,
    RulesBiddingComponent,
    RulesRestrictionsComponent,
    RulesFaqComponent,
  ],
  standalone: true,
  templateUrl: './rules.component.html',
  styleUrl: './rules.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RulesComponent {}
