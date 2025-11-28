import { Component } from '@angular/core';
import { ColorBoxComponent } from '../color-box/color-box.component';
import { BusinessCardComponent } from '../business-card/business-card.component';
import { TtcComponent } from '../ttc/ttc.component';
import { CvComponent } from '../cv/cv.component';

@Component({
  selector: 'app-exercises',
  standalone: true,
  imports: [ColorBoxComponent, BusinessCardComponent, TtcComponent, CvComponent],
  templateUrl: './exercises.component.html'
})
export class ExercisesComponent {}
