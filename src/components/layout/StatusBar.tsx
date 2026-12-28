import React from 'react';
import { useProject } from '../../context/ProjectContext';

interface StatusBarProps {
  isDistractionFree: boolean;
  onExitDistractionFree: () => void;
}

export const StatusBar: React.FC<StatusBarProps> = ({
  isDistractionFree,
  onExitDistractionFree,
}) => {
  const { currentProject } = useProject();

  return (
    <footer
      aria-label="Application status bar"
      className="h-7 border-t border-[var(--paper-border)] bg-[var(--paper-surface)] flex items-center justify-between px-3.5 text-[11px] text-[var(--ink-muted)] select-none shrink-0 transition-colors"
    >
      {/* Left: Autosave & Storage Status */}
      <div className="flex items-center space-x-2.5">
        <div
          role="status"
          aria-live="polite"
          className="flex items-center space-x-1.5 text-[var(--ink-secondary)]"
        >
          <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
          <span className="font-medium">Saved</span>
        </div>

        <span className="text-[var(--paper-border)]">·</span>

        <span>Local SQLite</span>
      </div>

      {/* Center: Distraction free alert if active */}
      {isDistractionFree && (
        <div className="flex items-center space-x-2">
          <span className="text-[var(--amber-accent)] font-medium">
            Focus Mode
          </span>
          <button
            onClick={onExitDistractionFree}
            className="underline hover:text-[var(--ink-primary)]"
          >
            Exit (Esc)
          </button>
        </div>
      )}

      {/* Right: Words & Privacy */}
      <div className="flex items-center space-x-2.5 font-mono tabular-nums">
        <div>
          <span className="text-[var(--ink-secondary)] font-medium">
            {currentProject?.current_word_count.toLocaleString() || '0'}
          </span>{' '}
          words
        </div>

        <span className="text-[var(--paper-border)]">·</span>

        <span className="text-[10px] font-sans text-[var(--ink-muted)]">
          Offline &amp; Private
        </span>
      </div>
    </footer>
  );
};
