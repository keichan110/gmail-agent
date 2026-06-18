import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanupArchivedLabels } from './gmail';

const makeLabel = (name: string, threads: ReturnType<typeof makeThread>[]) => ({
  name,
  getThreads: vi.fn().mockReturnValue(threads),
});

const makeThread = (inInbox: boolean) => ({
  isInInbox: vi.fn().mockReturnValue(inInbox),
  removeLabel: vi.fn(),
});

describe('cleanupArchivedLabels', () => {
  beforeEach(() => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('アーカイブ済みスレッドからラベルを削除する', () => {
    const archivedThread = makeThread(false);
    const inboxThread = makeThread(true);
    const label = makeLabel('action', [archivedThread, inboxThread]);
    vi.mocked(GmailApp.getUserLabelByName).mockReturnValue(label as never);

    cleanupArchivedLabels();

    expect(archivedThread.removeLabel).toHaveBeenCalledWith(label);
    expect(inboxThread.removeLabel).not.toHaveBeenCalled();
  });

  it('削除した件数を返す', () => {
    const archived1 = makeThread(false);
    const archived2 = makeThread(false);
    const label = makeLabel('action', [archived1, archived2]);
    vi.mocked(GmailApp.getUserLabelByName).mockReturnValue(label as never);

    const result = cleanupArchivedLabels();

    // action と pending の2ラベル × 2件 = 4件
    expect(result).toBe(4);
  });

  it('action と pending の両ラベルを処理する', () => {
    const actionLabel = makeLabel('action', []);
    const pendingLabel = makeLabel('pending', []);
    vi.mocked(GmailApp.getUserLabelByName).mockImplementation((name) => {
      if (name === 'action') return actionLabel as never;
      if (name === 'pending') return pendingLabel as never;
      return null as never;
    });

    cleanupArchivedLabels();

    expect(GmailApp.getUserLabelByName).toHaveBeenCalledWith('action');
    expect(GmailApp.getUserLabelByName).toHaveBeenCalledWith('pending');
  });

  it('ラベルが存在しない場合はスキップしてwarnログを出す', () => {
    vi.mocked(GmailApp.getUserLabelByName).mockReturnValue(null as never);

    expect(() => cleanupArchivedLabels()).not.toThrow();
    expect(console.warn).toHaveBeenCalled();
  });

  it('スレッドが0件の場合は0を返す', () => {
    const label = makeLabel('action', []);
    vi.mocked(GmailApp.getUserLabelByName).mockReturnValue(label as never);

    const result = cleanupArchivedLabels();

    expect(result).toBe(0);
  });
});
