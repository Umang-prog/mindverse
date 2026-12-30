import { useEffect, useState } from 'react';
import { ArrowUpRight, Bookmark, FlaskConical } from 'lucide-react';
import { TopicDepthTree } from '../components/TopicDepthTree';
import { countTopicNodes, getDomainById } from '../data/knowledgeIndex';
import { PILLARS } from '../data/metadata';
import { t, UI_STRINGS } from '../i18n/uiStrings';
import { useAppStore } from '../state/useAppStore';

type ReferenceTab =
  | 'theories'
  | 'books'
  | 'papers'
  | 'cases'
  | 'discoveries'
  | 'experiments';

export function DomainView({ domainId }: { domainId: string }) {
  const { lang, navigate, isBookmarked, toggleBookmark, recordVisit } = useAppStore();
  const [activeTab, setActiveTab] = useState<ReferenceTab>('theories');

  const domain = getDomainById(domainId);

  useEffect(() => {
    if (!domain) return;
    recordVisit({
      kind: 'domain',
      domainId: domain.id,
      title: domain.title,
      subtitle: domain.subtitle,
    });
  }, [domain, recordVisit]);

  if (!domain) {
    return (
      <main className="page-shell" style={{ paddingTop: 40 }}>
        <h1>Domain not found</h1>
        <button type="button" className="btn-primary" onClick={() => navigate({ view: 'home' })}>
          {t(UI_STRINGS.home, lang)}
        </button>
      </main>
    );
  }

  const pillar = PILLARS.find((p) => p.id === domain.pillar);
  const saved = isBookmarked('domain', domain.id);
  const totalDepthNodes = countTopicNodes(domain.topics);

  const tabs: { id: ReferenceTab; en: string; hi: string; count: number }[] = [
    { id: 'theories', en: 'Theories', hi: 'सिद्धांत', count: domain.theories.length },
    { id: 'books', en: 'Books', hi: 'पुस्तकें', count: domain.books.length },
    { id: 'papers', en: 'Papers', hi: 'शोध पत्र', count: domain.papers.length },
    { id: 'cases', en: 'Case Studies', hi: 'प्रकरण अध्ययन', count: domain.caseStudies.length },
    { id: 'discoveries', en: 'Milestones', hi: 'खोजें', count: domain.discoveries.length },
    { id: 'experiments', en: 'Experiments', hi: 'प्रयोग', count: domain.experiments.length },
  ];

  return (
    <main className="page-shell" style={{ paddingTop: 28 }}>
      <header style={{ display: 'grid', gap: 14, paddingBottom: 24, borderBottom: '1px solid var(--border-hairline)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <span className="eyebrow">
            {domain.number} · {pillar ? t(pillar.title, lang) : ''}
          </span>
          <button
            type="button"
            className={`bar-btn touch-target ${saved ? 'active' : ''}`}
            onClick={() =>
              toggleBookmark({
                kind: 'domain',
                domainId: domain.id,
                title: domain.title,
                subtitle: domain.subtitle,
              })
            }
          >
            <Bookmark size={15} />
            <span>{saved ? t(UI_STRINGS.savedBookmark, lang) : t(UI_STRINGS.saveBookmark, lang)}</span>
          </button>
        </div>

        <h1 className="editorial-title" style={{ fontSize: 'clamp(1.85rem, 5vw, 3rem)' }}>
          {t(domain.title, lang)}
        </h1>

        <p style={{ margin: 0, fontSize: '1.05rem', color: 'var(--ink-secondary)', maxWidth: '66ch', lineHeight: 1.66 }}>
          {t(domain.overview, lang)}
        </p>

        <div
          style={{
            padding: '10px 14px',
            borderLeft: '2px solid var(--accent-cyan)',
            background: 'rgba(12, 20, 36, 0.55)',
            fontSize: '0.86rem',
            color: 'var(--ink-secondary)',
            maxWidth: '68ch',
          }}
        >
          <span className="eyebrow" style={{ display: 'block', marginBottom: 4, fontSize: '0.66rem' }}>
            {lang === 'hi' ? 'वैज्ञानिक प्रमाण सीमा' : 'Epistemic Boundary'}
          </span>
          {t(domain.epistemicNote, lang)}
        </div>

        {domain.featuredLab && (
          <div>
            <button
              type="button"
              className="btn-primary"
              onClick={() => navigate({ view: 'lab', labId: domain.featuredLab! })}
            >
              <FlaskConical size={16} />
              <span>{t(UI_STRINGS.launchLab, lang)}</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        )}
      </header>

      {/* Expandable Progressive Depth Architecture */}
      <section style={{ marginTop: 32 }} aria-labelledby="depth-tree-heading">
        <div className="section-header" style={{ marginBottom: 16 }}>
          <span className="eyebrow">
            {totalDepthNodes} {lang === 'hi' ? 'गहराई स्तर नोड्स' : 'Structured Depth Nodes'}
          </span>
          <h2 id="depth-tree-heading">{t(UI_STRINGS.depthTreeHeading, lang)}</h2>
          <p>{t(UI_STRINGS.depthTreeHint, lang)}</p>
        </div>

        <TopicDepthTree domainId={domain.id} nodes={domain.topics} />
      </section>

      <hr className="section-rule" />

      {/* Structured Scientific Corpus Tabs */}
      <section aria-label="Domain Scientific Materials">
        <div className="tab-strip" role="tablist">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`tab-pill touch-target ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {lang === 'hi' ? tab.hi : tab.en} ({tab.count})
            </button>
          ))}
        </div>

        {activeTab === 'theories' && (
          <div>
            {domain.theories.map((th, i) => (
              <article key={i} className="ref-card">
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, marginBottom: 8 }}>
                  <span className={`epistemic-badge ${th.status}`}>
                    {t(UI_STRINGS.epistemicLabels[th.status], lang)}
                  </span>
                  <span className="mono-metric" style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
                    {th.year}
                  </span>
                </div>
                <h3 className="editorial-title" style={{ fontSize: '1.2rem' }}>{t(th.name, lang)}</h3>
                <p className="mono-metric" style={{ fontSize: '0.76rem', color: 'var(--accent-cyan)', margin: '4px 0 8px' }}>
                  {th.proponents}
                </p>
                <p style={{ margin: '0 0 8px', color: 'var(--ink-primary)', fontSize: '0.93rem' }}>
                  {t(th.summary, lang)}
                </p>
                <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.86rem' }}>
                  <strong>{lang === 'hi' ? 'प्रमाण एवं समीक्षा:' : 'Evidence & Critique:'}</strong>{' '}
                  {t(th.evidenceAndCritique, lang)}
                </p>
              </article>
            ))}
          </div>
        )}

        {activeTab === 'books' && (
          <div>
            {domain.books.map((bk, i) => (
              <article key={i} className="ref-card">
                <div className="mono-metric" style={{ fontSize: '0.74rem', color: 'var(--accent-cyan)' }}>
                  {bk.year} {bk.publisher ? `· ${bk.publisher}` : ''}
                </div>
                <h3 className="editorial-title" style={{ fontSize: '1.18rem', marginTop: 4 }}>{bk.title}</h3>
                <p style={{ margin: '4px 0 8px', fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                  {bk.authors}
                </p>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-primary)' }}>{t(bk.note, lang)}</p>
              </article>
            ))}
          </div>
        )}

        {activeTab === 'papers' && (
          <div>
            {domain.papers.map((pp, i) => (
              <article key={i} className="ref-card">
                <div className="mono-metric" style={{ fontSize: '0.74rem', color: 'var(--accent-cyan)' }}>
                  {pp.journal} ({pp.year}) {pp.identifier ? `· ${pp.identifier}` : ''}
                </div>
                <h3 className="editorial-title" style={{ fontSize: '1.15rem', marginTop: 4 }}>{pp.title}</h3>
                <p style={{ margin: '4px 0 8px', fontSize: '0.85rem', color: 'var(--ink-secondary)' }}>
                  {pp.authors}
                </p>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-primary)' }}>{t(pp.summary, lang)}</p>
              </article>
            ))}
          </div>
        )}

        {activeTab === 'cases' && (
          <div>
            {domain.caseStudies.map((cs) => (
              <article key={cs.id} className="ref-card">
                <div className="mono-metric" style={{ fontSize: '0.74rem', color: 'var(--accent-cyan)' }}>
                  {cs.subjectCode} · {cs.yearOrPeriod}
                </div>
                <h3 className="editorial-title" style={{ fontSize: '1.18rem', marginTop: 4 }}>{t(cs.title, lang)}</h3>
                <p style={{ margin: '6px 0', fontSize: '0.85rem', color: 'var(--ink-secondary)' }}>
                  <strong>{lang === 'hi' ? 'शारीरिक केंद्र:' : 'Anatomical Focus:'}</strong> {t(cs.anatomicalFocus, lang)}
                </p>
                <p style={{ margin: '0 0 6px', fontSize: '0.9rem' }}>{t(cs.clinicalObservation, lang)}</p>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  <strong>{lang === 'hi' ? 'वैज्ञानिक महत्व:' : 'Significance:'}</strong> {t(cs.scientificSignificance, lang)}
                </p>
              </article>
            ))}
          </div>
        )}

        {activeTab === 'discoveries' && (
          <div>
            {domain.discoveries.map((disc, i) => (
              <article key={i} className="ref-card">
                <div className="mono-metric" style={{ fontSize: '0.76rem', color: 'var(--accent-cyan)' }}>
                  {disc.year} · {disc.investigator}
                </div>
                <h3 className="editorial-title" style={{ fontSize: '1.16rem', marginTop: 4 }}>{t(disc.title, lang)}</h3>
                <p style={{ margin: '6px 0 0', fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                  {t(disc.significance, lang)}
                </p>
              </article>
            ))}
          </div>
        )}

        {activeTab === 'experiments' && (
          <div>
            {domain.experiments.map((exp, i) => (
              <article key={i} className="ref-card">
                <h3 className="editorial-title" style={{ fontSize: '1.18rem' }}>{t(exp.title, lang)}</h3>
                <p style={{ margin: '6px 0', fontSize: '0.86rem', color: 'var(--accent-cyan)' }}>
                  {t(exp.paradigm, lang)}
                </p>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                  {t(exp.finding, lang)}
                </p>
                {exp.linkedLab && (
                  <button
                    type="button"
                    className="hud-chip touch-target"
                    style={{ marginTop: 10 }}
                    onClick={() => navigate({ view: 'lab', labId: exp.linkedLab! })}
                  >
                    <FlaskConical size={13} />
                    <span>{t(UI_STRINGS.launchLab, lang)}</span>
                  </button>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
