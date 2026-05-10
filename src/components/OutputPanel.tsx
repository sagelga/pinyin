'use client';

import { useState } from 'react';

interface OutputPanelProps {
  output: string;
}

export default function OutputPanel({ output }: OutputPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-1 flex-col">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Output</h2>
        <button
          onClick={handleCopy}
          disabled={!output}
          className="rounded-md px-3 py-1 text-sm font-medium transition-colors disabled:opacity-50 bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-black dark:hover:bg-zinc-200"
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <div className="flex-1 min-h-[200px] rounded-lg border border-zinc-200 bg-zinc-50 p-4 font-mono dark:border-zinc-700 dark:bg-zinc-900">
        {output ? (
          <p className="whitespace-pre-wrap text-zinc-900 dark:text-zinc-100">{output}</p>
        ) : (
          <p className="text-zinc-400">Pinyin output will appear here...</p>
        )}
      </div>
    </div>
  );
}