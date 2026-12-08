import { useEffect, useState } from 'react';
import { PSP_EMAIL } from '../data/content';
import { UPCOMING_PROGRAMMES } from '../data/programmes';
import type { Language, LocaleContent, ModalState } from '../types';

interface InfoModalProps {
  modal: ModalState;
  dict: LocaleContent;
  currentLang: Language;
  onClose: () => void;
}

export function InfoModal({ modal, dict, currentLang, onClose }: InfoModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [modal, dict]);

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(PSP_EMAIL).catch(() => {
        const tempInput = document.createElement('input');
        tempInput.value = PSP_EMAIL;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      });
    } else {
      const tempInput = document.createElement('input');
      tempInput.value = PSP_EMAIL;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
    }
    setCopied(true);
  };

  let title = '';
  if (modal) {
    switch (modal.type) {
      case 'contact':
        title = dict.contactHeading;
        break;
      case 'privacy':
        title = dict.privacyTitle;
        break;
      case 'programmes':
        title = dict.programmesTitle;
        break;
      case 'note':
        title = modal.title;
        break;
    }
  }

  const isProgrammesModal = modal?.type === 'programmes';

  return (
    <div
      className={`modal-card${isProgrammesModal ? ' modal-card--programmes' : ''}${modal ? ' open' : ''}`}
      id="infoModal"
      role="dialog"
      aria-modal="true"
      aria-hidden={!modal}
    >
      <div className="modal-top">
        <h2 className="modal-title" id="modalTitle">
          {title}
        </h2>
        <button
          type="button"
          className="close-btn"
          id="closeModalBtn"
          aria-label="Close modal"
          onClick={onClose}
        >
          ×
        </button>
      </div>

      <div className="modal-body" id="modalBody">
        {modal?.type === 'contact' && (
          <>
            <p>{dict.contactText}</p>
            <div className="contact-email-box">
              <span id="pspEmailText">{PSP_EMAIL}</span>
              <button
                type="button"
                className="copy-btn"
                id="copyEmailBtn"
                onClick={handleCopyEmail}
              >
                {copied ? dict.copiedLabel : dict.copyLabel}
              </button>
            </div>
          </>
        )}

        {modal?.type === 'privacy' && <p>{dict.privacyBody}</p>}

        {modal?.type === 'programmes' &&
          (UPCOMING_PROGRAMMES.length > 0 ? (
            <div className="event-cards-stack">
              {UPCOMING_PROGRAMMES.map((programme) => (
                <article className="event-card" key={programme.id} lang="en">
                  <div className="event-location">{programme.locationHeader}</div>

                  {programme.sessions.map((session, idx) => (
                    <div key={`${programme.id}-session-${idx}`} className="event-session-wrap">
                      {idx > 0 && <hr className="event-divider" />}
                      <div className="event-block">
                        <div className="event-date">{session.date}</div>
                        <div className="event-activity">{session.activity}</div>
                        {session.bookTitle && (
                          <div className="event-book-title">{session.bookTitle}</div>
                        )}
                        {session.secondaryTitle && (
                          <div className="event-secondary-title" lang="ru">
                            {session.secondaryTitle}
                          </div>
                        )}
                        {session.facilitator && (
                          <div className="event-facilitator">{session.facilitator}</div>
                        )}
                      </div>
                    </div>
                  ))}

                  {programme.contact && (
                    <div className="event-contact-box">
                      <div className="event-contact-heading">{programme.contact.heading}</div>
                      <div className="event-contact-name">{programme.contact.name}</div>
                      {programme.contact.email && (
                        <div>
                          <a
                            href={`mailto:${programme.contact.email}`}
                            className="event-contact-link"
                          >
                            {programme.contact.email}
                          </a>
                        </div>
                      )}
                      {programme.contact.phone && (
                        <div>
                          <a
                            href={programme.contact.phoneHref ?? `tel:${programme.contact.phone.replace(/\s+/g, '')}`}
                            className="event-contact-link"
                          >
                            {programme.contact.phone}
                          </a>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <p>{dict.programmesBody}</p>
          ))}

        {modal?.type === 'note' && <p>{modal.text}</p>}
      </div>
    </div>
  );
}
