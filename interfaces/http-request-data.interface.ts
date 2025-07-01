export interface HttpRequestData<P = void, B = void, H = void> {
  params?: P;
  body?: B;
  headers?: H;
}
