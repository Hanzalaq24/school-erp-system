import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IssuesReturn } from './issues-return';

describe('IssuesReturn', () => {
  let component: IssuesReturn;
  let fixture: ComponentFixture<IssuesReturn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IssuesReturn]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IssuesReturn);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
