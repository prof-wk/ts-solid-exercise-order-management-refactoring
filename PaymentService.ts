import {Order} from "./Order";

export interface PaymentMethod {
  supports(method: string): boolean;

  pay(amount: number, order: Order): void;
}

export class CreditCardPayment implements PaymentMethod {
  supports(method: string): boolean {
    return method === "CREDIT_CARD";
  }

  pay(amount: number, order: Order): void {
    console.log(`Paiement de ${amount} par carte pour la commande No ${order.getId()}...`);
  }
}

export class PaypalPayment implements PaymentMethod {
  supports(method: string): boolean {
    return method === "PAYPAL";
  }

  pay(amount: number, order: Order): void {
    console.log(`Paiement de ${amount} par PayPal pour la commande No ${order.getId()}...`);
  }
}

export class MobileMoneyPayment implements PaymentMethod {
  supports(method: string): boolean {
    return method === "MOBILE_MONEY";
  }

  pay(amount: number, order: Order): void {
    console.log(`Paiement de ${amount} par mobile money pour la commande No ${order.getId()}...`);
  }
}

export class PaymentService {
  constructor(
    private paymentMethods: PaymentMethod[],
  ) {}

  processPayment(amount: number, order: Order) {
    for (let paymentMethod of this.paymentMethods) {
      if (paymentMethod.supports(order.getPaymentMethod())) {
        paymentMethod.pay(amount, order);
        return;
      }
    }
    throw new Error("Moyen de paiement non supporté");
  }
}
