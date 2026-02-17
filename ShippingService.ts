import {Order} from "./Order";

export interface ShippingType {
  supports(type: string, country: string): boolean;

  ship(order: Order): void;
}

export class StandardShipping implements ShippingType {
  supports(type: string, country: string): boolean {
    return type === "STANDARD";
  }

  ship(order: Order): void {
    console.log(`Livraison standard de la commande No ${order.getId()}...`);
  }
}

export class ExpressShipping implements ShippingType {
  supports(type: string, country: string): boolean {
    return type === "EXPRESS";
  }

  ship(order: Order): void {
    console.log(`Livraison express de la commande No ${order.getId()}...`);
  }
}

export class ShippingService {
  constructor(
    private shippingMethods: ShippingType[],
  ) {}

  ship(order: Order) {
    for (let shippingMethod of this.shippingMethods) {
      if (shippingMethod.supports(order.getShippingType(), order.getShippingCountry())) {
        shippingMethod.ship(order);
        return;
      }
    }
    throw new Error("Type de livraison non supporté");
  }
}
