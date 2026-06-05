import type { ServiceExceptionType } from './service-exception.type';

export interface ServiceExceptionProps {
  code: string;
  title: string;
  subdomain: string;
  description: string;
  httpCode: number;
  type: ServiceExceptionType;
}

export class ServiceException extends Error {
  readonly code: string;
  readonly title: string;
  readonly subdomain: string;
  readonly description: string;
  readonly httpCode: number;
  readonly type: ServiceExceptionType;

  constructor(props: ServiceExceptionProps) {
    super(props.description);
    this.code = props.code;
    this.title = props.title;
    this.subdomain = props.subdomain;
    this.description = props.description;
    this.httpCode = props.httpCode;
    this.type = props.type;
    this.name = ServiceException.name;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
