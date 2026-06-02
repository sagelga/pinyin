'use client';

import { ChangeEvent } from 'react';

interface InputPanelProps {
  value: string;
  onChange: (value: string) => void;
}

export default function InputPanel({ value, onChange }: InputPanelProps) {
  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => onChange(e.target.value);
  const handleClear = () => onChange('');

  return (
    <section className="panel" aria-label="Input">
      <header className="panel-head">
        <span>Chinese</span>
        <div className="panel-actions">
          <span className="counter">{value.length}</span>
          <button
            type="button"
            onClick={handleClear}
            disabled={!value}
            className="icon-btn"
            aria-label="Clear input"
          >
            Clear
          </button>
        </div>
      </header>
      <div className="panel-body">
        <textarea
          value={value}
          onChange={handleChange}
          placeholder="Type or paste Chinese text…"
          autoFocus
          spellCheck={false}
          autoCorrect="off"
          autoCapitalize="off"
        />
      </div>
    </section>
  );
}
