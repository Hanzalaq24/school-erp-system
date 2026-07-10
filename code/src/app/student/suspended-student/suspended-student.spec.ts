import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuspendedStudent } from './suspended-student';

describe('SuspendedStudent', () => {
  let component: SuspendedStudent;
  let fixture: ComponentFixture<SuspendedStudent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuspendedStudent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SuspendedStudent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
