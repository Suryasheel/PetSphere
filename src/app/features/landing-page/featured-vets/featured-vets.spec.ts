import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeaturedVets } from './featured-vets';

describe('FeaturedVets', () => {
  let component: FeaturedVets;
  let fixture: ComponentFixture<FeaturedVets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeaturedVets],
    }).compileComponents();

    fixture = TestBed.createComponent(FeaturedVets);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
