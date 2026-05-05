import { Component } from '@angular/core';
import { NavbarComponent } from './components/sections/navbar.component';
import { HeroComponent } from './components/sections/hero.component';
import { ProblemComponent } from './components/sections/problem.component';
import { HowItWorksComponent } from './components/sections/how-it-works.component';
import { FeaturesComponent } from './components/sections/features.component';
import { PricingComponent } from './components/sections/pricing.component';
import { TestimonialsComponent } from './components/sections/testimonials.component';
import { ScreenshotsComponent } from './components/sections/screenshots.component';
import { CTAFinalComponent } from './components/sections/cta-final.component';
import { FooterComponent } from './components/sections/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    ProblemComponent,
    HowItWorksComponent,
    ScreenshotsComponent,
    FeaturesComponent,
    PricingComponent,
    TestimonialsComponent,
    CTAFinalComponent,
    FooterComponent,
  ],
  template: `
    <app-navbar></app-navbar>
    <main>
      <app-hero></app-hero>
      <app-problem></app-problem>
      <app-how-it-works></app-how-it-works>
      <app-screenshots></app-screenshots>
      <app-features></app-features>
      <app-pricing></app-pricing>
      <app-testimonials></app-testimonials>
      <app-cta-final></app-cta-final>
    </main>
    <app-footer></app-footer>
  `,
  styleUrl: './app.scss',
})
export class App {}
