import { AsyncLocalStorage } from 'async_hooks';

export interface UserPayload {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

export class UserContext {
  private static readonly als = new AsyncLocalStorage<UserPayload>();

  static run(store: UserPayload, callback: () => void): void {
    UserContext.als.run(store, callback);
  }

  static get(): UserPayload | undefined {
    return UserContext.als.getStore();
  }

  static getUserId(): string | undefined {
    return UserContext.als.getStore()?.id;
  }
}
