import { useEffect, useState } from 'react';
import { ArrowUpRight, Bookmark, Zap } from 'lucide-react';
import { NeuronFallbackSvg } from '../../components/ScientificDiagrams';
import { LABS_CATALOG, NEURON_PARTS } from '../../data/metadata';
import { t, UI_STRINGS } from '../../i18n/uiStrings';
import { useAppStore } from '../../state/useAppStore';
import { NeuronScene, type SpikeTelemetry } from '../../three/NeuronScene';

export function NeuronExplorerView() {
  const { lang, navigate, isBookmarked, toggleBookmark, recordVisit } = useAppStore();
  const [selectedPart, setSelectedPart] = useState<string>('hillock');
  const [spikeTriggerId, setSpikeTriggerId] = useState(0);
  const [telemetry, setTelemetry] = useState<SpikeTelemetry>({
    active: false,
    timeMs: 0,
    membraneMv: -70,
    phase: 'resting',
  });

  const labMeta = LABS_CATALOG.find((l) => l.id === 'neuron-explorer')!;
  const partInfo = NEURON_PARTS.find((p) => p.id === selectedPart) ?? NEURON_PARTS[0];
  const saved = isBookmarked('lab', 'neuron-explorer');

  useEffect(() => {
    recordVisit({
      kind: 'lab',
      labId: 'neuron-explorer',
      title: labMeta.title,
      subtitle: labMeta.subtitle,
    });
  }, [labMeta.subtitle, labMeta.title, recordVisit]);

  const phaseLabel: Record<SpikeTelemetry['phase'], { en: string; hi: string }> = {
    resting: { en: 'Resting Equilibrium (−70 mV)', hi: 'विश्राम विभव संतुलन (−70 mV)' },
    depolarizing: { en: 'Nav1.6 Influx · Depolarization', hi: 'Na⁺ अंतःप्रवाह · विध्रुवण' },
    repolarizing: { en: 'Kv Delayed Rectifier · Repolarization', hi: 'K⁺ बहिर्प्रवाह · पुनर्ध्रुवण' },
    hyperpolarized: { en: 'After-Hyperpolarization (Refractory)', hi: 'अतिध्रुवण (अनुत्तरदायी काल)' },
    synaptic: { en: 'Ca²⁺ Vesicle Exocytosis · Cleft Diffusion', hi: 'Ca²⁺ पुटिका उत्सर्जन · अंतर्ग्रथनी प्रसार' },
  };

  const mvNormalized = Math.max(0, Math.min(100, ((telemetry.membraneMv + 90) / 135) * 100));

  return (
    <main className="lab-shell">
      <header style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 16 }}>
        <div>
          <span className="eyebrow">
            {lang === 'hi' ? 'प्रयोगशाला 02 · कोशिकीय जैव-भौतिकी' : 'Laboratory 02 · Cellular Biophysics'}
          </span>
          <h1 className="editorial-title" style={{ fontSize: 'clamp(1.6rem, 4vw, 2.3rem)', marginTop: 4 }}>
            {t(labMeta.title, lang)}
          </h1>
          <p style={{ margin: '6px 0 0', color: 'var(--ink-secondary)', maxWidth: '62ch', fontSize: '0.92rem' }}>
            {t(labMeta.scope, lang)}
          </p>
        </div>
        <button
          type="button"
          className={`bar-btn touch-target ${saved ? 'active' : ''}`}
          onClick={() =>
            toggleBookmark({
              kind: 'lab',
              labId: 'neuron-explorer',
              title: labMeta.title,
              subtitle: labMeta.subtitle,
            })
          }
        >
          <Bookmark size={15} />
          <span>{saved ? t(UI_STRINGS.savedBookmark, lang) : t(UI_STRINGS.saveBookmark, lang)}</span>
        </button>
      </header>

      <div className="lab-grid">
        <section>
          <div className="viewport-frame">
            <div className="viewport-overlay-top">
              <button
                type="button"
                className="btn-primary"
                style={{ minHeight: 38, padding: '6px 14px', fontSize: '0.82rem' }}
                onClick={() => setSpikeTriggerId((n) => n + 1)}
              >
                <Zap size={15} />
                <span>{lang === 'hi' ? 'क्रिया-विभव प्रवाहित करें' : 'Fire Action Potential'}</span>
              </button>
              <div className="hud-chip">
                <span>{telemetry.membraneMv} mV</span>
                <span style={{ color: 'var(--ink-muted)' }}>·</span>
                <span>{telemetry.timeMs.toFixed(1)} ms</span>
              </div>
            </div>

            <NeuronScene
              selectedPart={selectedPart}
              onSelectPart={setSelectedPart}
              spikeTriggerId={spikeTriggerId}
              onTelemetry={setTelemetry}
              fallback={<NeuronFallbackSvg lang={lang} />}
            />

            <div className="viewport-overlay-bottom" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="hud-chip" style={{ flex: 1, maxWidth: 420, justifyContent: 'space-between' }}>
                <span>{phaseLabel[telemetry.phase][lang]}</span>
                <span
                  style={{
                    display: 'inline-block',
                    width: 80,
                    height: 6,
                    background: 'rgba(148,179,214,0.16)',
                    borderRadius: 3,
                    overflow: 'hidden',
                  }}
                >
                  <span
                    style={{
                      display: 'block',
                      width: `${mvNormalized}%`,
                      height: '100%',
                      background: telemetry.membraneMv > -55 ? '#38bdf8' : '#8b5cf6',
                      transition: 'width 60ms linear',
                    }}
                  />
                </span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
            {NEURON_PARTS.map((part) => (
              <button
                key={part.id}
                type="button"
                className={`hud-chip touch-target ${selectedPart === part.id ? 'active' : ''}`}
                onClick={() => setSelectedPart(part.id)}
              >
                {part.name[lang].split(' (')[0]}
              </button>
            ))}
          </div>
        </section>

        <aside className="lab-panel">
          <div className="epistemic-badge established" style={{ marginBottom: 12 }}>
            {t(UI_STRINGS.epistemicLabels.established, lang)}
          </div>
          <h2 className="editorial-title" style={{ fontSize: '1.45rem' }}>
            {t(partInfo.name, lang)}
          </h2>
          <p className="mono-metric" style={{ fontSize: '0.76rem', color: 'var(--accent-cyan)', margin: '6px 0 4px' }}>
            {partInfo.technical}
          </p>
          <p className="mono-metric" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', margin: '0 0 14px' }}>
            {lang === 'hi' ? 'मापन स्तर:' : 'Scale:'} {partInfo.scaleMicrons}
          </p>

          <div style={{ display: 'grid', gap: 14, fontSize: '0.92rem', lineHeight: 1.62 }}>
            <div>
              <h3 style={{ margin: '0 0 4px', fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: 'var(--ink-secondary)' }}>
                {lang === 'hi' ? 'संरचनात्मक कार्य' : 'Morphology & Role'}
              </h3>
              <p style={{ margin: 0 }}>{t(partInfo.summary, lang)}</p>
            </div>
            <div>
              <h3 style={{ margin: '0 0 4px', fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: 'var(--ink-secondary)' }}>
                {lang === 'hi' ? 'झिल्ली जैव-भौतिकी' : 'Biophysical Mechanism'}
              </h3>
              <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>{t(partInfo.biophysics, lang)}</p>
            </div>
          </div>

          <button
            type="button"
            className="btn-primary"
            style={{ marginTop: 18, width: '100%', justifyContent: 'space-between' }}
            onClick={() => navigate({ view: 'domain', domainId: 'neurobiology' })}
          >
            <span>{lang === 'hi' ? 'तंत्रिका जीवविज्ञान लेख पढ़ें' : 'Open Neurobiology Domain'}</span>
            <ArrowUpRight size={16} />
          </button>

          <p style={{ margin: '14px 0 0', fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
            {t(labMeta.epistemicNotice, lang)}
          </p>
        </aside>
      </div>
    </main>
  );
}
