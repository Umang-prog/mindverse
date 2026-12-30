import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Bookmark, ChevronRight, FlaskConical } from 'lucide-react';
import { MonographDiagram } from '../components/ScientificDiagrams';
import { findTopicById, getTopicTrail } from '../data/knowledgeIndex';
import { t, UI_STRINGS } from '../i18n/uiStrings';
import { useAppStore } from '../state/useAppStore';
import type { TextScale } from '../types/knowledge';

export function TopicView({ domainId, topicId }: { domainId: string; topicId: string }) {
  const {
    lang,
    navigate,
    textScale,
    setTextScale,
    isBookmarked,
    toggleBookmark,
    recordVisit,
    progress,
    updateReadingProgress,
  } = useAppStore();

  const found = findTopicById(domainId, topicId);
  const progressKey = `topic:${domainId}:${topicId}`;
  const [liveScrollPct, setLiveScrollPct] = useState(() => progress[progressKey] ?? 10);

  useEffect(() => {
    document.documentElement.setAttribute('data-text-scale', textScale);
  }, [textScale]);

  useEffect(() => {
    if (!found) return;
    recordVisit({
      kind: 'topic',
      domainId: found.domain.id,
      topicId: found.topic.id,
      title: found.topic.title,
      subtitle: found.domain.title,
    });
    updateReadingProgress(progressKey, Math.max(progress[progressKey] ?? 0, 15));
  }, [found, progress, progressKey, recordVisit, updateReadingProgress]);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setLiveScrollPct(100);
        updateReadingProgress(progressKey, 100);
        return;
      }
      const pct = Math.min(100, Math.max(10, Math.round((window.scrollY / docHeight) * 100)));
      setLiveScrollPct(pct);
      updateReadingProgress(progressKey, pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [progressKey, updateReadingProgress]);

  if (!found) {
    return (
      <main className="page-shell" style={{ paddingTop: 40 }}>
        <h1>Topic not found</h1>
        <button type="button" className="btn-primary" onClick={() => navigate({ view: 'domain', domainId })}>
          {t(UI_STRINGS.back, lang)}
        </button>
      </main>
    );
  }

  const { domain, topic } = found;
  const trail = getTopicTrail(domain.topics, topic.id);
  const saved = isBookmarked('topic', topic.id, domain.id);
  const scales: TextScale[] = ['sm', 'md', 'lg', 'xl'];

  return (
    <>
      <div className="monograph-progress-bar" role="progressbar" aria-valuenow={liveScrollPct} aria-valuemin={0} aria-valuemax={100}>
        <div className="monograph-progress-fill" style={{ width: `${liveScrollPct}%` }} />
      </div>

      <main className="page-shell">
        <article className="monograph-wrap">
          {/* Depth Breadcrumb Trail */}
          <nav aria-label="Knowledge Depth Trail" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6, marginBottom: 14, fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
            <button
              type="button"
              style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}
              onClick={() => navigate({ view: 'domain', domainId: domain.id })}
            >
              {t(domain.title, lang)}
            </button>
            {trail.map((step, i) => (
              <span key={step.id} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <ChevronRight size={13} />
                {i < trail.length - 1 ? (
                  <button
                    type="button"
                    style={{ color: 'var(--ink-secondary)' }}
                    onClick={() => navigate({ view: 'topic', domainId: domain.id, topicId: step.id })}
                  >
                    {t(step.levelLabel, lang)}
                  </button>
                ) : (
                  <span style={{ color: 'var(--ink-primary)' }}>{t(step.levelLabel, lang)}</span>
                )}
              </span>
            ))}
          </nav>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 12 }}>
            <span className={`epistemic-badge ${topic.status}`}>
              {t(UI_STRINGS.epistemicLabels[topic.status], lang)}
            </span>
            <span className="mono-metric" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
              {topic.readingMinutes} {t(UI_STRINGS.minRead, lang)} · {liveScrollPct}%
            </span>
          </div>

          <h1 className="editorial-title" style={{ fontSize: 'clamp(1.75rem, 4.6vw, 2.65rem)' }}>
            {t(topic.title, lang)}
          </h1>

          <p style={{ margin: '12px 0 0', fontSize: '1.08rem', color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
            {t(topic.summary, lang)}
          </p>

          {/* Reader Controls Toolbar */}
          <div className="reader-toolbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="eyebrow" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>
                {t(UI_STRINGS.textSize, lang)}
              </span>
              <div className="scale-group">
                {scales.map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    className={`scale-btn ${textScale === sc ? 'active' : ''}`}
                    onClick={() => setTextScale(sc)}
                  >
                    {sc.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {topic.linkedLab && (
                <button
                  type="button"
                  className="hud-chip touch-target"
                  onClick={() => navigate({ view: 'lab', labId: topic.linkedLab! })}
                >
                  <FlaskConical size={13} />
                  <span>{t(UI_STRINGS.launchLab, lang)}</span>
                </button>
              )}
              <button
                type="button"
                className={`hud-chip touch-target ${saved ? 'active' : ''}`}
                onClick={() =>
                  toggleBookmark({
                    kind: 'topic',
                    domainId: domain.id,
                    topicId: topic.id,
                    title: topic.title,
                    subtitle: domain.title,
                  })
                }
              >
                <Bookmark size={13} />
                <span>{saved ? t(UI_STRINGS.savedBookmark, lang) : t(UI_STRINGS.saveBookmark, lang)}</span>
              </button>
            </div>
          </div>

          {/* Monograph Body */}
          <div className="monograph-body">
            {topic.sections.map((sec, idx) => (
              <section key={idx}>
                <h2>{t(sec.heading, lang)}</h2>
                <p>{t(sec.body, lang)}</p>
              </section>
            ))}

            {topic.diagram && <MonographDiagram id={topic.diagram} lang={lang} />}

            {topic.isPlaceholderBranch && (
              <div className="ref-card" style={{ borderLeft: '2px solid var(--accent-amber)' }}>
                {t(UI_STRINGS.expandingNotice, lang)}
              </div>
            )}

            {/* Expandable Advanced Appendices */}
            {topic.appendices && topic.appendices.length > 0 && (
              <section style={{ marginTop: 32 }}>
                <span className="eyebrow">{t(UI_STRINGS.doctoralAppendix, lang)}</span>
                {topic.appendices.map((app, i) => (
                  <details key={i} className="ref-card" style={{ marginTop: 10 }}>
                    <summary style={{ cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: '0.96rem', fontWeight: 500, color: 'var(--ink-primary)' }}>
                      {t(app.title, lang)}{' '}
                      <span className="mono-metric" style={{ fontSize: '0.72rem', color: 'var(--accent-cyan)', marginLeft: 8 }}>
                        [{t(app.level, lang)}]
                      </span>
                    </summary>
                    <p style={{ margin: '12px 0 0', fontSize: '0.95rem', color: 'var(--ink-secondary)' }}>
                      {t(app.content, lang)}
                    </p>
                  </details>
                ))}
              </section>
            )}
          </div>

          {/* Deeper Knowledge Branches */}
          {topic.children && topic.children.length > 0 && (
            <section style={{ marginTop: 40, paddingTop: 24, borderTop: '1px solid var(--border-strong)' }}>
              <span className="eyebrow">
                {lang === 'hi' ? 'गहन स्तर पर आगे बढ़ें' : 'Descend to Deeper Knowledge Level'}
              </span>
              <div style={{ display: 'grid', gap: 10, marginTop: 12 }}>
                {topic.children.map((child) => (
                  <button
                    key={child.id}
                    type="button"
                    className="ref-card"
                    style={{ textAlign: 'left', margin: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}
                    onClick={() => navigate({ view: 'topic', domainId: domain.id, topicId: child.id })}
                  >
                    <div>
                      <div className="eyebrow" style={{ fontSize: '0.66rem' }}>{t(child.levelLabel, lang)}</div>
                      <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.14rem', color: 'var(--ink-primary)', marginTop: 2 }}>
                        {t(child.title, lang)}
                      </div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
                        {t(child.summary, lang)}
                      </div>
                    </div>
                    <ArrowRight size={17} style={{ color: 'var(--accent-cyan)', flexShrink: 0 }} />
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Domain Citations Summary */}
          <section style={{ marginTop: 36, paddingTop: 20, borderTop: '1px solid var(--border-hairline)' }}>
            <span className="eyebrow">{t(UI_STRINGS.papersHeading, lang)}</span>
            <div style={{ display: 'grid', gap: 8, marginTop: 10 }}>
              {domain.papers.map((pp, i) => (
                <div key={i} style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  <span style={{ color: 'var(--ink-primary)' }}>{pp.authors}</span> ({pp.year}).{' '}
                  <em>{pp.title}</em>. {pp.journal}.{' '}
                  {pp.identifier && <span className="mono-metric" style={{ color: 'var(--accent-cyan)' }}>{pp.identifier}</span>}
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn-secondary"
              style={{ marginTop: 14 }}
              onClick={() => navigate({ view: 'domain', domainId: domain.id })}
            >
              <span>{lang === 'hi' ? 'संपूर्ण क्षेत्र संदर्भ देखें' : 'Return to Full Domain Bibliography'}</span>
              <ArrowUpRight size={15} />
            </button>
          </section>
        </article>
      </main>
    </>
  );
}
