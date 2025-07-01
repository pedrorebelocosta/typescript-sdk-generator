import { Observable } from "rxjs";
import { HttpResponse } from "../interfaces/http-response.interface";
export abstract class HttpAdapter {
  abstract get<T, P = void, H = void>(
    url: string,
    params?: P,
    headers?: H,
    options?: {
      observe?: "body";
      responseType?: "application/json";
    }
  ): Observable<T>;
  abstract get<P = void, H = void>(
    url: string,
    params?: P,
    headers?: H,
    options?: {
      observe?: "body";
      responseType?: "blob";
    }
  ): Observable<Blob>;
  abstract get<T, P = void, H = void>(
    url: string,
    params?: P,
    headers?: H,
    options?: {
      observe?: "response";
      responseType?: "application/json";
    }
  ): Observable<HttpResponse<T>>;
  abstract get<P = void, H = void>(
    url: string,
    params?: P,
    headers?: H,
    options?: {
      observe?: "response";
      responseType?: "blob";
    }
  ): Observable<HttpResponse<Blob>>;

  abstract post<T, P = void, H = void, R = void>(
    url: string,
    body: T,
    params?: P,
    headers?: H,
    options?: {
      observe?: "body";
      responseType: "application/json";
    }
  ): Observable<R>;
  abstract post<T, P = void, H = void>(
    url: string,
    body: T,
    params?: P,
    headers?: H,
    options?: {
      observe?: "body";
      responseType: "blob";
    }
  ): Observable<Blob>;
  abstract post<T, P = void, H = void, R = void>(
    url: string,
    body: T,
    params?: P,
    headers?: H,
    options?: {
      observe?: "response";
      responseType?: "application/json";
    }
  ): Observable<HttpResponse<R>>;
  abstract post<T, P = void, H = void>(
    url: string,
    body: T,
    params?: P,
    headers?: H,
    options?: {
      observe?: "response";
      responseType?: "blob";
    }
  ): Observable<HttpResponse<Blob>>;

  abstract put<T, H = void, R = void>(
    url: string,
    body: T,
    headers?: H,
    options?: {
      observe?: "body";
      responseType: "application/json";
    }
  ): Observable<R>;
  abstract put<T, H = void>(
    url: string,
    body: T,
    headers?: H,
    options?: {
      observe?: "body";
      responseType: "blob";
    }
  ): Observable<Blob>;
  abstract put<T, H = void, R = void>(
    url: string,
    body: T,
    headers?: H,
    options?: {
      observe?: "response";
      responseType?: "application/json";
    }
  ): Observable<HttpResponse<R>>;
  abstract put<T, H = void>(
    url: string,
    body: T,
    headers?: H,
    options?: {
      observe?: "response";
      responseType?: "blob";
    }
  ): Observable<HttpResponse<Blob>>;

  abstract patch<T, H = void, R = void>(
    url: string,
    body: T,
    headers?: H,
    options?: {
      observe?: "body";
      responseType: "application/json";
    }
  ): Observable<R>;
  abstract patch<T, H = void>(
    url: string,
    body: T,
    headers?: H,
    options?: {
      observe?: "body";
      responseType: "blob";
    }
  ): Observable<Blob>;
  abstract patch<T, H = void, R = void>(
    url: string,
    body: T,
    headers?: H,
    options?: {
      observe?: "response";
      responseType?: "application/json";
    }
  ): Observable<HttpResponse<R>>;
  abstract patch<T, H = void>(
    url: string,
    body: T,
    headers?: H,
    options?: {
      observe?: "response";
      responseType?: "blob";
    }
  ): Observable<HttpResponse<Blob>>;

  abstract delete<T, P = void, H = void, R = void>(
    url: string,
    params?: P,
    body?: T,
    headers?: H,
    options?: {
      observe?: "body";
      responseType: "application/json";
    }
  ): Observable<R>;
  abstract delete<T, P = void, H = void>(
    url: string,
    params?: P,
    body?: T,
    headers?: H,
    options?: {
      observe?: "body";
      responseType: "blob";
    }
  ): Observable<Blob>;
  abstract delete<T, P = void, H = void, R = void>(
    url: string,
    params?: P,
    body?: T,
    headers?: H,
    options?: {
      observe?: "response";
      responseType?: "application/json";
    }
  ): Observable<HttpResponse<R>>;
  abstract delete<T, P = void, H = void>(
    url: string,
    params?: P,
    body?: T,
    headers?: H,
    options?: {
      observe?: "response";
      responseType?: "blob";
    }
  ): Observable<HttpResponse<Blob>>;
}
