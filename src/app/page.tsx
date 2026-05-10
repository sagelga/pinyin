'use client';

import { useState } from 'react';
import Footer from '@/components/Footer';
import InputPanel from '@/components/InputPanel';
import OutputPanel from '@/components/OutputPanel';
import ToneToggle from '@/components/ToneToggle';
import { useDebounce } from '@/hooks/useDebounce';
import { convertToPinyin, PinyinMode } from '@/lib/pinyin';

export default function Home() {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<PinyinMode>('symbol');
  const debouncedInput = useDebounce(input, 150);
  const output = convertToPinyin(debouncedInput, mode);

  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-black">
      <header className="border-b border-zinc-200 px-4 py-3 sm:px-6 sm:py-4 dark:border-zinc-800">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <h1 className="text-lg sm:text-xl font-semibold text-zinc-900 dark:text-zinc-100">Pinyin Converter</h1>
          <ToneToggle mode={mode} onChange={setMode} />
        </div>
      </header>
      <main className="flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <div className="mx-auto flex h-full max-w-5xl gap-6 lg:flex-row flex-col">
          <InputPanel value={input} onChange={setInput} />
          <OutputPanel output={output} />
        </div>
      </main>
      <Footer />
    </div>
  );
}