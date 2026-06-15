import { Component } from '@angular/core';
import { Hero } from './hero/hero';
import { Service } from './service/service';
// import { HowItsWork } from './landing-page/how-its-work/how-its-work';
import { FeaturedVets } from './featured-vets/featured-vets';
// import { DashboardPreview } from './landing-page/dashboard-preview/dashboard-preview';
import { Testimonials } from './testimonials/testimonials';
import { Cta } from './cta/cta';
import { HealthTrackingBanner } from './health-tracking-banner/health-tracking-banner';
// Layout Imports
import { Navbar } from '../../layout/navbar/navbar'; // Path check kar lena bhai ek baar
import { Footer } from '../../layout/footer/footer';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [
    Hero,
    Service,
    // HowItsWork,
    FeaturedVets,
    HealthTrackingBanner,
    Testimonials,
    Cta,
    Navbar,
    Footer
],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.scss',
})
export class LandingPage {}
