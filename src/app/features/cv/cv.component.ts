import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cv } from './models/cv.model';
import { CvListComponent } from './cv-list/cv-list.component';
import { CvDetailComponent } from './cv-detail/cv-detail.component';

@Component({
  selector: 'app-cv',
  standalone: true,
  imports: [CommonModule, CvListComponent, CvDetailComponent],
  templateUrl: './cv.component.html'
})
export class CvComponent {
  readonly cvs = signal<Cv[]>([
    {
      id: 1,
      name: 'Bouarada',
      firstname: 'Houssem',
      age: 36,
      cin: '12345678',
      job: 'Teacher',
      path: 'https://avatars.githubusercontent.com/u/3614296?v=4'
    },
    {
      id: 2,
      name: 'Chouchane',
      firstname: 'Omar',
      age: 32,
      cin: '87654321',
      job: 'Engineer',
      path: 'https://avatars.githubusercontent.com/u/2677079?v=4'
    },
    {
      id: 3,
      name: 'Idani',
      firstname: 'Ahmed',
      age: 29,
      cin: '13579246',
      job: 'Fullstack Dev',
      path: 'https://images.generated.photos/2b4374b38fb6a3c6a0daac82466e0e5c1cb1fe3f/rs:fit:512:512/czM6Ly9p/bWFnZXMvYXNzZXQv/aWQvMTA1Nzg5OS5q/cGc.jpg'
    }
  ]);

  readonly selectedCv = signal<Cv | null>(null);

  onSelect(cv: Cv) {
    this.selectedCv.set(cv);
  }
}
