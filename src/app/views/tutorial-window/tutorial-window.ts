import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-tutorial-window',
  imports: [],
  templateUrl: './tutorial-window.html',
  styleUrl: './tutorial-window.css',
})
export class TutorialWindow {
  public static bool_TutorialWindowVisible = signal<boolean>(false);
  public static enum_TutorialWindowDisplay = signal<string>('none');
  public static enum_TutorialWindowBackgroundImage = signal<string>(
    'linear-gradient(transparent,transparent)');

  toggleTutorialWindowVisible() {
    console.log(
      "running toggleTutorialWindowVisible");
    console.log(
      "currently toggle is: " + TutorialWindow.bool_TutorialWindowVisible());

    if (!TutorialWindow.bool_TutorialWindowVisible()){
      console.log(
        "tutorial window has been determined not to be visible.");
      console.log(
        "toggling visibility");

      TutorialWindow.bool_TutorialWindowVisible.set(true);

      console.log(
        "currently toggle is: " + TutorialWindow.bool_TutorialWindowVisible());

      TutorialWindow.enum_TutorialWindowDisplay.set('flex');

      console.log(
        "enum_TutorialWindowDisplay: " + TutorialWindow.enum_TutorialWindowDisplay()
      );
      console.log(
        "expected: flex");

      TutorialWindow.enum_TutorialWindowBackgroundImage.set(
        'linear-gradient(black,teal)');

      console.log("enum_TutorialWindowBackgroundImage: " + TutorialWindow.enum_TutorialWindowBackgroundImage());
      console.log(
        "expected: linear-gradient(black,teal)");

    } else {

      console.log(
        "tutorial window has been determined to be visible.")
      console.log(
        "currently toggle is: " + TutorialWindow.bool_TutorialWindowVisible());
      console.log(
        "toggling visibility");

      TutorialWindow.bool_TutorialWindowVisible.set(false);

      console.log(
        "currently toggle is: " + TutorialWindow.bool_TutorialWindowVisible());

      TutorialWindow.enum_TutorialWindowDisplay.set('none');

      console.log(
        "enum_TutorialWindowDisplay: " + TutorialWindow.enum_TutorialWindowDisplay()
      );
      console.log(
        "expected: none");

      TutorialWindow.enum_TutorialWindowBackgroundImage.set(
        'linear-gradient(transparent,transparent)');

      console.log("enum_TutorialWindowBackgroundImage: " + TutorialWindow.enum_TutorialWindowBackgroundImage());
      console.log(
        "expected: linear-gradient(transparent,transparent)");
    }
  }


  WindowIsVisible(){
    console.log("running WindowIsVisible()")
    console.log("bool value: " + TutorialWindow.bool_TutorialWindowVisible())
    return TutorialWindow.bool_TutorialWindowVisible()
  }
}
