import React from 'react';
import {
  ChevronDown,
  Plus,
  Search,
  Maximize2,
  Sun,
  Moon,
  Settings,
} from 'lucide-react';
import writeIcon from '../../assets/writeicon.png';
import { useProject } from '../../context/ProjectContext';
import { useTheme } from '../../context/ThemeContext';

interface HeaderBarProps {
  onOpenProjectList: () => void;
  onOpenNewProject: () => void;
  onToggleDistractionFree: () => void;
  isDistractionFree: boolean;
  onOpenSettings: () => void;
  onOpenSearch?: () => void;
  onOpenCompile?: () => void;
  onOpenImport?: () => void;
  onOpenBackup?: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  onOpenProjectList,
  onOpenNewProject,
  onToggleDistractionFree,
  isDistractionFree,
  onOpenSettings,
  onOpenSearch,
  onOpenCompile,
  onOpenImport,
  onOpenBackup,
}) => {
  const { currentProject } = useProject();
  const { isDark, setTheme } = useTheme();

  return (
    <header
      aria-label="Application header"
      className="h-11 border-b border-[var(--paper-border)] bg-[var(--paper-surface)] flex items-center justify-between px-4 select-none shrink-0 z-10 transition-colors"
    >
      {/* Left: Brand & Project Switcher */}
      <div className="flex items-center space-x-2.5 min-w-0">
        <div className="flex items-center space-x-2 shrink-0">
          <img src={writeIcon} alt="WriteIn" className="w-4 h-4 object-contain rounded-xs" />
          <span className="font-serif-novel text-[15px] font-semibold tracking-tight text-[var(--ink-primary)]">
            WriteIn
          </span>
        </div>

        <span className="text-[var(--paper-border)]">/</span>

        {currentProject ? (
          <button
            onClick={onOpenProjectList}
            className="flex items-center space-x-1.5 px-2 py-1 rounded-md text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--paper-desk)] transition-colors min-w-0"
            title="Switch or manage projects"
          >
            <span className="truncate max-w-[220px]">{currentProject.title}</span>
            <ChevronDown aria-hidden="true" className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" />
          </button>
        ) : (
          <button
            onClick={onOpenNewProject}
            className="flex items-center space-x-1 px-2 py-1 rounded-md text-xs font-medium text-[var(--amber-accent)] hover:bg-[var(--paper-desk)] transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Project</span>
          </button>
        )}
      </div>

      {/* Center: Search trigger */}
      <div className="flex items-center">
        {(() => {
          const isMac =
            typeof navigator !== 'undefined' &&
            /(Mac|iPhone|iPod|iPad)/i.test(navigator.userAgent || navigator.platform);
          return (
            <button
              onClick={onOpenSearch}
              className="flex items-center space-x-2 px-2.5 py-1 rounded-md bg-[var(--paper-bg)] hover:bg-[var(--paper-desk)] text-xs text-[var(--ink-muted)] transition-colors border border-[var(--paper-border)] w-60 justify-between"
              title={`Global Project Search (${isMac ? '⌘K' : 'Ctrl + K'})`}
            >
              <div className="flex items-center space-x-2">
                <Search aria-hidden="true" className="w-3.5 h-3.5 opacity-70" />
                <span>Search project...</span>
              </div>
              <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-[var(--paper-surface)] border border-[var(--paper-border)] rounded text-[var(--ink-muted)]">
                {isMac ? '⌘K' : 'Ctrl K'}
              </kbd>
            </button>
          );
        })()}
      </div>

      {/* Right: Clean Text Actions & Minimal Utility Icons */}
      <div className="flex items-center space-x-1 text-[var(--ink-secondary)]">
        {onOpenCompile && (
          <button
            onClick={onOpenCompile}
            className="px-2.5 py-1 rounded-md text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--paper-desk)] hover:text-[var(--ink-primary)] transition-colors"
            title="Compile & Export Manuscript"
          >
            Compile
          </button>
        )}

        {onOpenImport && (
          <button
            onClick={onOpenImport}
            className="px-2.5 py-1 rounded-md text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--paper-desk)] hover:text-[var(--ink-primary)] transition-colors"
            title="Import Manuscript Draft"
          >
            Import
          </button>
        )}

        {onOpenBackup && (
          <button
            onClick={onOpenBackup}
            className="px-2.5 py-1 rounded-md text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--paper-desk)] hover:text-[var(--ink-primary)] transition-colors"
            title="Project Backups & Recovery"
          >
            Backup
          </button>
        )}

        <span className="h-3.5 w-px bg-[var(--paper-border)] mx-1.5" />

        <button
          onClick={onToggleDistractionFree}
          className={`p-1.5 rounded-md hover:bg-[var(--paper-desk)] hover:text-[var(--ink-primary)] transition-colors ${
            isDistractionFree ? 'bg-[var(--paper-desk)] text-[var(--amber-accent)]' : ''
          }`}
          title="Distraction-Free Mode"
          aria-label="Toggle Distraction-Free Mode"
          aria-pressed={isDistractionFree}
        >
          <Maximize2 aria-hidden="true" className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => setTheme(isDark ? 'light' : 'dark')}
          className="p-1.5 rounded-md hover:bg-[var(--paper-desk)] hover:text-[var(--ink-primary)] transition-colors"
          title={`Switch to ${isDark ? 'Light' : 'Dark'} theme`}
          aria-label={`Switch to ${isDark ? 'Light' : 'Dark'} theme`}
        >
          {isDark ? <Sun aria-hidden="true" className="w-3.5 h-3.5" /> : <Moon aria-hidden="true" className="w-3.5 h-3.5" />}
        </button>

        <button
          onClick={onOpenSettings}
          className="p-1.5 rounded-md hover:bg-[var(--paper-desk)] hover:text-[var(--ink-primary)] transition-colors"
          title="Settings"
          aria-label="Settings"
        >
          <Settings aria-hidden="true" className="w-3.5 h-3.5" />
        </button>

        <div
          className="ml-1.5 pl-2.5 border-l border-[var(--paper-border)] hidden md:flex items-center space-x-1.5 text-[11px] text-[var(--ink-muted)]"
          title="100% Local Offline Storage"
        >
          <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
          <span>Offline</span>
        </div>
      </div>
    </header>
  );
};
