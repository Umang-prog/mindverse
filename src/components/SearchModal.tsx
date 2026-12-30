import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { searchCorpus } from '../data/knowledgeIndex';
import { t, UI_STRINGS } from '../i18n/uiStrings';
import { useAppStore } from '../state/useAppStore';

export function SearchModal() {
  const { searchOpen, setSearchOpen, lang, navigate } = useAppStore();
  const [query, setQuery] = useState('');
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setSearchOpen]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (searchOpen && !dlg.open) {
      dlg.showModal();
    } else if (!searchOpen && dlg.open) {
      dlg.close();
    }
  }, [searchOpen]);

  const results = useMemo(() => searchCorpus(query, lang), [query, lang]);

  const quickQueries =
    lang === 'hi'
      ? ['हिप्पोकैम्पस', 'चेतना', 'LTP', 'न्यूरॉन', 'निद्रा']
      : ['Hippocampus', 'Consciousness', 'LTP', 'Hodgkin', 'Working Memory'];

  return (
    <dialog
      ref={dialogRef}
      className="search-modal"
      aria-labelledby="search-title"
      closedby="any"
      onClose={() => setSearchOpen(false)}
      onClick={(e) => {
        if (e.target === dialogRef.current) setSearchOpen(false);
      }}
    >
      <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border-hairline)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <Search size={17} style={{ color: 'var(--accent-cyan)', flexShrink: 0 }} />
        <h1 id="search-title" className="visually-hidden">
          {t(UI_STRINGS.searchLabel, lang)}
        </h1>
        <input
          type="search"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t(UI_STRINGS.searchPlaceholder, lang)}
          aria-label={t(UI_STRINGS.searchPlaceholder, lang)}
          style={{
            flex: 1,
            background: 'transparent',
            border: 0,
            outline: 'none',
            fontSize: '0.98rem',
            color: 'var(--ink-primary)',
          }}
        />
        <button
          type="button"
          className="bar-btn touch-target"
          onClick={() => setSearchOpen(false)}
          aria-label={t(UI_STRINGS.close, lang)}
        >
          <X size={16} />
        </button>
      </div>

      <div style={{ overflowY: 'auto', padding: '14px 16px 22px', display: 'grid', gap: 10 }}>
        {!query.trim() && (
          <div>
            <div className="eyebrow" style={{ marginBottom: 10 }}>
              {lang === 'hi' ? 'सुझाए गए खोज शब्द' : 'Suggested Scientific Queries'}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {quickQueries.map((q) => (
                <button key={q} type="button" className="hud-chip touch-target" onClick={() => setQuery(q)}>
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {query.trim() && results.length === 0 && (
          <p style={{ margin: '12px 0', color: 'var(--ink-muted)', fontSize: '0.9rem' }}>
            {lang === 'hi'
              ? `"${query}" के लिए कोई परिणाम नहीं मिला।`
              : `No matching concepts, theories, or domains found for "${query}".`}
          </p>
        )}

        {results.map((hit, idx) => (
          <button
            key={idx}
            type="button"
            className="ref-card"
            style={{ width: '100%', textAlign: 'left', margin: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}
            onClick={() => {
              if (hit.kind === 'lab' || hit.kind === 'region') {
                navigate({ view: 'lab', labId: hit.labId ?? 'brain-explorer' });
              } else if (hit.kind === 'topic' && hit.domainId && hit.topicId) {
                navigate({ view: 'topic', domainId: hit.domainId, topicId: hit.topicId });
              } else if (hit.domainId) {
                navigate({ view: 'domain', domainId: hit.domainId });
              }
            }}
          >
            <div>
              <div className="mono-metric" style={{ fontSize: '0.7rem', color: 'var(--accent-cyan)', marginBottom: 3 }}>
                {hit.meta}
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.08rem', color: 'var(--ink-primary)' }}>
                {t(hit.title, lang)}
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
                {t(hit.subtitle, lang)}
              </div>
            </div>
            <ArrowUpRight size={16} style={{ color: 'var(--ink-muted)', flexShrink: 0, marginTop: 6 }} />
          </button>
        ))}
      </div>
    </dialog>
  );
}
