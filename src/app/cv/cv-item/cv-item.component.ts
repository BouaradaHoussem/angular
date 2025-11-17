import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Cv } from '../models/cv.model';

@Component({
  selector: 'app-cv-item',
  templateUrl: './cv-item.component.html',
  standalone: false
})
export class CvItemComponent {
  @Input({ required: true }) cv!: Cv;
  @Output() clicked = new EventEmitter<void>();

  select() {
    this.clicked.emit();
  }
}
