import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TutorialWindow } from './tutorial-window';

describe('TutorialWindow', () => {
  let component: TutorialWindow;
  let fixture: ComponentFixture<TutorialWindow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TutorialWindow],
    }).compileComponents();

    fixture = TestBed.createComponent(TutorialWindow);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
