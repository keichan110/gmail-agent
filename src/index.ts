import { cleanupArchivedLabels } from './gmail';
import { log } from './log';

/**
 * 朝のスケジュール実行（7時台トリガー）。
 * アーカイブ済みラベル削除・action/pendingリマインド・前日ニュースレター要約を実行する。
 */
export function runMorning(): void {
  log.info('index', 'runMorning start');
  cleanupArchivedLabels();
  log.info('index', 'runMorning end');
}

/**
 * 夜のスケジュール実行（20時台トリガー）。
 * アーカイブ済みラベル削除・action/pendingリマインドを実行する。
 */
export function runEvening(): void {
  log.info('index', 'runEvening start');
  cleanupArchivedLabels();
  log.info('index', 'runEvening end');
}
