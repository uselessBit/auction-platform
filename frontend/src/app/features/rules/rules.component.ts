import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RulesHeroComponent } from './components/rules-hero/rules-hero.component';

@Component({
  selector: 'app-rules',
  imports: [RulesHeroComponent],
  standalone: true,
  templateUrl: './rules.component.html',
  styleUrl: './rules.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RulesComponent {}
