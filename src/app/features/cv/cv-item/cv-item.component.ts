import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cv } from '../models/cv.model';

@Component({
  selector: 'app-cv-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cv-item.component.html'
})
export class CvItemComponent {
  @Input({ required: true }) cv!: Cv;
  @Output() clicked = new EventEmitter<void>();

  select() {
    this.clicked.emit();
  }
}
