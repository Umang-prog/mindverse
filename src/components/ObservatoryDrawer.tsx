import { useEffect, useRef } from 'react';
import { Bookmark, Clock, Cpu, Home, X } from 'lucide-react';
import { ALL_DOMAINS } from '../data/knowledgeIndex';
import { LABS_CATALOG } from '../data/metadata';
import { t, UI_STRINGS } from '../i18n/uiStrings';
import { useAppStore } from '../state/useAppStore';
import type { QualityTier } from '../types/knowledge';

export function ObservatoryDrawer() {
  const {
    drawerOpen,
    setDrawerOpen,
    navigate,
    lang,
    bookmarks,
    recent,
    qualityTier,
    setQualityTier,
  } = useAppStore();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (drawerOpen && !dlg.open) {
      dlg.showModal();
    } else if (!drawerOpen && dlg.open) {
      dlg.close();
    }
  }, [drawerOpen]);

  const handleClose = () => setDrawerOpen(false);

  const qualityOptions: { id: QualityTier; label: { en: string; hi: string } }[] = [
    { id: 'auto', label: UI_STRINGS.qualityAuto },
    { id: 'high', label: UI_STRINGS.qualityHigh },
    { id: 'balanced', label: UI_STRINGS.qualityBalanced },
    { id: 'low', label: UI_STRINGS.qualityLow },
  ];

  return (
    <dialog
      ref={dialogRef}
      className="observatory-drawer"
      aria-labelledby="drawer-heading"
      closedby="any"
      onClose={handleClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) handleClose();
      }}
    >
      <div style={{ padding: '20px 18px 40px', display: 'grid', gap: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-hairline)', paddingBottom: 14 }}>
          <h1 id="drawer-heading" className="eyebrow" style={{ margin: 0 }}>
            {t(UI_STRINGS.indexDrawerTitle, lang)}
          </h1>
          <button
            type="button"
            className="bar-btn touch-target"
            onClick={handleClose}
            aria-label={t(UI_STRINGS.close, lang)}
            autoFocus
          >
            <X size={16} />
          </button>
        </div>

        <button
          type="button"
          className="btn-secondary"
          style={{ justifyContent: 'flex-start' }}
          onClick={() => navigate({ view: 'home' })}
        >
          <Home size={15} />
          <span>{t(UI_STRINGS.home, lang)}</span>
        </button>

        {/* Saved Bookmarks */}
        <section>
          <h2 className="eyebrow" style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '0 0 10px' }}>
            <Bookmark size={13} />
            <span>{t(UI_STRINGS.bookmarks, lang)} ({bookmarks.length})</span>
          </h2>
          {bookmarks.length === 0 ? (
            <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
              {t(UI_STRINGS.noBookmarks, lang)}
            </p>
          ) : (
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 6 }}>
              {bookmarks.map((b, i) => (
                <li key={i}>
                  <button
                    type="button"
                    className="ref-card"
                    style={{ width: '100%', textAlign: 'left', margin: 0, padding: '10px 12px' }}
                    onClick={() => {
                      if (b.kind === 'lab' && b.labId) navigate({ view: 'lab', labId: b.labId });
                      else if (b.kind === 'topic' && b.domainId && b.topicId)
                        navigate({ view: 'topic', domainId: b.domainId, topicId: b.topicId });
                      else if (b.domainId) navigate({ view: 'domain', domainId: b.domainId });
                    }}
                  >
                    <div style={{ fontSize: '0.9rem', color: 'var(--ink-primary)' }}>{t(b.title, lang)}</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', marginTop: 2 }}>
                      {t(b.subtitle, lang)}
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Recently Viewed */}
        <section>
          <h2 className="eyebrow" style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '0 0 10px' }}>
            <Clock size={13} />
            <span>{t(UI_STRINGS.recentHistory, lang)}</span>
          </h2>
          {recent.length === 0 ? (
            <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
              {t(UI_STRINGS.noRecent, lang)}
            </p>
          ) : (
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 4 }}>
              {recent.slice(0, 6).map((r, i) => (
                <li key={i}>
                  <button
                    type="button"
                    style={{ width: '100%', textAlign: 'left', padding: '8px 6px', borderBottom: '1px solid var(--border-hairline)', fontSize: '0.86rem', color: 'var(--ink-secondary)' }}
                    onClick={() => {
                      if (r.kind === 'lab' && r.labId) navigate({ view: 'lab', labId: r.labId });
                      else if (r.kind === 'topic' && r.domainId && r.topicId)
                        navigate({ view: 'topic', domainId: r.domainId, topicId: r.topicId });
                      else if (r.domainId) navigate({ view: 'domain', domainId: r.domainId });
                    }}
                  >
                    {t(r.title, lang)}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Laboratories */}
        <section>
          <h2 className="eyebrow" style={{ margin: '0 0 10px' }}>
            {t(UI_STRINGS.laboratoriesHeading, lang)}
          </h2>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 4 }}>
            {LABS_CATALOG.map((lab) => (
              <li key={lab.id}>
                <button
                  type="button"
                  style={{ width: '100%', textAlign: 'left', padding: '8px 6px', borderBottom: '1px solid var(--border-hairline)', fontSize: '0.88rem' }}
                  onClick={() => navigate({ view: 'lab', labId: lab.id })}
                >
                  <span className="mono-metric" style={{ color: 'var(--accent-cyan)', marginRight: 8, fontSize: '0.76rem' }}>
                    {lab.number}
                  </span>
                  <span>{t(lab.title, lang)}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* All 20 Domains */}
        <section>
          <h2 className="eyebrow" style={{ margin: '0 0 10px' }}>
            {t(UI_STRINGS.domainsHeading, lang)}
          </h2>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 2 }}>
            {ALL_DOMAINS.map((d) => (
              <li key={d.id}>
                <button
                  type="button"
                  style={{ width: '100%', textAlign: 'left', padding: '7px 4px', borderBottom: '1px solid var(--border-hairline)', fontSize: '0.84rem', color: 'var(--ink-secondary)' }}
                  onClick={() => navigate({ view: 'domain', domainId: d.id })}
                >
                  <span className="mono-metric" style={{ color: 'var(--ink-muted)', marginRight: 8, fontSize: '0.72rem' }}>
                    {d.number}
                  </span>
                  <span>{t(d.title, lang)}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* 3D Quality Profile */}
        <section>
          <h2 className="eyebrow" style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '0 0 10px' }}>
            <Cpu size={13} />
            <span>{t(UI_STRINGS.renderingQuality, lang)}</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            {qualityOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`hud-chip touch-target ${qualityTier === opt.id ? 'active' : ''}`}
                style={{ justifyContent: 'center' }}
                onClick={() => setQualityTier(opt.id)}
              >
                {t(opt.label, lang)}
              </button>
            ))}
          </div>
        </section>
      </div>
    </dialog>
  );
}
