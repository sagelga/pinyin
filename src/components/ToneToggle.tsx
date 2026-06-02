'use client';

import { PinyinMode } from '@/lib/pinyin';

interface ToneToggleProps {
  mode: PinyinMode;
  onChange: (mode: PinyinMode) => void;
}

const OPTIONS: { value: PinyinMode; label: string; hint: string }[] = [
  { value: 'symbol', label: 'Marks', hint: 'nǐ hǎo' },
  { value: 'num', label: 'Numbers', hint: 'ni3 hao3' },
];

export default function ToneToggle({ mode, onChange }: ToneToggleProps) {
  return (
    <div className="toggle" role="tablist" aria-label="Pinyin style">
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          type="button"
          role="tab"
          aria-selected={mode === opt.value}
          onClick={() => onChange(opt.value)}
          className={mode === opt.value ? 'is-active' : ''}
          title={opt.hint}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
