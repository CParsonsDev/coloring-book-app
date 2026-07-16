import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SettingsWindow } from './settings-window';

describe('SettingsWindow', () => {
  let component: SettingsWindow;
  let fixture: ComponentFixture<SettingsWindow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SettingsWindow],
    }).compileComponents();

    fixture = TestBed.createComponent(SettingsWindow);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
