import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddNewTeacher } from './add-new-teacher';

describe('AddNewTeacher', () => {
  let component: AddNewTeacher;
  let fixture: ComponentFixture<AddNewTeacher>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddNewTeacher]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddNewTeacher);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
