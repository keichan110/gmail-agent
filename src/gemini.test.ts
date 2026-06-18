import { describe, expect, it, vi } from 'vitest';
import { callGeminiAPI } from './gemini';

const mockResponse = (code: number, text: string) => ({
  getResponseCode: vi.fn().mockReturnValue(code),
  getContentText: vi.fn().mockReturnValue(text),
});

const successResponse = (text: string) =>
  JSON.stringify({ candidates: [{ content: { parts: [{ text }] } }] });

describe('callGeminiAPI', () => {
  it('Geminiのレスポンステキストを返す', () => {
    vi.mocked(UrlFetchApp.fetch).mockReturnValue(
      mockResponse(200, successResponse('レスポンス')) as never
    );

    const result = callGeminiAPI('プロンプト', 'gemini-2.5-flash', 'api-key');

    expect(result).toBe('レスポンス');
  });

  it('正しいエンドポイントとペイロードでfetchする', () => {
    vi.mocked(UrlFetchApp.fetch).mockReturnValue(
      mockResponse(200, successResponse('result')) as never
    );

    callGeminiAPI('プロンプト', 'gemini-2.5-flash', 'my-api-key');

    expect(UrlFetchApp.fetch).toHaveBeenCalledWith(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=my-api-key',
      expect.objectContaining({ method: 'post', contentType: 'application/json' })
    );
  });

  it('candidatesが空の場合は空文字列を返す', () => {
    vi.mocked(UrlFetchApp.fetch).mockReturnValue(
      mockResponse(200, JSON.stringify({ candidates: [] })) as never
    );

    const result = callGeminiAPI('プロンプト', 'gemini-2.5-flash', 'api-key');

    expect(result).toBe('');
  });

  it('503エラー時にリトライして成功する', () => {
    vi.mocked(UrlFetchApp.fetch)
      .mockReturnValueOnce(mockResponse(503, '') as never)
      .mockReturnValueOnce(mockResponse(200, successResponse('result')) as never);

    const result = callGeminiAPI('プロンプト', 'gemini-2.5-flash', 'api-key');

    expect(result).toBe('result');
    expect(UrlFetchApp.fetch).toHaveBeenCalledTimes(2);
    expect(Utilities.sleep).toHaveBeenCalledTimes(1);
    expect(Utilities.sleep).toHaveBeenCalledWith(1000);
  });

  it('503エラーが最大リトライ回数を超えた場合はエラーを投げる', () => {
    vi.mocked(UrlFetchApp.fetch).mockReturnValue(mockResponse(503, '') as never);

    expect(() => callGeminiAPI('プロンプト', 'gemini-2.5-flash', 'api-key')).toThrow(
      'Gemini API error: HTTP 503'
    );
    expect(UrlFetchApp.fetch).toHaveBeenCalledTimes(4);
  });

  it('503リトライの待機時間が指数バックオフになっている', () => {
    vi.mocked(UrlFetchApp.fetch).mockReturnValue(mockResponse(503, '') as never);

    expect(() => callGeminiAPI('プロンプト', 'gemini-2.5-flash', 'api-key')).toThrow();
    expect(Utilities.sleep).toHaveBeenCalledTimes(3);
    expect(Utilities.sleep).toHaveBeenNthCalledWith(1, 1000);
    expect(Utilities.sleep).toHaveBeenNthCalledWith(2, 2000);
    expect(Utilities.sleep).toHaveBeenNthCalledWith(3, 4000);
  });

  it('429エラー時にリトライして成功する', () => {
    vi.mocked(UrlFetchApp.fetch)
      .mockReturnValueOnce(mockResponse(429, '') as never)
      .mockReturnValueOnce(mockResponse(200, successResponse('result')) as never);

    const result = callGeminiAPI('プロンプト', 'gemini-2.5-flash', 'api-key');

    expect(result).toBe('result');
    expect(UrlFetchApp.fetch).toHaveBeenCalledTimes(2);
  });

  it('400エラー時はリトライせず即座にエラーを投げる', () => {
    vi.mocked(UrlFetchApp.fetch).mockReturnValue(mockResponse(400, '') as never);

    expect(() => callGeminiAPI('プロンプト', 'gemini-2.5-flash', 'api-key')).toThrow(
      'Gemini API error: HTTP 400'
    );
    expect(UrlFetchApp.fetch).toHaveBeenCalledTimes(1);
    expect(Utilities.sleep).not.toHaveBeenCalled();
  });
});
