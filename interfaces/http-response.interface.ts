import { HttpStatus } from "../enums/http-status.enum";

export interface HttpResponse<T> {
  body?: T | null;
  headers?: Record<string, string>;
  status?: HttpStatus;
  statusText?: string;
  url?: string | null;
}
