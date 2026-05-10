import { pinyin } from 'pinyin-pro';

export type PinyinMode = 'symbol' | 'num';

export function convertToPinyin(text: string, mode: PinyinMode): string {
  if (!text.trim()) return '';

  const toneType = mode === 'symbol' ? 'symbol' : 'num';
  return pinyin(text, { toneType });
}