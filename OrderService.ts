import {Order} from "./Order";
import {PaymentService} from "./PaymentService";
import {PricingService} from "./PricingService";
import {ShippingService} from "./ShippingService";
import {NotifyService} from "./NotifyService";

export class OrderService {
  constructor(
    private pricingService: PricingService,
    private paymentService: PaymentService,
    private shippingService: ShippingService,
    private notificationService: NotifyService,
  ) {}

  processOrder(order: Order) {
    order.validate();

    const total = this.pricingService.calculateTotal(order);

    this.paymentService.processPayment(total, order);
    this.shippingService.ship(order);
    this.notificationService.notify(total, order);

    return total;
  }
}
