import { log } from './log';

const MANAGED_LABELS = ['action', 'pending'] as const;

/**
 * アーカイブ済みスレッド（受信トレイにないスレッド）から action/pending ラベルを削除する。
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

    const threads = label.getThreads();
    for (const thread of threads) {
      if (!thread.isInInbox()) {
        thread.removeLabel(label);
        removed++;
      }
    }

    log.info('gmail', 'cleanupArchivedLabels processed', {
      label: labelName,
      total: threads.length,
    });
  }

  log.info('gmail', 'cleanupArchivedLabels done', { removed });
  return removed;
}
