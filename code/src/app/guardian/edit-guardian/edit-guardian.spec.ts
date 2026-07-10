import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditGuardian } from './edit-guardian';

describe('EditGuardian', () => {
  let component: EditGuardian;
  let fixture: ComponentFixture<EditGuardian>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditGuardian]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditGuardian);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
