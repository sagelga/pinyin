'use client';

import { ChangeEvent } from 'react';

interface InputPanelProps {
  value: string;
  onChange: (value: string) => void;
}

export default function InputPanel({ value, onChange }: InputPanelProps) {
  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className="flex flex-1 flex-col">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Input</h2>
        <span className="text-sm text-zinc-400">{value.length}</span>
      </div>
      <textarea
        value={value}
        onChange={handleChange}
        placeholder="Type Chinese text here..."
        className="flex-1 min-h-[200px] resize-none rounded-lg border border-zinc-200 bg-zinc-50 p-4 font-mono dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-400/20"
      />
    </div>
  );
}