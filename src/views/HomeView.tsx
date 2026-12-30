import { ArrowUpRight, Compass, Cpu } from 'lucide-react';
import { ALL_DOMAINS } from '../data/knowledgeIndex';
import { FEATURED_DISCOVERIES, LABS_CATALOG, PILLARS } from '../data/metadata';
import { t, UI_STRINGS } from '../i18n/uiStrings';
import { useAppStore } from '../state/useAppStore';
import { BrainScene } from '../three/BrainScene';
import { BrainFallbackSvg } from '../components/ScientificDiagrams';

export function HomeView() {
  const { lang, navigate, recent } = useAppStore();
  const latestVisit = recent[0];

  const scrollToDomains = () => {
    const el = document.getElementById('domains-architecture');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      {/* Immersive Central Scientific Observatory Hero */}
      <section className="hero-observatory" aria-label="MINDVERSE Observatory">
        <div className="hero-canvas-stage">
          <BrainScene
            mode="whole"
            selectedRegionId={null}
            showLabels={false}
            neuralActivity={true}
            autoRotate={true}
            interactive={false}
            cameraPreset="perspective"
            lang={lang}
            fallback={<BrainFallbackSvg lang={lang} />}
          />
        </div>
        <div className="hero-vignette" aria-hidden="true" />

        <div className="hero-content">
          <span className="eyebrow">{t(UI_STRINGS.brandTagline, lang)}</span>
          <h1 className="hero-title">
            {lang === 'hi'
              ? 'मानव मस्तिष्क, चेतना एवं संज्ञान का गहन वैज्ञानिक अन्वेषण।'
              : 'Exploring the architecture of the human mind.'}
          </h1>
          <p className="hero-lead">{t(UI_STRINGS.heroLead, lang)}</p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => navigate({ view: 'lab', labId: 'brain-explorer' })}
            >
              <Cpu size={16} />
              <span>{t(UI_STRINGS.enterBrainExplorer, lang)}</span>
            </button>
            <button type="button" className="btn-secondary" onClick={scrollToDomains}>
              <Compass size={16} />
              <span>{t(UI_STRINGS.browseDomains, lang)}</span>
            </button>
          </div>

          {latestVisit && (
            <button
              type="button"
              className="continue-strip"
              onClick={() => {
                if (latestVisit.kind === 'lab' && latestVisit.labId) {
                  navigate({ view: 'lab', labId: latestVisit.labId });
                } else if (latestVisit.kind === 'topic' && latestVisit.domainId && latestVisit.topicId) {
                  navigate({
                    view: 'topic',
                    domainId: latestVisit.domainId,
                    topicId: latestVisit.topicId,
                  });
                } else if (latestVisit.domainId) {
                  navigate({ view: 'domain', domainId: latestVisit.domainId });
                }
              }}
            >
              <div style={{ textAlign: 'left', minWidth: 0 }}>
                <div className="eyebrow" style={{ fontSize: '0.66rem' }}>
                  {t(UI_STRINGS.continueExploration, lang)}
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.04rem', color: 'var(--ink-primary)', marginTop: 2 }}>
                  {t(latestVisit.title, lang)}
                </div>
              </div>
              <ArrowUpRight size={16} style={{ color: 'var(--accent-cyan)', flexShrink: 0 }} />
            </button>
          )}
        </div>
      </section>

      <div className="page-shell">
        {/* 5 Interactive Scientific Laboratories */}
        <section style={{ paddingTop: 52 }} aria-labelledby="labs-heading">
          <div className="section-header">
            <span className="eyebrow">01 · {lang === 'hi' ? 'प्रयोगात्मक वातावरण' : 'Experimental Environments'}</span>
            <h2 id="labs-heading">{t(UI_STRINGS.laboratoriesHeading, lang)}</h2>
            <p>{t(UI_STRINGS.laboratoriesSub, lang)}</p>
          </div>

          <div className="ledger-list">
            {LABS_CATALOG.map((lab) => (
              <button
                key={lab.id}
                type="button"
                className="ledger-row"
                onClick={() => navigate({ view: 'lab', labId: lab.id })}
              >
                <span className="ledger-num">{lab.number}</span>
                <span className="ledger-main">
                  <span className="ledger-title">{t(lab.title, lang)}</span>
                  <span className="ledger-desc">{t(lab.subtitle, lang)}</span>
                </span>
                <span className="ledger-action">
                  <ArrowUpRight size={18} />
                </span>
              </button>
            ))}
          </div>
        </section>

        <hr className="section-rule" />

        {/* Featured Scientific Discoveries */}
        <section aria-labelledby="discoveries-heading">
          <div className="section-header">
            <span className="eyebrow">02 · {lang === 'hi' ? 'ऐतिहासिक प्रमाण' : 'Empirical Milestones'}</span>
            <h2 id="discoveries-heading">{t(UI_STRINGS.featuredDiscoveriesHeading, lang)}</h2>
          </div>

          <div className="ledger-list">
            {FEATURED_DISCOVERIES.map((item) => (
              <button
                key={item.id}
                type="button"
                className="ledger-row"
                onClick={() =>
                  navigate({
                    view: 'topic',
                    domainId: item.domainId,
                    topicId: item.topicId,
                  })
                }
              >
                <span className="ledger-num">{item.year}</span>
                <span className="ledger-main">
                  <span className="ledger-title">{t(item.title, lang)}</span>
                  <span className="mono-metric" style={{ fontSize: '0.74rem', color: 'var(--accent-cyan)' }}>
                    {item.scientist}
                  </span>
                  <span className="ledger-desc">{t(item.excerpt, lang)}</span>
                </span>
                <span className="ledger-action">
                  <ArrowUpRight size={18} />
                </span>
              </button>
            ))}
          </div>
        </section>

        <hr className="section-rule" />

        {/* 20 Independent Knowledge Domains */}
        <section id="domains-architecture" aria-labelledby="domains-heading">
          <div className="section-header">
            <span className="eyebrow">03 · {lang === 'hi' ? 'स्वतंत्र ज्ञान संरचना' : 'Independent Knowledge System'}</span>
            <h2 id="domains-heading">{t(UI_STRINGS.domainsHeading, lang)}</h2>
            <p>{t(UI_STRINGS.domainsSub, lang)}</p>
          </div>

          {PILLARS.map((pillar) => {
            const pillarDomains = ALL_DOMAINS.filter((d) => d.pillar === pillar.id);
            return (
              <div key={pillar.id} className="pillar-block">
                <div className="pillar-header">
                  <h3 className="pillar-title">{t(pillar.title, lang)}</h3>
                  <span className="mono-metric" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                    {pillarDomains.length} {lang === 'hi' ? 'क्षेत्र' : 'domains'}
                  </span>
                </div>
                <p style={{ margin: '8px 0 12px', fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                  {t(pillar.description, lang)}
                </p>

                <div className="domain-grid">
                  {pillarDomains.map((dom) => (
                    <button
                      key={dom.id}
                      type="button"
                      className="domain-item"
                      onClick={() => navigate({ view: 'domain', domainId: dom.id })}
                    >
                      <span className="domain-idx">{dom.number}</span>
                      <span>
                        <span className="domain-name">{t(dom.title, lang)}</span>
                        <span className="domain-sub">{t(dom.subtitle, lang)}</span>
                      </span>
                      <ArrowUpRight size={16} style={{ color: 'var(--ink-muted)' }} />
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      </div>
    </main>
  );
}
