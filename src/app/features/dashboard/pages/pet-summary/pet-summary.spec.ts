import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PetSummary } from './pet-summary';

describe('PetSummary', () => {
  let component: PetSummary;
  let fixture: ComponentFixture<PetSummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PetSummary],
    }).compileComponents();

    fixture = TestBed.createComponent(PetSummary);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
