import {EmailNotifier, SmsNotifier, NotifyService} from "./NotifyService";
import {Order} from "./Order";
import {OrderService} from "./OrderService";
import {CreditCardPayment, PaypalPayment, MobileMoneyPayment, PaymentService} from "./PaymentService";
import {Amount50kDiscount, PricingService, VipDiscount} from "./PricingService";
import {ShippingService, StandardShipping, ExpressShipping} from "./ShippingService";

try {
  const notifyChannels = ["EMAIL", "SMS"];

  const order = new Order(
    [
      {label: "Stylo", price: 100, quantity: 50},
      {label: "Papier A4", price: 2500, quantity: 5},
    ],
    "bob@mail.com",
    "+237691234567",
    "VIP",
    "MOBILE_MONEY",
    "EXPRESS",
    "CM",
  );

  order.setId("order1");

  const orderService = new OrderService(
    new PricingService([new VipDiscount(), new Amount50kDiscount()]),
    new PaymentService([new CreditCardPayment(), new PaypalPayment(), new MobileMoneyPayment()]),
    new ShippingService([new StandardShipping(), new ExpressShipping()]),
    new NotifyService([new EmailNotifier(), new SmsNotifier()], notifyChannels),
  );

  orderService.processOrder(order);

} catch (err) {
  console.error(err);
}
