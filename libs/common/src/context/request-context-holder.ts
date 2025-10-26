import { RequestContext } from './request-context';

const context = new Map<number, RequestContext>();

export class RequestContextHolder {
  static set(ctx: RequestContext) {
    const id = Date.now();
    return id;
  }

  static get(id: number): RequestContext | undefined {
    return context.get(id);
  }

  static safeGet(id: number): RequestContext {
    return context.get(id) || { userId: null, username: null, role: null };
  }

  static clear(id: number) {
    context.delete(id);
  }
}
