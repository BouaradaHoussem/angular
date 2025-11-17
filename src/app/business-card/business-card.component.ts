import { Component } from '@angular/core';

@Component({
  selector: 'app-business-card',
  templateUrl: './business-card.component.html',
  standalone: false
})
export class BusinessCardComponent {
  name = '';
  job = '';
  email = '';
  phone = '';
}
