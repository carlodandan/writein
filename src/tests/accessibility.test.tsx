import { useState } from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { EditorToolbar } from '../components/editor/EditorToolbar';
import { EditorStatus } from '../components/editor/EditorStatus';
import { StatusBar } from '../components/layout/StatusBar';
import { ProjectProvider } from '../context/ProjectContext';
import { ThemeProvider, useTheme } from '../context/ThemeContext';
import { useAccessibleDialog } from '../hooks/useAccessibleDialog';
import { CharacterRelationshipMap } from '../components/story/characters/CharacterRelationshipMap';
import { EditorPreferencesPanel } from '../components/editor/EditorPreferencesPanel';
import { DEFAULT_EDITOR_PREFERENCES } from '../types/phase5';
import type { Character, CharacterRelationshipWithNames } from '../types/character';

function createMockEditor(activeMarks: Record<string, boolean> = {}) {
  const chainMock: any = new Proxy(
    {},
    {
      get: (_target, prop) => {
        if (prop === 'run') return vi.fn();
        return () => chainMock;
      },
    }
  );

  return {
    isActive: (name: any, attrs?: any) => {
      if (typeof name === 'string') {
        if (attrs?.level) return Boolean(activeMarks[`${name}:${attrs.level}`]);
        return Boolean(activeMarks[name]);
      }
      if (name?.textAlign) {
        return Boolean(activeMarks[`align:${name.textAlign}`]);
      }
      return false;
    },
    can: () => ({
      undo: () => true,
      redo: () => false,
    }),
    chain: () => chainMock,
  } as any;
}

describe('Accessibility Phase 1 — Foundation', () => {
  it('exposes toolbar role, accessible labels, and aria-pressed states in EditorToolbar', () => {
    const editor = createMockEditor({ bold: true, 'heading:1': true });
    render(
      <EditorToolbar
        editor={editor}
        onToggleFind={vi.fn()}
        isFindOpen={true}
        onToggleHistory={vi.fn()}
        onTogglePreferences={vi.fn()}
      />
    );

    const toolbar = screen.getByRole('toolbar', { name: 'Text formatting' });
    expect(toolbar).toBeDefined();

    const boldBtn = screen.getByRole('button', { name: 'Bold' });
    expect(boldBtn.getAttribute('aria-pressed')).toBe('true');

    const italicBtn = screen.getByRole('button', { name: 'Italic' });
    expect(italicBtn.getAttribute('aria-pressed')).toBe('false');

    const h1Btn = screen.getByRole('button', { name: 'Chapter Title (Heading 1)' });
    expect(h1Btn.getAttribute('aria-pressed')).toBe('true');

    const findBtn = screen.getByRole('button', { name: 'Find and Replace' });
    expect(findBtn.getAttribute('aria-pressed')).toBe('true');

    expect(screen.getByRole('button', { name: 'Undo' })).toBeDefined();
    expect(screen.getByRole('button', { name: 'Redo' }).hasAttribute('disabled')).toBe(true);
  });

  it('announces save states via polite live status and errors via assertive alert in EditorStatus', () => {
    const { rerender } = render(
      <EditorStatus
        saveStatus="saved"
        lastSavedTime={null}
        wordCount={250}
        characterCount={1400}
      />
    );

    const status = screen.getByRole('status');
    expect(status.getAttribute('aria-live')).toBe('polite');
    expect(status.textContent).toContain('Saved locally');

    rerender(
      <EditorStatus
        saveStatus="error"
        lastSavedTime={null}
        wordCount={250}
        characterCount={1400}
      />
    );

    const alert = screen.getByRole('alert');
    expect(alert.getAttribute('aria-live')).toBe('assertive');
    expect(alert.textContent).toContain('Autosave failed');
  });

  it('renders accessible status landmark in StatusBar', () => {
    render(
      <ProjectProvider>
        <StatusBar isDistractionFree={false} onExitDistractionFree={vi.fn()} />
      </ProjectProvider>
    );

    const footer = screen.getByRole('contentinfo', { name: 'Application status bar' });
    expect(footer).toBeDefined();
    expect(screen.getByRole('status')).toBeDefined();
  });
});

function TestModalHost() {
  const [open, setOpen] = useState(false);
  const { dialogProps, titleId } = useAccessibleDialog({
    isOpen: open,
    onClose: () => setOpen(false),
  });

  return (
    <div>
      <button type="button" onClick={() => setOpen(true)}>
        Launch Modal
      </button>
      {open && (
        <div {...dialogProps}>
          <h2 id={titleId}>Test Accessible Dialog</h2>
          <button type="button">First Action</button>
          <button type="button" onClick={() => setOpen(false)}>
            Close Dialog
          </button>
        </div>
      )}
    </div>
  );
}

describe('Accessibility Phase 2 — Keyboard & Screen Reader Parity', () => {
  it('traps focus, closes on Escape, and restores focus to trigger via useAccessibleDialog', () => {
    render(<TestModalHost />);
    const trigger = screen.getByRole('button', { name: 'Launch Modal' });
    trigger.focus();
    fireEvent.click(trigger);

    const dialog = screen.getByRole('dialog', { name: 'Test Accessible Dialog' });
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(document.activeElement).toBe(dialog);

    const first = screen.getByRole('button', { name: 'First Action' });
    const last = screen.getByRole('button', { name: 'Close Dialog' });

    fireEvent.keyDown(document, { key: 'Shift' });
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(last);

    fireEvent.keyDown(document, { key: 'Tab' });
    expect(document.activeElement).toBe(first);

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('supports keyboard activation and accessible List View in CharacterRelationshipMap', () => {
    const characters: Character[] = [
      {
        id: 'c1',
        project_id: 'p1',
        name: 'Vance Marlowe',
        nickname: null,
        role: 'protagonist',
        age: null,
        appearance: null,
        personality: null,
        background: null,
        motivations: null,
        fears: null,
        goals: null,
        notes: null,
        avatar_path: null,
        custom_fields_json: null,
        description: null,
        tags: null,
        created_at: '2026-01-01',
        updated_at: '2026-01-01',
      },
      {
        id: 'c2',
        project_id: 'p1',
        name: 'Lord Blackwood',
        nickname: null,
        role: 'antagonist',
        age: null,
        appearance: null,
        personality: null,
        background: null,
        motivations: null,
        fears: null,
        goals: null,
        notes: null,
        avatar_path: null,
        custom_fields_json: null,
        description: null,
        tags: null,
        created_at: '2026-01-01',
        updated_at: '2026-01-01',
      },
    ];
    const relationships: CharacterRelationshipWithNames[] = [
      {
        id: 'r1',
        project_id: 'p1',
        character_a_id: 'c1',
        character_b_id: 'c2',
        character_a_name: 'Vance Marlowe',
        character_b_name: 'Lord Blackwood',
        relation_type: 'Rival',
        description: 'Harbor feud',
        created_at: '2026-01-01',
      },
    ];

    const onSelectCharacter = vi.fn();
    const onEditRelationship = vi.fn();

    render(
      <CharacterRelationshipMap
        characters={characters}
        relationships={relationships}
        projectId="p1"
        onSelectCharacter={onSelectCharacter}
        onEditRelationship={onEditRelationship}
        onDeleteRelationship={vi.fn()}
        onOpenNewRelationshipModal={vi.fn()}
        onOpenNewCharacterModal={vi.fn()}
      />
    );

    // Keyboard Enter on SVG node selects character
    const vanceNode = screen.getByRole('button', { name: /^Vance Marlowe, protagonist/i });
    fireEvent.keyDown(vanceNode, { key: 'Enter' });
    expect(onSelectCharacter).toHaveBeenCalledWith(characters[0]);

    // Switch to accessible List View table
    const listToggle = screen.getByRole('button', { name: 'List View' });
    fireEvent.click(listToggle);

    expect(screen.getByRole('table')).toBeDefined();
    expect(screen.getByText('Harbor feud')).toBeDefined();

    const editBtn = screen.getByRole('button', { name: 'Edit' });
    fireEvent.click(editBtn);
    expect(onEditRelationship).toHaveBeenCalledWith(relationships[0]);
  });
});

function HighContrastToggleProbe() {
  const { highContrast, setHighContrast } = useTheme();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={highContrast}
      onClick={() => setHighContrast(!highContrast)}
    >
      Toggle High Contrast
    </button>
  );
}

describe('Accessibility Phase 3 — Writer Accessibility Preferences', () => {
  it('toggles high-contrast class on documentElement and persists preference', () => {
    localStorage.removeItem('writein_high_contrast');
    document.documentElement.classList.remove('high-contrast');

    render(
      <ThemeProvider>
        <HighContrastToggleProbe />
      </ThemeProvider>
    );

    const toggle = screen.getByRole('switch', { name: 'Toggle High Contrast' });
    expect(toggle.getAttribute('aria-checked')).toBe('false');
    expect(document.documentElement.classList.contains('high-contrast')).toBe(false);

    fireEvent.click(toggle);
    expect(toggle.getAttribute('aria-checked')).toBe('true');
    expect(document.documentElement.classList.contains('high-contrast')).toBe(true);
    expect(localStorage.getItem('writein_high_contrast')).toBe('true');

    fireEvent.click(toggle);
    expect(document.documentElement.classList.contains('high-contrast')).toBe(false);
  });

  it('exposes Dyslexia-Friendly Reading Mode toggle in EditorPreferencesPanel', () => {
    const onUpdate = vi.fn();
    render(
      <EditorPreferencesPanel
        isOpen={true}
        onClose={vi.fn()}
        preferences={{ ...DEFAULT_EDITOR_PREFERENCES, dyslexiaFriendly: false }}
        onUpdatePreference={onUpdate}
        onResetPreferences={vi.fn()}
      />
    );

    const dialog = screen.getByRole('dialog', { name: 'Editor Preferences' });
    expect(dialog.getAttribute('aria-modal')).toBe('true');

    const dyslexiaCheckbox = screen.getByRole('checkbox', {
      name: 'Dyslexia-Friendly Reading Mode',
    });
    fireEvent.click(dyslexiaCheckbox);
    expect(onUpdate).toHaveBeenCalledWith('dyslexiaFriendly', true);
  });

  it('exposes accessible Read Aloud toggle button in EditorToolbar', () => {
    const onToggleReadAloud = vi.fn();
    const editor = createMockEditor();
    const { rerender } = render(
      <EditorToolbar
        editor={editor}
        onToggleFind={vi.fn()}
        isFindOpen={false}
        onToggleReadAloud={onToggleReadAloud}
        isReadingAloud={false}
      />
    );

    const readBtn = screen.getByRole('button', { name: 'Read Aloud' });
    expect(readBtn.getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(readBtn);
    expect(onToggleReadAloud).toHaveBeenCalledTimes(1);

    rerender(
      <EditorToolbar
        editor={editor}
        onToggleFind={vi.fn()}
        isFindOpen={false}
        onToggleReadAloud={onToggleReadAloud}
        isReadingAloud={true}
      />
    );
    const stopBtn = screen.getByRole('button', { name: 'Stop Reading Aloud' });
    expect(stopBtn.getAttribute('aria-pressed')).toBe('true');
  });
});
