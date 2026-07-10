import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IncomeHead } from './income-head';

describe('IncomeHead', () => {
  let component: IncomeHead;
  let fixture: ComponentFixture<IncomeHead>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IncomeHead]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IncomeHead);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
