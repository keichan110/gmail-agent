import { log } from './log';

const MANAGED_LABELS = ['action', 'pending'] as const;
const CLEANUP_BATCH_SIZE = 20;

/**
 * アーカイブ済みスレッド（受信トレイにないスレッド）から action/pending ラベルを削除する。
 * 1回あたり最大 CLEANUP_BATCH_SIZE 件/ラベルを処理する。
 * @returns 削除したラベルの総数
 */
export function cleanupArchivedLabels(): number {
  let removed = 0;

  for (const labelName of MANAGED_LABELS) {
    const label = GmailApp.getUserLabelByName(labelName);
    if (!label) {
      log.warn('gmail', 'label not found', { label: labelName });
      continue;
    }

    const threads = GmailApp.search(`label:${labelName} -in:inbox`, 0, CLEANUP_BATCH_SIZE);
    for (const thread of threads) {
      thread.removeLabel(label);
      removed++;
    }

    log.info('gmail', 'cleanupArchivedLabels processed', {
      label: labelName,
      count: threads.length,
    });
  }

  log.info('gmail', 'cleanupArchivedLabels done', { removed });
  return removed;
}
