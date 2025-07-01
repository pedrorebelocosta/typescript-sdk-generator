import { HttpAdapter } from "../classes/http-adapter";
import { HttpParam } from "../interfaces/http-params.interface";

export interface SdkConfigurationInterface {
  adapter: HttpAdapter;
  baseUrl?: string;
  apiBaseUrl?: string;
  encodeParam?: (param: HttpParam) => string;
  paramsSerializer?: <P>(params: P) => Record<string, unknown>;
}
