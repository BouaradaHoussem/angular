import { Routes } from '@angular/router';
import { ExercisesComponent } from './features/exercises/exercises.component';
import { ColorBoxComponent } from './features/color-box/color-box.component';
import { BusinessCardComponent } from './features/business-card/business-card.component';
import { TtcComponent } from './features/ttc/ttc.component';
import { CvComponent } from './features/cv/cv.component';

export const appRoutes: Routes = [
  { path: '', redirectTo: 'exercises', pathMatch: 'full' },
  { path: 'exercises', component: ExercisesComponent },
  { path: 'color-box', component: ColorBoxComponent },
  { path: 'business-card', component: BusinessCardComponent },
  { path: 'ttc', component: TtcComponent },
  { path: 'cv', component: CvComponent },
  { path: '**', redirectTo: 'exercises' }
];
