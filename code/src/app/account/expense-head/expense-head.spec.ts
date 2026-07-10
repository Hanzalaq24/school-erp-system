import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpenseHead } from './expense-head';

describe('ExpenseHead', () => {
  let component: ExpenseHead;
  let fixture: ComponentFixture<ExpenseHead>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseHead]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExpenseHead);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
