import { isNil } from "lodash-es";
import { HttpAdapter } from "../classes/http-adapter";
import { HttpParam } from "../interfaces/http-params.interface";
export class SdkConfig {
  static adapter: HttpAdapter;
  static baseUrl?: string;
  static apiBaseUrl?: string;

  static defaultParameterEncoder = (param: HttpParam): string => {
    const value =
      param.dataFormat === "date-time" && param.value instanceof Date
        ? (param.value as Date).toISOString()
        : param.value;

    return encodeURIComponent(String(value));
  };

  static defaultParametersSerializer = <P>(
    params: P
  ): Record<string, unknown> => {
    if (!params) return {};

    const filteredParams: Record<string, unknown> = {};
    Object.entries(params).forEach(([key, value]) => {
      if (!isNil(value)) {
        filteredParams[key] = value;
      }
    });

    return filteredParams;
  };

  static encodeParam: (param: HttpParam) => string =
    this.defaultParameterEncoder;
  static serializeParams: <P>(params: P) => Record<string, unknown> =
    this.defaultParametersSerializer;
}
