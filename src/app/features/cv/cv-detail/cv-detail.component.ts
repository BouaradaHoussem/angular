import { Component, Input, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cv } from '../models/cv.model';

@Component({
  selector: 'app-cv-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cv-detail.component.html'
})
export class CvDetailComponent {
  private readonly cvState = signal<Cv | null>(null);

  @Input() set cv(value: Cv | null) {
    this.cvState.set(value);
  }

  readonly currentCv = computed(() => this.cvState());
  readonly fullName = computed(() => {
    const cv = this.cvState();
    return cv ? `${cv.firstname} ${cv.name}` : '';
  });
}
