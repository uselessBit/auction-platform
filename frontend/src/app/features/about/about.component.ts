import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AboutHeroComponent } from './components/about-hero/about-hero.component';
import { AboutSuppliersComponent } from './components/about-suppliers/about-suppliers.component';
import { AboutInspectionComponent } from './components/about-inspection/about-inspection.component';
import { AboutTerminalsComponent } from './components/about-terminals/about-terminals.component';
import { AboutPartnersComponent } from './components/about-partners/about-partners.component';

@Component({
  selector: 'app-about',
  imports: [
    AboutHeroComponent,
    AboutSuppliersComponent,
    AboutInspectionComponent,
    AboutTerminalsComponent,
    AboutPartnersComponent,
  ],
  standalone: true,
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {}
