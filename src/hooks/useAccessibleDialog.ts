import { useEffect, useId, useRef } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

interface UseAccessibleDialogOptions {
  isOpen: boolean;
  onClose: () => void;
  /** Optional ref to focus first when opened instead of the dialog container. */
  initialFocusRef?: React.RefObject<HTMLElement | null>;
}

/**
 * Provides WCAG 2.1/2.2 modal dialog keyboard semantics:
 * - Moves focus inside the dialog when opened and restores focus to the trigger on close
 * - Traps Tab and Shift+Tab inside focusable descendants
 * - Dismisses the dialog on Escape
 */
export function useAccessibleDialog({
  isOpen,
  onClose,
  initialFocusRef,
}: UseAccessibleDialogOptions) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Focus dialog (or initial focus element) on open, restore focus on close
  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement;
    const focusTarget = initialFocusRef?.current || dialogRef.current;
    focusTarget?.focus();

    return () => {
      if (previouslyFocused instanceof HTMLElement && previouslyFocused.isConnected) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, initialFocusRef]);

  // Escape dismissal and bidirectional Tab focus trap
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onCloseRef.current();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => {
          if (el.closest('[hidden], [aria-hidden="true"]')) return false;
          const style = window.getComputedStyle(el);
          return style.display !== 'none' && style.visibility !== 'hidden';
        });

        if (focusables.length === 0) {
          e.preventDefault();
          dialogRef.current.focus();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (e.shiftKey) {
          if (active === first || active === dialogRef.current || !dialogRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (active === last || !dialogRef.current.contains(active)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return {
    dialogRef,
    titleId,
    dialogProps: {
      ref: dialogRef,
      role: 'dialog' as const,
      'aria-modal': true,
      'aria-labelledby': titleId,
      tabIndex: -1,
    },
  };
}
