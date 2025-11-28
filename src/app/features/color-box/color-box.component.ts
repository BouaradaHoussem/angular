import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

const DEFAULT_COLOR = 'lightgray';

@Component({
  selector: 'app-color-box',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './color-box.component.html'
})
export class ColorBoxComponent {
  readonly color = signal(DEFAULT_COLOR);

  changeColor(value: string) {
    const cleaned = value?.trim();
    this.color.set(cleaned || DEFAULT_COLOR);
  }

  resetColor() {
    this.color.set(DEFAULT_COLOR);
  }
}
