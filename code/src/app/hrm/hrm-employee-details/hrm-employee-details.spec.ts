import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HrmEmployeeDetails } from './hrm-employee-details';

describe('HrmEmployeeDetails', () => {
  let component: HrmEmployeeDetails;
  let fixture: ComponentFixture<HrmEmployeeDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HrmEmployeeDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HrmEmployeeDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
