import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AboutHeroComponent } from './components/about-hero/about-hero.component';
import { AboutSuppliersComponent } from './components/about-suppliers/about-suppliers.component';

@Component({
  selector: 'app-about',
  imports: [AboutHeroComponent, AboutSuppliersComponent],
  standalone: true,
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {}
