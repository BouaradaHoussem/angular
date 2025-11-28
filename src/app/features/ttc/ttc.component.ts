import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type DiscountRule = { minQty: number; rate: number };
const DISCOUNT_RULES: readonly DiscountRule[] = [
  { minQty: 16, rate: 0.3 },
  { minQty: 10, rate: 0.2 }
];
const PERCENT_DIVISOR = 100;

@Component({
  selector: 'app-ttc',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ttc.component.html'
})
export class TtcComponent {
  readonly priceHt = signal(0);
  readonly quantity = signal(1);
  readonly tva = signal(18);

  readonly discountRate = computed(() => {
    const qty = this.quantity();
    const rule = DISCOUNT_RULES.find(r => qty >= r.minQty);
    return rule?.rate ?? 0;
  });

  readonly discountAmount = computed(
    () => this.priceHt() * this.quantity() * this.discountRate()
  );

  readonly unitPriceTtc = computed(() => {
    const discountedUnit = this.priceHt() * (1 - this.discountRate());
    return discountedUnit * (1 + this.tva() / PERCENT_DIVISOR);
  });

  readonly totalTtc = computed(() => {
    const totalHt = this.priceHt() * this.quantity() - this.discountAmount();
    return totalHt * (1 + this.tva() / PERCENT_DIVISOR);
  });
}
