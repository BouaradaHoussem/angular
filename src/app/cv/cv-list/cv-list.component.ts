import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Cv } from '../models/cv.model';

@Component({
  selector: 'app-cv-list',
  templateUrl: './cv-list.component.html',
  standalone: false
})
export class CvListComponent {
  @Input() cvs: Cv[] = [];
  @Output() selected = new EventEmitter<Cv>();

  onSelect(cv: Cv) {
    this.selected.emit(cv);
  }
}
