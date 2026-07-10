import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Subjets } from './subjets';

describe('Subjets', () => {
  let component: Subjets;
  let fixture: ComponentFixture<Subjets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Subjets]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Subjets);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
