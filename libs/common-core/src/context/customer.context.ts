import { AsyncLocalStorage } from 'async_hooks';

export interface CustomerPayload {
  id: string;
}

export class CustomerContext {
  private static readonly als = new AsyncLocalStorage<CustomerPayload>();

  static run(store: CustomerPayload, callback: () => void): void {
    CustomerContext.als.run(store, callback);
  }

  static get(): CustomerPayload | undefined {
    return CustomerContext.als.getStore();
  }

  static getCustomerId(): string | undefined {
    return CustomerContext.als.getStore()?.id;
  }
}
