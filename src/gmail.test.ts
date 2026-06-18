import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanupArchivedLabels } from './gmail';

const makeLabel = (name: string) => ({ name, getThreads: vi.fn() });

const makeThread = () => ({ removeLabel: vi.fn() });

describe('cleanupArchivedLabels', () => {
  beforeEach(() => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('アーカイブ済みスレッドからラベルを削除する', () => {
    const thread = makeThread();
    const label = makeLabel('action');
    vi.mocked(GmailApp.getUserLabelByName).mockReturnValue(label as never);
    vi.mocked(GmailApp.search).mockReturnValue([thread] as never);

    cleanupArchivedLabels();

    expect(thread.removeLabel).toHaveBeenCalledWith(label);
  });

  it('削除した件数を返す', () => {
    const label = makeLabel('action');
    vi.mocked(GmailApp.getUserLabelByName).mockReturnValue(label as never);
    vi.mocked(GmailApp.search).mockReturnValue([makeThread(), makeThread()] as never);

    const result = cleanupArchivedLabels();

    // action と pending の2ラベル × 2件 = 4件
    expect(result).toBe(4);
  });

  it('action と pending の両ラベルを処理する', () => {
    vi.mocked(GmailApp.getUserLabelByName).mockReturnValue(makeLabel('action') as never);
    vi.mocked(GmailApp.search).mockReturnValue([]);

    cleanupArchivedLabels();

    expect(GmailApp.search).toHaveBeenCalledWith('label:action -in:inbox', 0, 20);
    expect(GmailApp.search).toHaveBeenCalledWith('label:pending -in:inbox', 0, 20);
  });

  it('ラベルが存在しない場合はスキップしてwarnログを出す', () => {
    vi.mocked(GmailApp.getUserLabelByName).mockReturnValue(null as never);

    expect(() => cleanupArchivedLabels()).not.toThrow();
    expect(console.warn).toHaveBeenCalled();
  });

  it('スレッドが0件の場合は0を返す', () => {
    vi.mocked(GmailApp.getUserLabelByName).mockReturnValue(makeLabel('action') as never);
    vi.mocked(GmailApp.search).mockReturnValue([]);

    const result = cleanupArchivedLabels();

    expect(result).toBe(0);
  });
});
