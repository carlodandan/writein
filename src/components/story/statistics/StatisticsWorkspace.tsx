import React, { useState, useEffect } from 'react';
import { useProject } from '../../../context/ProjectContext';
import { useManuscript } from '../../../context/ManuscriptContext';
import { sessionService } from '../../../services/sessionService';
import type { SessionStats, WritingSession } from '../../../types/phase5';

export const StatisticsWorkspace: React.FC = () => {
  const { currentProject, summary } = useProject();
  const { nodes } = useManuscript();
  const [sessions, setSessions] = useState<WritingSession[]>([]);
  const [sessionStats, setSessionStats] = useState<SessionStats | null>(null);

  useEffect(() => {
    if (currentProject) {
      sessionService
        .listWritingSessions(currentProject.id, 20)
        .then(setSessions)
        .catch(() => {});
      sessionService
        .getSessionStats(currentProject.id)
        .then(setSessionStats)
        .catch(() => {});
    }
  }, [currentProject?.id]);

  if (!currentProject) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 text-[var(--ink-muted)]">
        <p className="text-sm">Select a project to view manuscript statistics.</p>
      </div>
    );
  }

  const totalWords = currentProject.current_word_count || 0;
  const targetWords = currentProject.target_word_count || 50000;
  const percentComplete = Math.min(100, Math.round((totalWords / targetWords) * 100));
  const readingTimeMin = Math.ceil(totalWords / 250);

  const chapters = nodes.filter((n) => n.node_type === 'chapter' && !n.archived_at);
  const scenes = nodes.filter((n) => n.node_type === 'scene' && !n.archived_at);
  const avgChapterWords = chapters.length > 0 ? Math.round(totalWords / chapters.length) : 0;
  const avgSceneWords = scenes.length > 0 ? Math.round(totalWords / scenes.length) : 0;

  return (
    <div className="flex-1 flex flex-col h-full bg-[var(--paper-bg)] overflow-y-auto">
      {/* Header */}
      <div className="border-b border-[var(--paper-border)] bg-[var(--paper-surface)] px-8 py-5">
        <h1 className="font-serif-novel text-2xl font-bold text-[var(--ink-primary)] tracking-tight">
          Manuscript Statistics
        </h1>
        <p className="text-xs text-[var(--ink-muted)] mt-1 max-w-xl">
          Breakdown of manuscript word counts, reading time, section lengths, and writing history.
        </p>
      </div>

      <div className="p-8 max-w-5xl space-y-6">
        {/* Metric Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-[var(--paper-surface)] border border-[var(--paper-border)] rounded-lg p-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-1.5">
              Total Words
            </div>
            <div className="font-mono tabular-nums text-2xl font-bold text-[var(--ink-primary)]">
              {totalWords.toLocaleString()}
            </div>
            <div className="text-[11px] text-[var(--ink-muted)] mt-0.5 font-mono tabular-nums">
              {percentComplete}% of {targetWords.toLocaleString()}
            </div>
          </div>

          <div className="bg-[var(--paper-surface)] border border-[var(--paper-border)] rounded-lg p-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-1.5">
              Reading Time
            </div>
            <div className="font-mono tabular-nums text-2xl font-bold text-[var(--ink-primary)]">
              {readingTimeMin >= 60
                ? `${Math.floor(readingTimeMin / 60)}h ${readingTimeMin % 60}m`
                : `${readingTimeMin} min`}
            </div>
            <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">
              At 250 words/min
            </div>
          </div>

          <div className="bg-[var(--paper-surface)] border border-[var(--paper-border)] rounded-lg p-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-1.5">
              Avg. Chapter
            </div>
            <div className="font-mono tabular-nums text-2xl font-bold text-[var(--ink-primary)]">
              {avgChapterWords.toLocaleString()}
            </div>
            <div className="text-[11px] text-[var(--ink-muted)] mt-0.5 font-mono tabular-nums">
              {chapters.length} chapter(s)
            </div>
          </div>

          <div className="bg-[var(--paper-surface)] border border-[var(--paper-border)] rounded-lg p-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-1.5">
              Avg. Scene
            </div>
            <div className="font-mono tabular-nums text-2xl font-bold text-[var(--ink-primary)]">
              {avgSceneWords.toLocaleString()}
            </div>
            <div className="text-[11px] text-[var(--ink-muted)] mt-0.5 font-mono tabular-nums">
              {scenes.length} scene(s)
            </div>
          </div>
        </div>

        {/* Story Universe Summary */}
        {summary && (
          <div className="bg-[var(--paper-surface)] border border-[var(--paper-border)] rounded-lg p-5 space-y-3.5">
            <h2 className="text-[11px] font-semibold text-[var(--ink-muted)] uppercase tracking-wider">
              Story Bible Overview
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 bg-[var(--paper-bg)] rounded-md border border-[var(--paper-border-subtle)]">
                <div className="font-mono tabular-nums text-xl font-bold text-[var(--ink-primary)]">
                  {summary.character_count}
                </div>
                <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">Characters</div>
              </div>

              <div className="p-3.5 bg-[var(--paper-bg)] rounded-md border border-[var(--paper-border-subtle)]">
                <div className="font-mono tabular-nums text-xl font-bold text-[var(--ink-primary)]">
                  {summary.location_count}
                </div>
                <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">Locations</div>
              </div>

              <div className="p-3.5 bg-[var(--paper-bg)] rounded-md border border-[var(--paper-border-subtle)]">
                <div className="font-mono tabular-nums text-xl font-bold text-[var(--ink-primary)]">
                  {summary.chapter_count + summary.scene_count}
                </div>
                <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">Sections &amp; Scenes</div>
              </div>

              <div className="p-3.5 bg-[var(--paper-bg)] rounded-md border border-[var(--paper-border-subtle)]">
                <div className="font-mono tabular-nums text-xl font-bold text-[var(--ink-primary)]">
                  {summary.note_count}
                </div>
                <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">Notebook Entries</div>
              </div>
            </div>
          </div>
        )}

        {/* Chapter-by-Chapter Breakdown Table */}
        <div className="bg-[var(--paper-surface)] border border-[var(--paper-border)] rounded-lg overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[var(--paper-border)] flex items-center justify-between">
            <h2 className="text-[11px] font-semibold text-[var(--ink-muted)] uppercase tracking-wider">
              Manuscript Breakdown
            </h2>
            <span className="text-xs text-[var(--ink-muted)] font-mono tabular-nums">
              {nodes.filter((n) => !n.archived_at).length} sections
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[var(--paper-desk)] border-b border-[var(--paper-border)] text-[var(--ink-muted)] font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="px-5 py-2.5">Section Title</th>
                  <th className="px-4 py-2.5">Type</th>
                  <th className="px-4 py-2.5">Status</th>
                  <th className="px-4 py-2.5 text-right">Words</th>
                  <th className="px-5 py-2.5 text-right">Share</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--paper-border-subtle)]">
                {nodes.filter((n) => !n.archived_at).length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-5 py-8 text-center text-[var(--ink-muted)]">
                      No manuscript chapters or scenes created yet.
                    </td>
                  </tr>
                ) : (
                  nodes
                    .filter((n) => !n.archived_at)
                    .map((node) => {
                      const share =
                        totalWords > 0 ? ((node.word_count / totalWords) * 100).toFixed(1) : '0.0';
                      return (
                        <tr
                          key={node.id}
                          className="hover:bg-[var(--paper-desk-hover)] transition-colors"
                        >
                          <td className="px-5 py-2.5 font-medium text-[var(--ink-primary)]">
                            <span className="truncate block max-w-xs">{node.title}</span>
                          </td>
                          <td className="px-4 py-2.5 uppercase font-mono text-[10px] text-[var(--ink-muted)]">
                            {node.node_type}
                          </td>
                          <td className="px-4 py-2.5">
                            <span
                              className={`text-[10px] font-mono px-2 py-0.5 rounded capitalize ${
                                node.status === 'complete'
                                  ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                                  : node.status === 'in-progress'
                                  ? 'bg-[var(--amber-soft)] text-[var(--amber-accent)]'
                                  : 'bg-[var(--paper-desk)] text-[var(--ink-muted)]'
                              }`}
                            >
                              {node.status}
                            </span>
                          </td>
                          <td className="px-4 py-2.5 font-mono tabular-nums text-right text-[var(--ink-primary)]">
                            {node.word_count.toLocaleString()}
                          </td>
                          <td className="px-5 py-2.5 font-mono tabular-nums text-right text-[var(--ink-muted)]">
                            {share}%
                          </td>
                        </tr>
                      );
                    })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Writing Sessions History */}
        <div className="bg-[var(--paper-surface)] border border-[var(--paper-border)] rounded-lg p-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <h2 className="text-[11px] font-semibold text-[var(--ink-muted)] uppercase tracking-wider">
              Recent Writing Sessions
            </h2>
            <span className="text-xs text-[var(--ink-muted)] font-mono tabular-nums">
              {sessions.length} sessions
              {sessionStats && ` · Today: ${sessionStats.today_words.toLocaleString()} words`}
            </span>
          </div>

          {sessions.length === 0 ? (
            <p className="text-xs text-[var(--ink-muted)] text-center py-6">
              No recorded writing sessions yet. Open any manuscript chapter to begin your first session.
            </p>
          ) : (
            <div className="divide-y divide-[var(--paper-border-subtle)] border border-[var(--paper-border-subtle)] rounded-md bg-[var(--paper-bg)]">
              {sessions.map((sess) => {
                const date = new Date(sess.started_at);
                const durationMin = Math.round(sess.duration_seconds / 60);
                return (
                  <div
                    key={sess.id}
                    className="px-4 py-2.5 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-medium text-[var(--ink-primary)] font-mono tabular-nums">
                        {sess.words_written.toLocaleString()} words
                      </div>
                      <div className="text-[11px] text-[var(--ink-muted)]">
                        {date.toLocaleDateString()} at{' '}
                        {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                    <div className="text-right font-mono tabular-nums text-[11px] text-[var(--ink-muted)]">
                      {durationMin} min
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
