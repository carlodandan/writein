import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useProject } from '../../context/ProjectContext';
import { calculateGoalProgress } from '../../utils/writingGoals';

interface ProjectHomeViewProps {
  onNavigateTab: (tab: any) => void;
  onOpenNewProject: () => void;
}

export const ProjectHomeView: React.FC<ProjectHomeViewProps> = ({
  onNavigateTab,
  onOpenNewProject,
}) => {
  const { currentProject, summary, isLoading } = useProject();

  if (isLoading && !currentProject) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <p className="text-xs font-mono text-[var(--ink-muted)]">
          Preparing your writing desk...
        </p>
      </div>
    );
  }

  if (!currentProject) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="max-w-sm w-full text-center space-y-5 bg-[var(--paper-surface)] p-8 rounded-lg border border-[var(--paper-border)]">
          <div className="space-y-1.5">
            <h2 className="font-serif-novel text-xl font-semibold text-[var(--ink-primary)]">
              Welcome to WriteIn
            </h2>
            <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
              Your offline personal novel desk and story database.
            </p>
          </div>
          <button
            onClick={onOpenNewProject}
            className="w-full py-2 px-4 rounded-md text-xs font-medium bg-[var(--amber-accent)] hover:bg-[var(--amber-accent-hover)] text-white transition-colors"
          >
            Create Your First Novel
          </button>
        </div>
      </div>
    );
  }

  const goal = calculateGoalProgress(
    currentProject.target_word_count,
    currentProject.current_word_count
  );

  return (
    <div className="p-8 max-w-5xl mx-auto w-full space-y-6">
      {/* Novel Header / Desk Overview */}
      <section className="bg-[var(--paper-surface)] border border-[var(--paper-border)] rounded-lg p-6 transition-colors">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono text-[var(--ink-muted)]">
              <span className="uppercase tracking-wider text-[var(--ink-secondary)]">
                {currentProject.genre || 'Novel'}
              </span>
              <span>·</span>
              <span className="capitalize text-[var(--amber-accent)] font-medium">
                {currentProject.status}
              </span>
              {currentProject.author && (
                <>
                  <span>·</span>
                  <span>By {currentProject.author}</span>
                </>
              )}
            </div>

            <h1 className="font-serif-novel text-3xl font-bold tracking-tight text-[var(--ink-primary)]">
              {currentProject.title}
            </h1>

            {currentProject.subtitle && (
              <p className="font-serif-novel text-base text-[var(--ink-secondary)] italic">
                {currentProject.subtitle}
              </p>
            )}

            {currentProject.description && (
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed pt-1">
                {currentProject.description}
              </p>
            )}
          </div>

          <div className="shrink-0 flex flex-row md:flex-col gap-2">
            <button
              onClick={() => onNavigateTab('manuscript')}
              className="px-4 py-2 rounded-md text-xs font-medium bg-[var(--amber-accent)] hover:bg-[var(--amber-accent-hover)] text-white transition-colors"
            >
              Open Manuscript
            </button>
            <button
              onClick={() => onNavigateTab('characters')}
              className="px-4 py-2 rounded-md text-xs font-medium border border-[var(--paper-border)] bg-[var(--paper-bg)] hover:bg-[var(--paper-desk)] text-[var(--ink-primary)] transition-colors"
            >
              Story Bible
            </button>
          </div>
        </div>

        {/* Goal Progress */}
        <div className="mt-6 pt-5 border-t border-[var(--paper-border-subtle)] space-y-2">
          <div className="flex items-center justify-between text-xs font-mono tabular-nums">
            <span className="text-[var(--ink-secondary)]">
              Manuscript Progress —{' '}
              <strong className="text-[var(--ink-primary)]">
                {goal.current.toLocaleString()}
              </strong>{' '}
              / {goal.target.toLocaleString()} words
            </span>
            <span className="font-semibold text-[var(--ink-primary)]">
              {goal.percentage}%
            </span>
          </div>

          <div
            role="progressbar"
            aria-label="Manuscript word goal progress"
            aria-valuenow={Math.min(100, goal.percentage)}
            aria-valuemin={0}
            aria-valuemax={100}
            className="w-full bg-[var(--paper-desk)] h-1.5 rounded-full overflow-hidden"
          >
            <div
              className="bg-[var(--amber-accent)] h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, goal.percentage)}%` }}
            />
          </div>

          <div className="flex justify-between text-[11px] text-[var(--ink-muted)] font-mono tabular-nums">
            <span>{goal.remaining.toLocaleString()} words remaining</span>
            <span>Target {goal.target.toLocaleString()}</span>
          </div>
        </div>
      </section>

      {/* Story Sections Grid — Clean Typographic Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => onNavigateTab('manuscript')}
          className="text-left bg-[var(--paper-surface)] border border-[var(--paper-border)] hover:border-[var(--ink-muted)] p-5 rounded-lg transition-colors group flex flex-col justify-between space-y-4"
        >
          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-serif-novel text-base font-semibold text-[var(--ink-primary)] group-hover:text-[var(--amber-accent)] transition-colors">
                Manuscript
              </h3>
              <span className="text-[11px] font-mono tabular-nums text-[var(--ink-muted)]">
                {summary?.chapter_count || 0} chapters
              </span>
            </div>
            <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
              {summary?.last_edited_chapter_title
                ? `Last edit: ${summary.last_edited_chapter_title}`
                : 'Write and organize parts, chapters, and scenes.'}
            </p>
          </div>
          <div className="flex items-center text-xs text-[var(--ink-secondary)] group-hover:text-[var(--amber-accent)] font-medium transition-colors">
            <span>Continue writing</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-0.5" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('characters')}
          className="text-left bg-[var(--paper-surface)] border border-[var(--paper-border)] hover:border-[var(--ink-muted)] p-5 rounded-lg transition-colors group flex flex-col justify-between space-y-4"
        >
          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-serif-novel text-base font-semibold text-[var(--ink-primary)] group-hover:text-[var(--amber-accent)] transition-colors">
                Story Bible
              </h3>
              <span className="text-[11px] font-mono tabular-nums text-[var(--ink-muted)]">
                {summary?.character_count || 0} characters
              </span>
            </div>
            <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
              Characters, relationships map, locations, and world lore.
            </p>
          </div>
          <div className="flex items-center text-xs text-[var(--ink-secondary)] group-hover:text-[var(--amber-accent)] font-medium transition-colors">
            <span>Explore bible</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-0.5" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('notes')}
          className="text-left bg-[var(--paper-surface)] border border-[var(--paper-border)] hover:border-[var(--ink-muted)] p-5 rounded-lg transition-colors group flex flex-col justify-between space-y-4"
        >
          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-serif-novel text-base font-semibold text-[var(--ink-primary)] group-hover:text-[var(--amber-accent)] transition-colors">
                Notes &amp; Timeline
              </h3>
              <span className="text-[11px] font-mono tabular-nums text-[var(--ink-muted)]">
                {summary?.note_count || 0} notes
              </span>
            </div>
            <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
              Story timeline chronology, plot ideas, and reference files.
            </p>
          </div>
          <div className="flex items-center text-xs text-[var(--ink-secondary)] group-hover:text-[var(--amber-accent)] font-medium transition-colors">
            <span>Open notes</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-0.5" />
          </div>
        </button>
      </section>

      {/* Desk Notes & Reminders */}
      <section className="bg-[var(--paper-surface)] border border-[var(--paper-border)] rounded-lg p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-serif-novel text-sm font-semibold text-[var(--ink-primary)]">
            Writers Desk Notes &amp; Reminders
          </h3>
          <span className="text-[11px] text-[var(--ink-muted)] font-mono">
            Auto-saved locally
          </span>
        </div>

        <div className="p-3.5 rounded-md bg-[var(--paper-bg)] border border-[var(--paper-border-subtle)] text-xs text-[var(--ink-secondary)] leading-relaxed">
          {currentProject.project_notes ? (
            <p className="whitespace-pre-wrap">{currentProject.project_notes}</p>
          ) : (
            <p className="italic text-[var(--ink-muted)]">
              No project notes yet. Use the scratchpad in the Inspector panel or project settings to jot down themes, pacing guidelines, or key reminders for this novel.
            </p>
          )}
        </div>
      </section>
    </div>
  );
};
