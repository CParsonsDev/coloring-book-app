import { Component, signal } from '@angular/core';
import { TutorialWindow } from '../tutorial-window/tutorial-window';

@Component({
  selector: 'app-title-screen',
  imports: [TutorialWindow],
  templateUrl: './title-screen.html',
  styleUrls: [
    './title-screen.css',
    '../tutorial-window/tutorial-window.css'
  ],
})
export class TitleScreen {
}
