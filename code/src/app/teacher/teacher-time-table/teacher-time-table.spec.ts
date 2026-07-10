import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeacherTimeTable } from './teacher-time-table';

describe('TeacherTimeTable', () => {
  let component: TeacherTimeTable;
  let fixture: ComponentFixture<TeacherTimeTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeacherTimeTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeacherTimeTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
