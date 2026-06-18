import { log } from './log';
import { createResponse } from './utils';

// biome-ignore lint/correctness/noUnusedFunctionParameters: implement and use e
export function doPost(e: GoogleAppsScript.Events.DoPost): GoogleAppsScript.Content.TextOutput {
  // TODO: implement
  return createResponse(true, 'ok');
}

/**
 * 朝のスケジュール実行（7時台トリガー）。
 * アーカイブ済みラベル削除・action/pendingリマインド・前日ニュースレター要約を実行する。
 */
export function runMorning(): void {
  log.info('index', 'runMorning start');
  log.info('index', 'runMorning end');
}

/**
 * 夜のスケジュール実行（20時台トリガー）。
 * アーカイブ済みラベル削除・action/pendingリマインドを実行する。
 */
export function runEvening(): void {
  log.info('index', 'runEvening start');
  log.info('index', 'runEvening end');
}
