import {Order} from "./Order";

export interface DiscountStrategy {
  apply(amount: number, order: Order): number;
}

export class VipDiscount implements DiscountStrategy {
  apply(amount: number, order: Order): number {
    if (order.getCustomerType() === "VIP") {
      return amount * 0.2;
    }
    return 0;
  }
}

export class Amount50kDiscount implements DiscountStrategy {
  apply(amount: number, order: Order): number {
    if (amount >= 50000) {
      return amount * 0.1;
    }
    return 0;
  }
}

export class PricingService {
  constructor(
    private discounts: DiscountStrategy[],
  ) {}

  calculateTotal(order: Order) {
    const total = order.getTotal();
    let discount = 0;
    for (let discountStrategy of this.discounts) {
      discount += discountStrategy.apply(total, order);
    }
    return total - discount;
  }
}
