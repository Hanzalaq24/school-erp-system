import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HrmEmployee } from './hrm-employee';

describe('HrmEmployee', () => {
  let component: HrmEmployee;
  let fixture: ComponentFixture<HrmEmployee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HrmEmployee]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HrmEmployee);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
