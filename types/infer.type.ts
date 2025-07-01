export type Infer<T> = {
  [K in keyof T]: T[K];
};
