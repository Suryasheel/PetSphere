import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FindVets } from './find-vets';

describe('FindVets', () => {
  let component: FindVets;
  let fixture: ComponentFixture<FindVets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FindVets],
    }).compileComponents();

    fixture = TestBed.createComponent(FindVets);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
