import React from 'react';
import {
  Home,
  BookOpen,
  Users,
  MapPin,
  Globe,
  Clock,
  StickyNote,
  Paperclip,
  Trash2,
  Settings,
  FolderOpen,
  Target,
  BarChart2,
} from 'lucide-react';
import { useProject } from '../../context/ProjectContext';

export const ACTIVE_NAV_TABS = [
  'overview',
  'manuscript',
  'characters',
  'locations',
  'worldbuilding',
  'timeline',
  'notes',
  'references',
  'goals',
  'statistics',
  'trash',
  'settings',
] as const;

export type ActiveNavTab = (typeof ACTIVE_NAV_TABS)[number];

interface SidebarProps {
  activeTab: ActiveNavTab;
  onSelectTab: (tab: ActiveNavTab) => void;
  onOpenProjects: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  onOpenProjects,
}) => {
  const { currentProject } = useProject();

  const navItems: Array<{ id: string; label: string; icon: React.ElementType; badge?: string }> = [
    { id: 'overview', label: 'Project Desk', icon: Home },
    { id: 'manuscript', label: 'Manuscript', icon: BookOpen },
    { id: 'characters', label: 'Characters', icon: Users },
    { id: 'locations', label: 'Locations', icon: MapPin },
    { id: 'worldbuilding', label: 'Worldbuilding', icon: Globe },
    { id: 'timeline', label: 'Timeline', icon: Clock },
    { id: 'notes', label: 'Notes', icon: StickyNote },
    { id: 'references', label: 'Research & Files', icon: Paperclip },
    { id: 'goals', label: 'Writing Goals', icon: Target },
    { id: 'statistics', label: 'Statistics', icon: BarChart2 },
  ];

  return (
    <aside
      aria-label="Workspace sidebar"
      className="w-56 border-r border-[var(--paper-border)] bg-[var(--paper-desk)] flex flex-col justify-between select-none shrink-0 transition-colors"
    >
      {/* Top Nav Items */}
      <div className="p-2.5 space-y-1 overflow-y-auto">
        <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-[var(--ink-muted)] truncate">
          {currentProject?.title || 'No Project'}
        </div>

        <nav aria-label="Primary navigation" className="space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id as ActiveNavTab)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-[13px] transition-colors ${
                  isActive
                    ? 'bg-[var(--paper-surface)] text-[var(--ink-primary)] font-medium border border-[var(--paper-border)]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--paper-desk-hover)] hover:text-[var(--ink-primary)] border border-transparent'
                }`}
              >
                <div className="flex items-center space-x-2.5 min-w-0">
                  <Icon
                    aria-hidden="true"
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isActive ? 'text-[var(--amber-accent)]' : 'text-[var(--ink-muted)]'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-[var(--paper-surface)] border border-[var(--paper-border)] text-[var(--ink-muted)]">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Nav Items */}
      <nav aria-label="Workspace utilities" className="p-2.5 border-t border-[var(--paper-border)] space-y-0.5">
        <button
          onClick={onOpenProjects}
          className="w-full flex items-center space-x-2.5 px-2.5 py-1.5 rounded-md text-[13px] text-[var(--ink-secondary)] hover:bg-[var(--paper-desk-hover)] hover:text-[var(--ink-primary)] transition-colors"
        >
          <FolderOpen aria-hidden="true" className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
          <span>All Projects</span>
        </button>

        <button
          onClick={() => onSelectTab('trash')}
          aria-current={activeTab === 'trash' ? 'page' : undefined}
          className={`w-full flex items-center space-x-2.5 px-2.5 py-1.5 rounded-md text-[13px] transition-colors ${
            activeTab === 'trash'
              ? 'bg-[var(--paper-surface)] text-[var(--ink-primary)] font-medium border border-[var(--paper-border)]'
              : 'text-[var(--ink-secondary)] hover:bg-[var(--paper-desk-hover)] hover:text-[var(--ink-primary)] border border-transparent'
          }`}
        >
          <Trash2 aria-hidden="true" className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
          <span>Trash</span>
        </button>

        <button
          onClick={() => onSelectTab('settings')}
          aria-current={activeTab === 'settings' ? 'page' : undefined}
          className={`w-full flex items-center space-x-2.5 px-2.5 py-1.5 rounded-md text-[13px] transition-colors ${
            activeTab === 'settings'
              ? 'bg-[var(--paper-surface)] text-[var(--ink-primary)] font-medium border border-[var(--paper-border)]'
              : 'text-[var(--ink-secondary)] hover:bg-[var(--paper-desk-hover)] hover:text-[var(--ink-primary)] border border-transparent'
          }`}
        >
          <Settings aria-hidden="true" className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
          <span>Preferences</span>
        </button>
      </nav>
    </aside>
  );
};
