import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getConfig, resetConfigCache } from './config';

describe('getConfig', () => {
  beforeEach(() => {
    resetConfigCache();
    vi.mocked(PropertiesService.getScriptProperties().getProperty).mockReset();
  });

  it('各プロパティを取得して返す', () => {
    vi.mocked(PropertiesService.getScriptProperties().getProperty).mockImplementation((key) => {
      const props: Record<string, string> = {
        GEMINI_API_KEY: 'gemini-key',
        GEMINI_MODEL: 'gemini-3.5-flash',
      };
      return props[key] ?? null;
    });

    const config = getConfig();

    expect(config).toEqual({
      geminiApiKey: 'gemini-key',
      geminiModel: 'gemini-3.5-flash',
    });
  });

  it('2回呼び出しても PropertiesService.getProperty は1回分しか呼ばない', () => {
    getConfig();
    getConfig();

    expect(PropertiesService.getScriptProperties().getProperty).toHaveBeenCalledTimes(2);
  });

  it('プロパティがnullの場合はデフォルト値を使う', () => {
    vi.mocked(PropertiesService.getScriptProperties().getProperty).mockReturnValue(null);

    const config = getConfig();

    expect(config).toEqual({
      geminiApiKey: '',
      geminiModel: 'gemini-3.5-flash',
    });
  });
});
