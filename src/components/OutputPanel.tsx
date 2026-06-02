'use client';

import { useState } from 'react';

interface OutputPanelProps {
  output: string;
}

export default function OutputPanel({ output }: OutputPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
    } catch {
      const el = document.createElement('textarea');
      el.value = output;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section className="panel" aria-label="Output">
      <header className="panel-head">
        <span>Pinyin</span>
        <div className="panel-actions">
          <button
            type="button"
            onClick={handleCopy}
            disabled={!output}
            className={`icon-btn${copied ? ' is-done' : ''}`}
            aria-label={copied ? 'Copied' : 'Copy output'}
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </header>
      <div className="panel-body">
        {output ? (
          <div className="output" role="region" aria-live="polite">{output}</div>
        ) : (
          <div className="output is-empty">Pinyin will appear here…</div>
        )}
      </div>
    </section>
  );
}
