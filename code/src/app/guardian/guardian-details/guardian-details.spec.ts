import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuardianDetails } from './guardian-details';

describe('GuardianDetails', () => {
  let component: GuardianDetails;
  let fixture: ComponentFixture<GuardianDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuardianDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GuardianDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
