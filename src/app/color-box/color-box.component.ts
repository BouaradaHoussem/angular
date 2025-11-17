import { Component } from '@angular/core';

@Component({
  selector: 'app-color-box',
  templateUrl: './color-box.component.html',
  standalone: false
})
export class ColorBoxComponent {
  defaultColor = 'lightgray';
  color = this.defaultColor;

  changeColor(value: string) {
    this.color = value || this.defaultColor;
  }

  resetColor() {
    this.color = this.defaultColor;
  }
}
