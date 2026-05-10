'use client';

import { PinyinMode } from '@/lib/pinyin';

interface ToneToggleProps {
  mode: PinyinMode;
  onChange: (mode: PinyinMode) => void;
}

export default function ToneToggle({ mode, onChange }: ToneToggleProps) {
  return (
    <div className="flex rounded-lg border border-zinc-200 p-1 dark:border-zinc-700">
      <button
        onClick={() => onChange('symbol')}
        className={`rounded-md px-2 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium transition-colors ${
          mode === 'symbol'
            ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black'
            : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
        }`}
      >
        Tone Marks
      </button>
      <button
        onClick={() => onChange('num')}
        className={`rounded-md px-2 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium transition-colors ${
          mode === 'num'
            ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black'
            : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
        }`}
      >
        Numbers
      </button>
    </div>
  );
}