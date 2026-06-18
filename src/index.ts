import { createResponse } from './utils';

// biome-ignore lint/correctness/noUnusedFunctionParameters: implement and use e
export function doPost(e: GoogleAppsScript.Events.DoPost): GoogleAppsScript.Content.TextOutput {
  // TODO: implement
  return createResponse(true, 'ok');
}
