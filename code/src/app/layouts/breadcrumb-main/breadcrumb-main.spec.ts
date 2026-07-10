import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreadcrumbMain } from './breadcrumb-main';

describe('BreadcrumbMain', () => {
  let component: BreadcrumbMain;
  let fixture: ComponentFixture<BreadcrumbMain>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreadcrumbMain]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BreadcrumbMain);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
