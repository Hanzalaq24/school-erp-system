import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThemeCustomization } from './theme-customization';

describe('ThemeCustomization', () => {
  let component: ThemeCustomization;
  let fixture: ComponentFixture<ThemeCustomization>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThemeCustomization]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ThemeCustomization);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
