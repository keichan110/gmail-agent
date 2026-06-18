import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { runEvening, runHourly, runMorning } from './index';

describe('runMorning', () => {
  beforeEach(() => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('例外なく実行される', () => {
    expect(() => runMorning()).not.toThrow();
  });

  it('start と end のログを出力する', () => {
    runMorning();
    expect(console.log).toHaveBeenCalledWith('[index] runMorning start');
    expect(console.log).toHaveBeenCalledWith('[index] runMorning end');
  });
});

describe('runEvening', () => {
  beforeEach(() => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('例外なく実行される', () => {
    expect(() => runEvening()).not.toThrow();
  });

  it('start と end のログを出力する', () => {
    runEvening();
    expect(console.log).toHaveBeenCalledWith('[index] runEvening start');
    expect(console.log).toHaveBeenCalledWith('[index] runEvening end');
  });
});

describe('runHourly', () => {
  beforeEach(() => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('例外なく実行される', () => {
    expect(() => runHourly()).not.toThrow();
  });

  it('start と end のログを出力する', () => {
    runHourly();
    expect(console.log).toHaveBeenCalledWith('[index] runHourly start');
    expect(console.log).toHaveBeenCalledWith('[index] runHourly end');
  });
});
