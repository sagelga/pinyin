'use client';

import { useState } from 'react';
import InputPanel from '@/components/InputPanel';
import OutputPanel from '@/components/OutputPanel';
import ToneToggle from '@/components/ToneToggle';
import { convertToPinyin, PinyinMode } from '@/lib/pinyin';

export default function Home() {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<PinyinMode>('symbol');
  const output = convertToPinyin(input, mode);

  return (
    <div className="app">
      <header className="app-header">
        <div className="brand">
          <span className="brand-dot" aria-hidden="true" />
          <span>Pinyin</span>
          <span className="brand-sub">Chinese → pinyin</span>
        </div>
        <ToneToggle mode={mode} onChange={setMode} />
      </header>
      <main className="app-main">
        <div className="panels">
          <InputPanel value={input} onChange={setInput} />
          <OutputPanel output={output} />
        </div>
      </main>
      <footer className="app-footer">
        <a href="https://github.com/sagelga/pinyin" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        {' · '}
        <span>© {new Date().getFullYear()} Kunanon Srisuntiroj</span>
      </footer>
    </div>
  );
}
