import React, { useEffect, useState, useRef, useCallback } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import TextAlign from '@tiptap/extension-text-align';
import Placeholder from '@tiptap/extension-placeholder';
import { EditorToolbar } from './EditorToolbar';
import { EditorStatus } from './EditorStatus';
import { FindReplaceBar } from './FindReplaceBar';
import { VersionHistoryPanel } from './VersionHistoryPanel';
import { EditorPreferencesPanel } from './EditorPreferencesPanel';
import { useManuscript } from '../../context/ManuscriptContext';
import { useProject } from '../../context/ProjectContext';
import { useEditorPreferences } from '../../hooks/useEditorPreferences';
import { useWritingSession } from '../../hooks/useWritingSession';
import { useReadAloud } from '../../hooks/useReadAloud';
import { versionService } from '../../services/versionService';
import { countWordsAndCharacters } from '../../utils/wordCount';
import {
  sanitizePastedHTML,
  convertHtmlToPlainParagraphs,
  plainTextToHtml,
} from '../../utils/pasteSanitizer';
import { PenTool } from 'lucide-react';

interface EditorProps {
  isDistractionFree?: boolean;
}

export const Editor: React.FC<EditorProps> = ({ isDistractionFree = false }) => {
  const { currentProject } = useProject();
  const {
    activeNode,
    activeDocument,
    saveStatus,
    lastSavedTime,
    saveCurrentDocument,
    renameNode,
  } = useManuscript();

  const [isFindOpen, setIsFindOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);
  const [liveWordCount, setLiveWordCount] = useState(0);
  const [liveCharCount, setLiveCharCount] = useState(0);
  const [liveCharNoSpaces, setLiveCharNoSpaces] = useState(0);
  const [loadedDocumentNodeId, setLoadedDocumentNodeId] = useState<string | null>(null);

  const {
    preferences,
    updatePreference,
    resetPreferences,
    containerMaxWidth,
    fontFamilyClass,
    lineHeightClass,
    paragraphSpacingClass,
    dyslexiaClass,
  } = useEditorPreferences();

  const {
    isSupported: isReadAloudSupported,
    isSpeaking: isReadingAloud,
    toggleSpeak,
  } = useReadAloud(activeNode?.id);

  const { sessionWords } = useWritingSession({
    projectId: currentProject?.id,
    nodeId: activeNode?.id,
    currentWordCount: liveWordCount,
    isDocumentReady: loadedDocumentNodeId === activeNode?.id,
  });

  // Convenient page title editing
  const [titleInput, setTitleInput] = useState('');
  const [isEditingTitle, setIsEditingTitle] = useState(false);

  useEffect(() => {
    if (activeNode) {
      setTitleInput(activeNode.title);
      setIsEditingTitle(false);
    }
  }, [activeNode?.id, activeNode?.title]);

  const preferencesRef = useRef(preferences);
  preferencesRef.current = preferences;
  const isShiftPasteRef = useRef(false);
  const isDirtyRef = useRef(false);
  const loadedDocumentNodeIdRef = useRef<string | null>(null);

  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const editorRef = useRef<any>(null);

  const performSave = useCallback(
    (editorInstance: any, explicitNodeId?: string) => {
      if (!editorInstance) return;
      const targetNodeId = explicitNodeId || loadedDocumentNodeIdRef.current;
      if (!targetNodeId) return;

      // Only perform save if there are actual unsaved modifications
      if (!isDirtyRef.current) return;

      const json = JSON.stringify(editorInstance.getJSON());
      const text = editorInstance.getText();
      const counts = countWordsAndCharacters(text);

      setLiveWordCount(counts.words);
      setLiveCharCount(counts.characters);
      setLiveCharNoSpaces(counts.charactersNoSpaces);
      isDirtyRef.current = false;

      saveCurrentDocument(json, text, counts.words, counts.characters, targetNodeId);
    },
    [saveCurrentDocument]
  );

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Placeholder.configure({
        placeholder: 'The morning mist clung to the damp stones...',
      }),
    ],
    editorProps: {
      attributes: {
        class:
          'max-w-none focus:outline-hidden text-[var(--ink-primary)] flex-1 min-h-[500px]',
      },
      handlePaste(view, event) {
        const clipboardData = event.clipboardData;
        if (!clipboardData) return false;

        const forcePlainText = isShiftPasteRef.current;
        if (forcePlainText) {
          isShiftPasteRef.current = false;
        }

        const behavior = forcePlainText
          ? 'plain-text'
          : preferencesRef.current.pasteBehavior || 'match-style';

        if (behavior === 'plain-text') {
          const plain = clipboardData.getData('text/plain');
          const html = clipboardData.getData('text/html');

          if (plain) {
            event.preventDefault();
            if (!/[\r\n]/.test(plain)) {
              // Single-line paste inserts inline without breaking current paragraph
              view.dispatch(view.state.tr.insertText(plain));
            } else if (editorRef.current) {
              editorRef.current.commands.insertContent(plainTextToHtml(plain));
            } else {
              view.dispatch(view.state.tr.insertText(plain));
            }
            return true;
          }

          if (html && editorRef.current) {
            event.preventDefault();
            editorRef.current.commands.insertContent(convertHtmlToPlainParagraphs(html));
            return true;
          }
        }

        return false;
      },
      transformPastedHTML(html) {
        if (isShiftPasteRef.current) {
          isShiftPasteRef.current = false;
          return sanitizePastedHTML(html, 'plain-text');
        }
        const behavior = preferencesRef.current.pasteBehavior || 'match-style';
        return sanitizePastedHTML(html, behavior);
      },
    },
    onUpdate: ({ editor: ed }) => {
      isDirtyRef.current = true;
      const text = ed.getText();
      const counts = countWordsAndCharacters(text);
      setLiveWordCount(counts.words);
      setLiveCharCount(counts.characters);
      setLiveCharNoSpaces(counts.charactersNoSpaces);

      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      const currentNodeId = loadedDocumentNodeIdRef.current;
      debounceTimerRef.current = setTimeout(() => {
        performSave(ed, currentNodeId || undefined);
      }, 1000);
    },
  });

  editorRef.current = editor;

  // Sync content when switching to a different document/chapter
  useEffect(() => {
    if (!editor || !activeDocument) return;

    // Only load content when opening a different chapter or on initial mount
    if (loadedDocumentNodeId !== activeDocument.node_id) {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
      isDirtyRef.current = false;

      if (activeDocument.content_json) {
        try {
          const parsed = JSON.parse(activeDocument.content_json);
          editor.commands.setContent(parsed, { emitUpdate: false });
        } catch {
          editor.commands.setContent(activeDocument.content_text || '', { emitUpdate: false });
        }
      } else {
        editor.commands.setContent(activeDocument.content_text || '', { emitUpdate: false });
      }

      isDirtyRef.current = false;
      const counts = countWordsAndCharacters(activeDocument.content_text);
      setLiveWordCount(counts.words);
      setLiveCharCount(counts.characters);
      setLiveCharNoSpaces(counts.charactersNoSpaces);
      setLoadedDocumentNodeId(activeDocument.node_id);
      loadedDocumentNodeIdRef.current = activeDocument.node_id;
    }
  }, [editor, activeDocument, loadedDocumentNodeId]);

  // Unsaved content protection: flush pending save when switching chapters or on page unload
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current && editorRef.current && isDirtyRef.current) {
        clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
        performSave(editorRef.current, loadedDocumentNodeIdRef.current || undefined);
      }
    };
  }, [activeNode?.id, performSave]);

  useEffect(() => {
    const handleBeforeUnload = () => {
      if (debounceTimerRef.current && editorRef.current && isDirtyRef.current) {
        clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
        performSave(editorRef.current, loadedDocumentNodeIdRef.current || undefined);
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [performSave]);

  // Keyboard shortcuts listener: Ctrl+S, Ctrl+F, and Ctrl+Shift+V
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'v') {
        isShiftPasteRef.current = true;
        setTimeout(() => {
          isShiftPasteRef.current = false;
        }, 300);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        if (debounceTimerRef.current) {
          clearTimeout(debounceTimerRef.current);
          debounceTimerRef.current = null;
        }
        isDirtyRef.current = true;
        performSave(editorRef.current, loadedDocumentNodeIdRef.current || undefined);

        if (activeDocument && editorRef.current && activeNode) {
          const txt = editorRef.current.getText();
          if (txt.trim().length > 0) {
            versionService
              .createDocumentSnapshot(activeDocument.id, activeNode.id, txt, liveWordCount)
              .catch(() => {});
          }
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        setIsFindOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown, { capture: true });
    return () => window.removeEventListener('keydown', handleKeyDown, { capture: true });
  }, [performSave, activeDocument, activeNode, liveWordCount]);

  if (!activeNode) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 select-none text-[var(--ink-muted)]">
        <div className="text-center space-y-2">
          <PenTool className="w-8 h-8 mx-auto text-[var(--ink-muted)] opacity-40" />
          <p className="text-sm">Select a chapter or scene from the manuscript tree to start writing.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-[var(--paper-bg)] overflow-hidden">
      {/* Editor Toolbar (hidden in distraction-free mode if requested) */}
      {!isDistractionFree && (
        <EditorToolbar
          editor={editor}
          onToggleFind={() => setIsFindOpen(!isFindOpen)}
          isFindOpen={isFindOpen}
          onToggleHistory={() => setIsHistoryOpen(true)}
          onTogglePreferences={() => setIsPreferencesOpen(true)}
          onToggleReadAloud={
            isReadAloudSupported
              ? () => {
                  if (!editor) return;
                  const { from, to } = editor.state.selection;
                  const selected =
                    from !== to ? editor.state.doc.textBetween(from, to, ' ') : '';
                  toggleSpeak(selected || editor.getText());
                }
              : undefined
          }
          isReadingAloud={isReadingAloud}
        />
      )}

      {/* Find & Replace Bar */}
      <FindReplaceBar
        editor={editor}
        isOpen={isFindOpen}
        onClose={() => setIsFindOpen(false)}
      />

      {/* Writing Surface */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-8 sm:py-10">
        <div
          className={`mx-auto w-full bg-[var(--paper-surface)] border border-[var(--paper-border)] shadow-xs rounded-xl transition-all duration-200 min-h-full h-fit flex flex-col ${containerMaxWidth} ${fontFamilyClass} ${lineHeightClass} ${paragraphSpacingClass} ${dyslexiaClass} ${
            isDistractionFree
              ? 'p-12 sm:p-16 md:p-20 mb-8 sm:mb-12'
              : 'p-8 sm:p-12 md:p-14 mb-8 sm:mb-12'
          }`}
          style={{ fontSize: `${preferences.fontSize}px` }}
          onClick={(e) => {
            // Focus editor if user clicks on the blank paper area below text
            if (e.target === e.currentTarget && editor && !editor.isFocused) {
              editor.commands.focus();
            }
          }}
        >
          {/* Chapter / Scene Header */}
          <div className="mb-8 pb-4 border-b border-[var(--paper-border-subtle)]">
            <span className="text-[11px] uppercase tracking-widest font-mono text-[var(--ink-muted)] block mb-1">
              {activeNode.node_type}
            </span>
            {isEditingTitle ? (
              <input
                type="text"
                autoFocus
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                onBlur={async () => {
                  if (titleInput.trim() && titleInput.trim() !== activeNode.title) {
                    await renameNode(activeNode.id, titleInput.trim());
                  } else {
                    setTitleInput(activeNode.title);
                  }
                  setIsEditingTitle(false);
                }}
                onKeyDown={async (e) => {
                  if (e.key === 'Enter') {
                    if (titleInput.trim() && titleInput.trim() !== activeNode.title) {
                      await renameNode(activeNode.id, titleInput.trim());
                    } else {
                      setTitleInput(activeNode.title);
                    }
                    setIsEditingTitle(false);
                  } else if (e.key === 'Escape') {
                    setTitleInput(activeNode.title);
                    setIsEditingTitle(false);
                  }
                }}
                className="font-serif-novel text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink-primary)] bg-transparent border-b-2 border-[var(--amber-accent)] focus:outline-hidden w-full"
              />
            ) : (
              <h1
                onClick={() => setIsEditingTitle(true)}
                title="Click to edit title"
                className="font-serif-novel text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink-primary)] cursor-pointer hover:opacity-80 transition-opacity"
              >
                {activeNode.title}
              </h1>
            )}
            {activeNode.synopsis && (
              <p className="font-serif-novel text-sm text-[var(--ink-secondary)] italic mt-1.5">
                {activeNode.synopsis}
              </p>
            )}
          </div>

          {/* TipTap Rich Text Editor Surface */}
          <EditorContent editor={editor} className="flex-1 flex flex-col cursor-text" />
        </div>
      </div>

      {/* Editor Status Bar */}
      <EditorStatus
        saveStatus={saveStatus}
        lastSavedTime={lastSavedTime}
        wordCount={liveWordCount}
        characterCount={liveCharCount}
        characterCountNoSpaces={liveCharNoSpaces}
        sessionWords={sessionWords}
      />

      {/* Version History Panel */}
      <VersionHistoryPanel
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        documentId={activeDocument?.id}
        nodeId={activeNode?.id}
        currentText={editor?.getText() || ''}
        currentWordCount={liveWordCount}
        onRestore={(text) => {
          if (editor) {
            isDirtyRef.current = true;
            editor.commands.setContent(text, { emitUpdate: false });
            const counts = countWordsAndCharacters(text);
            setLiveWordCount(counts.words);
            setLiveCharCount(counts.characters);
            setLiveCharNoSpaces(counts.charactersNoSpaces);
            performSave(editor, loadedDocumentNodeIdRef.current || activeNode?.id);
          }
        }}
      />

      {/* Editor Preferences Panel */}
      <EditorPreferencesPanel
        isOpen={isPreferencesOpen}
        onClose={() => setIsPreferencesOpen(false)}
        preferences={preferences}
        onUpdatePreference={updatePreference}
        onResetPreferences={resetPreferences}
      />
    </div>
  );
};
