import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeesType } from './fees-type';

describe('FeesType', () => {
  let component: FeesType;
  let fixture: ComponentFixture<FeesType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeesType]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeesType);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
