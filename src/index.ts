import { cleanupArchivedLabels } from './gmail';
import { log } from './log';

/**
 * 朝のスケジュール実行（7時台トリガー）。
 * action/pendingリマインド・前日ニュースレター要約を実行する。
 */
export function runMorning(): void {
  log.info('index', 'runMorning start');
  log.info('index', 'runMorning end');
}

/**
 * 夜のスケジュール実行（20時台トリガー）。
 * action/pendingリマインドを実行する。
 */
export function runEvening(): void {
  log.info('index', 'runEvening start');
  log.info('index', 'runEvening end');
}

/**
 * 毎時スケジュール実行（1時間おきトリガー）。
 * アーカイブ済みの action/pending ラベルを小バッチで削除する。
 */
export function runHourly(): void {
  log.info('index', 'runHourly start');
  cleanupArchivedLabels();
  log.info('index', 'runHourly end');
}
