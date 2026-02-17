import {Order} from "./Order";

export interface Notifier {
  getChannelName(): string;

  notify(amount: number, order: Order): void;
}

export class EmailNotifier implements Notifier {
  getChannelName(): string {
    return "EMAIL";
  }

  notify(amount: number, order: Order): void {
    console.log(`Email envoyé à ${order.getCustomerEmail()} pour un montant de ${amount}`);
  }
}

export class SmsNotifier implements Notifier {
  getChannelName(): string {
    return "SMS";
  }

  notify(amount: number, order: Order): void {
    console.log(`SMS envoyé à ${order.getCustomerPhoneNumber()} pour un montant de ${amount}`);
  }
}

export class NotifyService {
  constructor(
    private notifiers: Notifier[],
    private enabledChannels: string[],
  ) {}

  notify(amount: number, order: Order) {
    for (let notifier of this.notifiers) {
      for (let channel of this.enabledChannels) {
        if (channel === notifier.getChannelName()) {
          notifier.notify(amount, order);
          break;
        }
      }
    }
  }
}
