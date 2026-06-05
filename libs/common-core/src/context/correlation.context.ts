import { AsyncLocalStorage } from 'async_hooks';

interface CorrelationStore {
  correlationId: string;
}

export class CorrelationContext {
  private static readonly als = new AsyncLocalStorage<CorrelationStore>();

  static run(store: CorrelationStore, callback: () => void): void {
    CorrelationContext.als.run(store, callback);
  }

  static getCorrelationId(): string | undefined {
    return CorrelationContext.als.getStore()?.correlationId;
  }
}
