export type OrderItem = {
  label: string;
  price: number;
  quantity: number;
}

export class Order {
  private id?: string;

  constructor(
    private items: OrderItem[],
    private customerEmail: string,
    private customerPhoneNumber: string,
    private customerType: "STANDARD" | "VIP",
    private paymentMethod: "CREDIT_CARD" | "PAYPAL" | "MOBILE_MONEY",
    private shippingType: "STANDARD" | "EXPRESS",
    private shippingCountry: string,
  ) {}

  getId(): string | undefined {
    return this.id;
  }

  setId(id: string): void {
    this.id = id;
  }

  getCustomerEmail(): string {
    return this.customerEmail;
  }

  getCustomerPhoneNumber(): string {
    return this.customerPhoneNumber;
  }

  getCustomerType(): string {
    return this.customerType;
  }

  getPaymentMethod(): string {
    return this.paymentMethod;
  }

  getShippingType(): string {
    return this.shippingType;
  }

  getShippingCountry(): string {
    return this.shippingCountry;
  }

  validate(): void {
    if (!this.id || this.items.length === 0) {
      throw new Error("Commande invalide");
    }
  }

  getTotal(): number {
    let total = 0;
    for (const item of this.items) {
      total += item.price * item.quantity;
    }
    return total;
  }
}
