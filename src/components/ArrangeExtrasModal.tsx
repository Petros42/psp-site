import { useEffect, useMemo, useRef, useState } from 'react';
import type { LibraryItem, LibraryItemKind } from '../data/library';
import type { Language } from '../types';

interface ArrangeExtrasModalProps {
  open: boolean;
  currentLang: Language;
  pdfs: LibraryItem[];
  videos: LibraryItem[];
  hasChanges: boolean;
  onMoveItem: (kind: LibraryItemKind, fromIndex: number, toIndex: number) => void;
  onResetOrder: () => void;
  onPreviewKind: (kind: LibraryItemKind) => void;
  onClose: () => void;
}

const UI_COPY: Record<
  Language,
  {
    title: string;
    subtitle: string;
    textsTab: string;
    videosTab: string;
    moveUp: string;
    moveDown: string;
    reset: string;
    preview: string;
    copyOrder: string;
    copied: string;
    copyHint: string;
    allLanguages: string;
    manualCopyLabel: string;
  }
> = {
  en: {
    title: 'Arrange Extras Order',
    subtitle: 'Move items up or down, preview live, then copy the order to paste directly into AI Studio chat.',
    textsTab: 'Texts / PDFs',
    videosTab: 'Videos',
    moveUp: 'Move up',
    moveDown: 'Move down',
    reset: 'Reset',
    preview: 'Preview window',
    copyOrder: 'Copy order',
    copied: 'Copied — paste in chat',
    copyHint: 'Copied text already includes instructions — just paste into AI Studio chat and press Enter.',
    allLanguages: 'EN · ΕΛ · RU',
    manualCopyLabel: 'Select and copy the text below to paste into AI Studio chat:',
  },
  el: {
    title: 'Σειρά Εμφάνισης Extras',
    subtitle: 'Μετακινήστε τους τίτλους πάνω ή κάτω, δείτε προεπισκόπηση και αντιγράψτε τη σειρά για επικόλληση στο AI Studio.',
    textsTab: 'Κείμενα / PDFs',
    videosTab: 'Βίντεο',
    moveUp: 'Μετακίνηση πάνω',
    moveDown: 'Μετακίνηση κάτω',
    reset: 'Επαναφορά',
    preview: 'Προεπισκόπηση',
    copyOrder: 'Αντιγραφή σειράς',
    copied: 'Αντιγράφηκε — επικολλήστε στο chat',
    copyHint: 'Το κείμενο περιλαμβάνει ήδη οδηγίες — απλώς κάντε επικόλληση στο AI Studio και πατήστε Enter.',
    allLanguages: 'EN · ΕΛ · RU',
    manualCopyLabel: 'Επιλέξτε και αντιγράψτε το παρακάτω κείμενο για το AI Studio:',
  },
  ru: {
    title: 'Порядок материалов Extras',
    subtitle: 'Перемещайте пункты вверх или вниз, смотрите предпросмотр и скопируйте порядок для вставки в чат AI Studio.',
    textsTab: 'Тексты / PDFs',
    videosTab: 'Видео',
    moveUp: 'Переместить вверх',
    moveDown: 'Переместить вниз',
    reset: 'Сбросить',
    preview: 'Предпросмотр',
    copyOrder: 'Копировать порядок',
    copied: 'Скопировано — вставьте в чат',
    copyHint: 'Скопированный текст уже содержит инструкцию — просто вставьте его в чат AI Studio и нажмите Enter.',
    allLanguages: 'EN · ΕΛ · RU',
    manualCopyLabel: 'Выделите и скопируйте текст ниже для вставки в чат AI Studio:',
  },
};

function formatLangScope(languages: Language[] | undefined, allLabel: string): string {
  if (!languages || languages.length === 0 || languages.length === 3) {
    return allLabel;
  }
  const map: Record<Language, string> = { en: 'EN', el: 'ΕΛ', ru: 'RU' };
  return languages.map((l) => map[l]).join(' · ');
}

function buildOrderPrompt(pdfs: LibraryItem[], videos: LibraryItem[]): string {
  const formatSection = (items: LibraryItem[]) =>
    items.map((item, idx) => `${idx + 1}. ${item.id} — ${item.title.en}`).join('\n');

  return [
    'Update the Extras order in src/data/library.ts to this exact sequence (keep all titles, subtitles, URLs, and language settings unchanged):',
    '',
    'Texts / PDFs:',
    formatSection(pdfs),
    '',
    'Videos:',
    formatSection(videos),
  ].join('\n');
}

async function copyTextReliably(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to execCommand inside restricted iframes
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function ArrangeExtrasModal({
  open,
  currentLang,
  pdfs,
  videos,
  hasChanges,
  onMoveItem,
  onResetOrder,
  onPreviewKind,
  onClose,
}: ArrangeExtrasModalProps) {
  const [activeTab, setActiveTab] = useState<LibraryItemKind>('video');
  const [copied, setCopied] = useState(false);
  const [showManualFallback, setShowManualFallback] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const labels = UI_COPY[currentLang];
  const activeItems = activeTab === 'pdf' ? pdfs : videos;
  const orderPrompt = useMemo(() => buildOrderPrompt(pdfs, videos), [pdfs, videos]);

  useEffect(() => {
    if (!open) {
      setCopied(false);
      setShowManualFallback(false);
      setDragIndex(null);
      setDragOverIndex(null);
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  if (!open) return null;

  const handleCopy = async () => {
    const ok = await copyTextReliably(orderPrompt);
    if (ok) {
      setShowManualFallback(false);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2600);
    } else {
      setShowManualFallback(true);
    }
  };

  return (
    <div
      className="arrange-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={labels.title}
      onClick={onClose}
    >
      <div className="arrange-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="arrange-modal-top">
          <div>
            <h2 className="arrange-modal-title">{labels.title}</h2>
            <p className="arrange-modal-subtitle">{labels.subtitle}</p>
          </div>
          <button
            type="button"
            className="close-btn"
            aria-label="Close arrange window"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="library-tabs arrange-tabs" role="tablist" aria-label={labels.title}>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'pdf'}
            className={`library-tab-btn${activeTab === 'pdf' ? ' active' : ''}`}
            onClick={() => {
              setActiveTab('pdf');
              setDragIndex(null);
              setDragOverIndex(null);
            }}
          >
            <span>{labels.textsTab}</span>
            <span className="library-tab-count tabular-nums">{pdfs.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'video'}
            className={`library-tab-btn${activeTab === 'video' ? ' active' : ''}`}
            onClick={() => {
              setActiveTab('video');
              setDragIndex(null);
              setDragOverIndex(null);
            }}
          >
            <span>{labels.videosTab}</span>
            <span className="library-tab-count tabular-nums">{videos.length}</span>
          </button>
        </div>

        <ul className="arrange-list">
          {activeItems.map((item, index) => {
            const displayTitle = item.title[currentLang] || item.title.en;
            const scopeText = formatLangScope(item.languages, labels.allLanguages);
            const isDragging = dragIndex === index;
            const isDragOver = dragOverIndex === index && dragIndex !== null && dragIndex !== index;

            return (
              <li
                key={item.id}
                draggable
                onDragStart={(e) => {
                  setDragIndex(index);
                  e.dataTransfer.effectAllowed = 'move';
                  e.dataTransfer.setData('text/plain', String(index));
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.dataTransfer.dropEffect = 'move';
                  if (dragOverIndex !== index) {
                    setDragOverIndex(index);
                  }
                }}
                onDragLeave={() => {
                  if (dragOverIndex === index) {
                    setDragOverIndex(null);
                  }
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  if (dragIndex !== null && dragIndex !== index) {
                    onMoveItem(activeTab, dragIndex, index);
                  }
                  setDragIndex(null);
                  setDragOverIndex(null);
                }}
                onDragEnd={() => {
                  setDragIndex(null);
                  setDragOverIndex(null);
                }}
                className={`arrange-row${isDragging ? ' is-dragging' : ''}${isDragOver ? ' is-drag-over' : ''}`}
              >
                <span className="arrange-drag-handle" aria-hidden="true" title="Drag to reorder">
                  ⋮⋮
                </span>
                <span className="arrange-index tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="arrange-row-copy">
                  <span className="arrange-row-title">{displayTitle}</span>
                  <span className="arrange-row-meta">{scopeText}</span>
                </div>
                <div className="arrange-row-controls">
                  <button
                    type="button"
                    className="arrange-move-btn"
                    aria-label={`${labels.moveUp}: ${displayTitle}`}
                    title={labels.moveUp}
                    disabled={index === 0}
                    onClick={() => onMoveItem(activeTab, index, index - 1)}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="arrange-move-btn"
                    aria-label={`${labels.moveDown}: ${displayTitle}`}
                    title={labels.moveDown}
                    disabled={index === activeItems.length - 1}
                    onClick={() => onMoveItem(activeTab, index, index + 1)}
                  >
                    ↓
                  </button>
                </div>
              </li>
            );
          })}
        </ul>

        {showManualFallback && (
          <div className="arrange-fallback-box">
            <label htmlFor="arrangeFallbackTextarea" className="arrange-fallback-label">
              {labels.manualCopyLabel}
            </label>
            <textarea
              id="arrangeFallbackTextarea"
              className="arrange-fallback-textarea"
              readOnly
              value={orderPrompt}
              onFocus={(e) => e.currentTarget.select()}
            />
          </div>
        )}

        <div className="arrange-modal-footer">
          <div className="arrange-footer-actions">
            <div className="arrange-footer-left">
              <button
                type="button"
                className="arrange-secondary-btn"
                disabled={!hasChanges}
                onClick={onResetOrder}
              >
                {labels.reset}
              </button>
              <button
                type="button"
                className="arrange-secondary-btn"
                onClick={() => onPreviewKind(activeTab)}
              >
                {labels.preview}
              </button>
            </div>
            <button
              type="button"
              className="arrange-primary-btn"
              onClick={handleCopy}
            >
              {copied ? labels.copied : labels.copyOrder}
            </button>
          </div>
          <p className="arrange-copy-hint">{labels.copyHint}</p>
        </div>
      </div>
    </div>
  );
}
