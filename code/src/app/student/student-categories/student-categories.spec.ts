import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentCategories } from './student-categories';

describe('StudentCategories', () => {
  let component: StudentCategories;
  let fixture: ComponentFixture<StudentCategories>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentCategories]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentCategories);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
