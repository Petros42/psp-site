import type { LibraryItemKind } from '../data/library';

interface BottomBarProps {
  contactLabel: string;
  extrasPrefixLabel: string;
  extrasPdfsLabel: string;
  extrasVideosLabel: string;
  openExtrasKind: LibraryItemKind | null;
  privacyLabel: string;
  onOpenContact: () => void;
  onToggleExtras: (kind: LibraryItemKind) => void;
  onOpenPrivacy: () => void;
}

export function BottomBar({
  contactLabel,
  extrasPrefixLabel,
  extrasPdfsLabel,
  extrasVideosLabel,
  openExtrasKind,
  privacyLabel,
  onOpenContact,
  onToggleExtras,
  onOpenPrivacy,
}: BottomBarProps) {
  return (
    <footer className="bottom-bar">
      <div className="footer-left-group">
        <button
          type="button"
          className="footer-pill"
          id="contactBtn"
          onClick={onOpenContact}
        >
          {contactLabel}
        </button>

        <button
          type="button"
          className={`footer-pill footer-pill--stacked${openExtrasKind === 'pdf' ? ' active' : ''}`}
          id="extrasPdfsBtn"
          aria-expanded={openExtrasKind === 'pdf'}
          aria-controls="libraryPopover"
          onClick={() => onToggleExtras('pdf')}
        >
          <span className="footer-pill-kicker">{extrasPrefixLabel}</span>
          <span className="footer-pill-main">{extrasPdfsLabel}</span>
        </button>

        <button
          type="button"
          className={`footer-pill footer-pill--stacked${openExtrasKind === 'video' ? ' active' : ''}`}
          id="extrasVideosBtn"
          aria-expanded={openExtrasKind === 'video'}
          aria-controls="libraryPopover"
          onClick={() => onToggleExtras('video')}
        >
          <span className="footer-pill-kicker">{extrasPrefixLabel}</span>
          <span className="footer-pill-main">{extrasVideosLabel}</span>
        </button>
      </div>

      <div className="footer-right-group">
        <button
          type="button"
          className="footer-link"
          id="privacyBtn"
          onClick={onOpenPrivacy}
        >
          {privacyLabel}
        </button>
      </div>
    </footer>
  );
}
