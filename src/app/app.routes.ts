import { Routes } from '@angular/router';
import { CreditsScreen } from './views/credits-screen/credits-screen'
import { TitleMenu } from './views/title-menu/title-menu'
import { WelcomeScreen } from './views/welcome-screen/welcome-screen'

export const routes: Routes = [
  { path: 'credits-screen', component: CreditsScreen },
  { path: 'title-menu', component: TitleMenu },
  { path: 'welcome-screen', component: WelcomeScreen },
  { path: '**', redirectTo: 'welcome-screen', pathMatch: 'full'}
];
