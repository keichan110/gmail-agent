import type { GeminiApiKey, GeminiModel } from './gemini';

export type Config = {
  geminiApiKey: GeminiApiKey;
  geminiModel: GeminiModel;
};

let _configCache: Config | null = null;

/**
 * GASスクリプトプロパティから設定値を読み込んで返す。1実行内でキャッシュされる。
 * @returns アプリケーション設定オブジェクト
 */
export function getConfig(): Config {
  if (_configCache) return _configCache;
  const scriptProperties = PropertiesService.getScriptProperties();
  _configCache = {
    geminiApiKey: scriptProperties.getProperty('GEMINI_API_KEY') ?? '',
    geminiModel: (scriptProperties.getProperty('GEMINI_MODEL') ??
      'gemini-3.5-flash') as GeminiModel,
  };
  return _configCache;
}

/**
 * 設定キャッシュをクリアする。テスト用。
 */
export function resetConfigCache(): void {
  _configCache = null;
}
