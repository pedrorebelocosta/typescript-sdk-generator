import { Observable } from "rxjs";
import { HttpRequestData } from "../interfaces/http-request-data.interface";
import { HttpResponse } from "../interfaces/http-response.interface";
import { SdkConfig } from "./sdk-config";

export class BaseService {
  protected static configuration = SdkConfig;

  protected static request<P, B, H, R>(
    method: string,
    url: string,
    request: HttpRequestData<P, B, H>,
    options?: {
      observe?: "body";
      responseType?: "application/json" | "blob";
    }
  ): Observable<R>;
  protected static request<P, B, H>(
    method: string,
    url: string,
    request: HttpRequestData<P, B, H>,
    options?: {
      observe?: "body";
      responseType?: "blob";
    }
  ): Observable<Blob>;
  protected static request<P, B, H, R>(
    method: string,
    url: string,
    request: HttpRequestData<P, B, H>,
    options?: {
      observe?: "response";
      responseType?: "application/json" | "blob";
    }
  ): Observable<HttpResponse<R>>;
  protected static request<P, B, H>(
    method: string,
    url: string,
    request: HttpRequestData<P, B, H>,
    options?: {
      observe?: "response";
      responseType?: "blob";
    }
  ): Observable<HttpResponse<Blob>>;
  protected static request<P, B, H, R>(
    method: string,
    url: string,
    request: HttpRequestData<P, B, H>,
    options: any = {
      observe: "body",
      responseType: "application/json",
    }
  ) {
    switch (method) {
      case "get":
        return this.get<R, P, H>(
          url,
          request.params,
          request.headers,
          <any>options
        );
      case "post":
        return this.post<B, P, H, R>(
          url,
          request.body!,
          request.params,
          request.headers,
          <any>options
        );
      case "put":
        return this.put<B, H, R>(
          url,
          request.body!,
          request.headers,
          <any>options
        );
      case "patch":
        return this.patch<B, H, R>(
          url,
          request.body!,
          request.headers,
          <any>options
        );
      case "delete":
        return this.delete<B, P, H, R>(
          url,
          request.params,
          request.body,
          request.headers,
          <any>options
        );
      default:
        throw Error("Unsupported method!");
    }
  }

  protected static get<T, P = void, H = void>(
    url: string,
    params?: P,
    headers?: H,
    options?: {
      observe?: "body";
      responseType?: "application/json" | "blob";
    }
  ): Observable<T>;
  protected static get<T, P = void, H = void>(
    url: string,
    params?: P,
    headers?: H,
    options?: {
      observe?: "response";
      responseType?: "application/json" | "blob";
    }
  ): Observable<HttpResponse<T>>;
  protected static get<T, P = void, H = void>(
    url: string,
    params?: P,
    headers?: H,
    options: any = {
      observe: "body",
      responseType: "application/json",
    }
  ): Observable<T> | Observable<HttpResponse<T>> {
    const serializedParams = this.configuration.serializeParams(params);

    return this.configuration.adapter.get<T, typeof serializedParams, H>(
      this.getUrl(url),
      serializedParams,
      headers,
      options
    );
  }

  protected static post<T, P = void, H = void, R = void>(
    url: string,
    body: T,
    params?: P,
    headers?: H,
    options?: {
      observe?: "body";
      responseType?: "application/json" | "blob";
    }
  ): Observable<R>;
  protected static post<T, P = void, H = void, R = void>(
    url: string,
    body: T,
    params?: P,
    headers?: H,
    options?: {
      observe?: "response";
      responseType?: "application/json" | "blob";
    }
  ): Observable<HttpResponse<R>>;
  protected static post<T, P = void, H = void, R = void>(
    url: string,
    body: T,
    params?: P,
    headers?: H,
    options: any = {
      observe: "body",
      responseType: "application/json",
    }
  ): Observable<R> | Observable<HttpResponse<R>> {
    return this.configuration.adapter.post<T, P, H, R>(
      this.getUrl(url),
      body,
      params,
      headers,
      options
    );
  }

  protected static put<T, H = void, R = void>(
    url: string,
    body: T,
    headers?: H,
    options?: {
      observe?: "body";
      responseType?: "application/json" | "blob";
    }
  ): Observable<R>;
  protected static put<T, H = void, R = void>(
    url: string,
    body: T,
    headers?: H,
    options?: {
      observe?: "response";
      responseType?: "application/json" | "blob";
    }
  ): Observable<HttpResponse<R>>;
  protected static put<T, H = void, R = void>(
    url: string,
    body: T,
    headers?: H,
    options: any = {
      observe: "body",
      responseType: "application/json",
    }
  ): Observable<R> | Observable<HttpResponse<R>> {
    return this.configuration.adapter.put<T, H, R>(
      this.getUrl(url),
      body,
      headers,
      options
    );
  }

  protected static patch<T, H = void, R = void>(
    url: string,
    body: T,
    headers?: H,
    options?: {
      observe?: "body";
      responseType?: "application/json" | "blob";
    }
  ): Observable<R>;
  protected static patch<T, H = void, R = void>(
    url: string,
    body: T,
    headers?: H,
    options?: {
      observe?: "response";
      responseType?: "application/json" | "blob";
    }
  ): Observable<HttpResponse<R>>;
  protected static patch<T, H = void, R = void>(
    url: string,
    body: T,
    headers?: H,
    options: any = {
      observe: "body",
      responseType: "application/json",
    }
  ): Observable<R> | Observable<HttpResponse<R>> {
    return this.configuration.adapter.patch<T, H, R>(
      this.getUrl(url),
      body,
      headers,
      options
    );
  }

  protected static delete<T, P = void, H = void, R = void>(
    url: string,
    params?: P,
    body?: T,
    headers?: H,
    options?: {
      observe?: "body";
      responseType?: "application/json" | "blob";
    }
  ): Observable<R>;
  protected static delete<T, P = void, H = void, R = void>(
    url: string,
    params?: P,
    body?: T,
    headers?: H,
    options?: {
      observe?: "response";
      responseType?: "application/json" | "blob";
    }
  ): Observable<HttpResponse<R>>;
  protected static delete<T, P = void, H = void, R = void>(
    url: string,
    params?: P,
    body?: T,
    headers?: H,
    options: any = {
      observe: "body",
      responseType: "application/json",
    }
  ): Observable<R> | Observable<HttpResponse<R>> {
    const serializedParams = this.configuration.serializeParams(params);
    return this.configuration.adapter.delete<T, typeof serializedParams, H, R>(
      this.getUrl(url),
      serializedParams,
      body,
      headers,
      options
    );
  }

  private static getUrl(name: string) {
    return [this.configuration.apiBaseUrl, this.configuration.baseUrl, name]
      .filter(Boolean)
      .join();
  }
}
