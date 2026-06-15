import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HealthTrackingBanner } from './health-tracking-banner';

describe('HealthTrackingBanner', () => {
  let component: HealthTrackingBanner;
  let fixture: ComponentFixture<HealthTrackingBanner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HealthTrackingBanner],
    }).compileComponents();

    fixture = TestBed.createComponent(HealthTrackingBanner);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
