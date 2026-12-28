import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { EditorToolbar } from '../components/editor/EditorToolbar';
import { EditorStatus } from '../components/editor/EditorStatus';
import { StatusBar } from '../components/layout/StatusBar';
import { ProjectProvider } from '../context/ProjectContext';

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
