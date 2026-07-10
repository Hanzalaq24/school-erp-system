import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddNewGuardian } from './add-new-guardian';

describe('AddNewGuardian', () => {
  let component: AddNewGuardian;
  let fixture: ComponentFixture<AddNewGuardian>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddNewGuardian]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddNewGuardian);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
