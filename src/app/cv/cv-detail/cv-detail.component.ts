import { Component, Input } from '@angular/core';
import { Cv } from '../models/cv.model';

@Component({
  selector: 'app-cv-detail',
  templateUrl: './cv-detail.component.html',
  standalone: false
})
export class CvDetailComponent {
  @Input() cv: Cv | null = null;
}
