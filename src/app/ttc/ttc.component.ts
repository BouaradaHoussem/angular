import { Component } from '@angular/core';

@Component({
  selector: 'app-ttc',
  templateUrl: './ttc.component.html',
  standalone: false
})
export class TtcComponent {
  priceHt = 0;
  quantity = 1;
  tva = 18;

  get discountRate(): number {
    if (this.quantity > 15) {
      return 0.3;
    }
    if (this.quantity >= 10) {
      return 0.2;
    }
    return 0;
  }

  get discountAmount(): number {
    return this.priceHt * this.quantity * this.discountRate;
  }

  get unitPriceTtc(): number {
    const discountedUnit = this.priceHt * (1 - this.discountRate);
    return discountedUnit * (1 + this.tva / 100);
  }

  get totalTtc(): number {
    const discountedTotal = this.priceHt * this.quantity - this.discountAmount;
    return discountedTotal * (1 + this.tva / 100);
  }
}
