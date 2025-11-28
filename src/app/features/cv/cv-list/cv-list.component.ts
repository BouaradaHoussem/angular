import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cv } from '../models/cv.model';
import { CvItemComponent } from '../cv-item/cv-item.component';

@Component({
  selector: 'app-cv-list',
  standalone: true,
  imports: [CommonModule, CvItemComponent],
  templateUrl: './cv-list.component.html'
})
export class CvListComponent {
  @Input() cvs: Cv[] = [];
  @Output() selected = new EventEmitter<Cv>();

  readonly trackByCvId = (_: number, cv: Cv) => cv.id;

  onSelect(cv: Cv) {
    this.selected.emit(cv);
  }
}
