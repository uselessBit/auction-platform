import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AboutHeroComponent } from './components/about-hero/about-hero.component';

@Component({
  selector: 'app-about',
  imports: [AboutHeroComponent],
  standalone: true,
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {}
