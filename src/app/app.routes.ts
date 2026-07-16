import { Routes } from '@angular/router';
import { CreditsScreen } from './views/credits-screen/credits-screen'
import { MainScreen } from './views/main-screen/main-screen'
import { SettingsWindow } from './views/settings-window/settings-window'
import { TitleScreen } from './views/title-screen/title-screen'
import { TutorialWindow } from './views/tutorial-window/tutorial-window'
import { WelcomeScreen } from './views/welcome-screen/welcome-screen'

export const routes: Routes = [
  { path: 'credits-screen', component: CreditsScreen },
  { path: 'main-screen', component: MainScreen },
  { path: 'settings-window', component: SettingsWindow },
  { path: 'title-screen', component: TitleScreen },
  { path: 'tutorial-window', component: TutorialWindow },
  { path: 'welcome-screen', component: WelcomeScreen },
  { path: '**', redirectTo: 'welcome-screen', pathMatch: 'full'}
];
