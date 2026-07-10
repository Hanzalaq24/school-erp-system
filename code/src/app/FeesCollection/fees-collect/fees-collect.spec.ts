import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeesCollect } from './fees-collect';

describe('FeesCollect', () => {
  let component: FeesCollect;
  let fixture: ComponentFixture<FeesCollect>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeesCollect]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeesCollect);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
