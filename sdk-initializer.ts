import { SdkConfig } from "./classes/sdk-config";
import { SdkConfigurationInterface } from "./interfaces/sdk-configuration.interface";

export function initializeSdk(config: SdkConfigurationInterface) {
  SdkConfig.adapter = config.adapter;
  SdkConfig.baseUrl = config?.baseUrl;
  SdkConfig.apiBaseUrl = config?.apiBaseUrl;

  if (config.encodeParam) {
    SdkConfig.encodeParam = config.encodeParam;
  }

  if (config.paramsSerializer) {
    SdkConfig.serializeParams = config.paramsSerializer;
  }
}
