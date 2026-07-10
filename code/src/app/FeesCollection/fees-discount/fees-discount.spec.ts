import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeesDiscount } from './fees-discount';

describe('FeesDiscount', () => {
  let component: FeesDiscount;
  let fixture: ComponentFixture<FeesDiscount>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeesDiscount]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeesDiscount);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
