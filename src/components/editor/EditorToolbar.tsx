import React from 'react';
import type { Editor } from '@tiptap/react';
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  Heading1,
  Heading2,
  Heading3,
  Quote,
  List,
  ListOrdered,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Minus,
  Undo,
  Redo,
  Search,
  History,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from 'lucide-react';

interface EditorToolbarProps {
  editor: Editor | null;
  onToggleFind: () => void;
  isFindOpen: boolean;
  onToggleHistory?: () => void;
  onTogglePreferences?: () => void;
  onToggleReadAloud?: () => void;
  isReadingAloud?: boolean;
}

export const EditorToolbar: React.FC<EditorToolbarProps> = ({
  editor,
  onToggleFind,
  isFindOpen,
  onToggleHistory,
  onTogglePreferences,
  onToggleReadAloud,
  isReadingAloud = false,
}) => {
  if (!editor) return null;

  const btnClass = (isActive: boolean, disabled: boolean = false) =>
    `p-1.5 rounded transition-colors ${
      disabled
        ? 'opacity-30 cursor-not-allowed text-[var(--ink-muted)]'
        : isActive
        ? 'bg-[var(--paper-desk)] text-[var(--amber-accent)] font-semibold shadow-xs'
        : 'text-[var(--ink-secondary)] hover:bg-[var(--paper-desk-hover)] hover:text-[var(--ink-primary)]'
    }`;

  const divider = (
    <div
      role="separator"
      aria-orientation="vertical"
      className="w-[1px] h-4 bg-[var(--paper-border)] mx-1 self-center"
    />
  );

  const isH1 = editor.isActive('heading', { level: 1 });
  const isH2 = editor.isActive('heading', { level: 2 });
  const isH3 = editor.isActive('heading', { level: 3 });
  const isBold = editor.isActive('bold');
  const isItalic = editor.isActive('italic');
  const isUnderline = editor.isActive('underline');
  const isStrike = editor.isActive('strike');
  const isBlockquote = editor.isActive('blockquote');
  const isBulletList = editor.isActive('bulletList');
  const isOrderedList = editor.isActive('orderedList');
  const isAlignLeft = editor.isActive({ textAlign: 'left' });
  const isAlignCenter = editor.isActive({ textAlign: 'center' });
  const isAlignRight = editor.isActive({ textAlign: 'right' });
  const isAlignJustify = editor.isActive({ textAlign: 'justify' });

  return (
    <div
      role="toolbar"
      aria-label="Text formatting"
      className="h-10 border-b border-[var(--paper-border)] bg-[var(--paper-surface)] flex items-center px-3 gap-0.5 select-none overflow-x-auto shrink-0 transition-colors"
    >
      {/* Headings */}
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        className={btnClass(isH1)}
        title="Chapter Title (H1)"
        aria-label="Chapter Title (Heading 1)"
        aria-pressed={isH1}
      >
        <Heading1 aria-hidden="true" className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className={btnClass(isH2)}
        title="Section Title (H2)"
        aria-label="Section Title (Heading 2)"
        aria-pressed={isH2}
      >
        <Heading2 aria-hidden="true" className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        className={btnClass(isH3)}
        title="Subhead (H3)"
        aria-label="Subhead (Heading 3)"
        aria-pressed={isH3}
      >
        <Heading3 aria-hidden="true" className="w-4 h-4" />
      </button>

      {divider}

      {/* Inline Formatting */}
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={btnClass(isBold)}
        title="Bold (Ctrl+B)"
        aria-label="Bold"
        aria-pressed={isBold}
      >
        <Bold aria-hidden="true" className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={btnClass(isItalic)}
        title="Italic (Ctrl+I)"
        aria-label="Italic"
        aria-pressed={isItalic}
      >
        <Italic aria-hidden="true" className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        className={btnClass(isUnderline)}
        title="Underline (Ctrl+U)"
        aria-label="Underline"
        aria-pressed={isUnderline}
      >
        <UnderlineIcon aria-hidden="true" className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().toggleStrike().run()}
        className={btnClass(isStrike)}
        title="Strikethrough"
        aria-label="Strikethrough"
        aria-pressed={isStrike}
      >
        <Strikethrough aria-hidden="true" className="w-4 h-4" />
      </button>

      {divider}

      {/* Block Formats */}
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        className={btnClass(isBlockquote)}
        title="Blockquote (> space)"
        aria-label="Blockquote"
        aria-pressed={isBlockquote}
      >
        <Quote aria-hidden="true" className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={btnClass(isBulletList)}
        title="Bullet List (- space)"
        aria-label="Bullet List"
        aria-pressed={isBulletList}
      >
        <List aria-hidden="true" className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={btnClass(isOrderedList)}
        title="Numbered List (1. space)"
        aria-label="Numbered List"
        aria-pressed={isOrderedList}
      >
        <ListOrdered aria-hidden="true" className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().setHorizontalRule().run()}
        className={btnClass(false)}
        title="Scene Break / Horizontal Rule (---)"
        aria-label="Insert Scene Break"
      >
        <Minus aria-hidden="true" className="w-4 h-4" />
      </button>

      {divider}

      {/* Alignment */}
      <button
        type="button"
        onClick={() => editor.chain().focus().setTextAlign('left').run()}
        className={btnClass(isAlignLeft)}
        title="Align Left"
        aria-label="Align Left"
        aria-pressed={isAlignLeft}
      >
        <AlignLeft aria-hidden="true" className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().setTextAlign('center').run()}
        className={btnClass(isAlignCenter)}
        title="Align Center"
        aria-label="Align Center"
        aria-pressed={isAlignCenter}
      >
        <AlignCenter aria-hidden="true" className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().setTextAlign('right').run()}
        className={btnClass(isAlignRight)}
        title="Align Right"
        aria-label="Align Right"
        aria-pressed={isAlignRight}
      >
        <AlignRight aria-hidden="true" className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().setTextAlign('justify').run()}
        className={btnClass(isAlignJustify)}
        title="Justify"
        aria-label="Justify"
        aria-pressed={isAlignJustify}
      >
        <AlignJustify aria-hidden="true" className="w-4 h-4" />
      </button>

      {divider}

      {/* Undo / Redo */}
      <button
        type="button"
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editor.can().undo()}
        className={btnClass(false, !editor.can().undo())}
        title="Undo (Ctrl+Z)"
        aria-label="Undo"
      >
        <Undo aria-hidden="true" className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editor.can().redo()}
        className={btnClass(false, !editor.can().redo())}
        title="Redo (Ctrl+Y)"
        aria-label="Redo"
      >
        <Redo aria-hidden="true" className="w-4 h-4" />
      </button>

      {/* Find, Read Aloud, History & Preferences */}
      <div className="ml-auto flex items-center space-x-0.5">
        {onToggleReadAloud && (
          <button
            type="button"
            onClick={onToggleReadAloud}
            className={btnClass(isReadingAloud)}
            title={isReadingAloud ? 'Stop Reading Aloud' : 'Read Aloud (Proofread by Ear)'}
            aria-label={isReadingAloud ? 'Stop Reading Aloud' : 'Read Aloud'}
            aria-pressed={isReadingAloud}
          >
            {isReadingAloud ? (
              <VolumeX aria-hidden="true" className="w-4 h-4" />
            ) : (
              <Volume2 aria-hidden="true" className="w-4 h-4" />
            )}
          </button>
        )}

        {onToggleHistory && (
          <button
            type="button"
            onClick={onToggleHistory}
            className={btnClass(false)}
            title="Version History & Snapshots"
            aria-label="Version History and Snapshots"
          >
            <History aria-hidden="true" className="w-4 h-4" />
          </button>
        )}

        {onTogglePreferences && (
          <button
            type="button"
            onClick={onTogglePreferences}
            className={btnClass(false)}
            title="Editor Preferences (Fonts, Spacing)"
            aria-label="Editor Preferences"
          >
            <SlidersHorizontal aria-hidden="true" className="w-4 h-4" />
          </button>
        )}

        {divider}

        <button
          type="button"
          onClick={onToggleFind}
          className={btnClass(isFindOpen)}
          title="Find within document (Ctrl+F)"
          aria-label="Find and Replace"
          aria-pressed={isFindOpen}
        >
          <Search aria-hidden="true" className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
