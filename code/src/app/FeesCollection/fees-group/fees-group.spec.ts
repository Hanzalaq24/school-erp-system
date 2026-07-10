import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeesGroup } from './fees-group';

describe('FeesGroup', () => {
  let component: FeesGroup;
  let fixture: ComponentFixture<FeesGroup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeesGroup]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeesGroup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
