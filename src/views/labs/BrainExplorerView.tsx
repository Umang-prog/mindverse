import { useEffect, useState } from 'react';
import { ArrowUpRight, Bookmark, Eye, Layers, Sparkles, Tag } from 'lucide-react';
import { BrainFallbackSvg } from '../../components/ScientificDiagrams';
import { BRAIN_REGIONS, LABS_CATALOG } from '../../data/metadata';
import { t, UI_STRINGS } from '../../i18n/uiStrings';
import { useAppStore } from '../../state/useAppStore';
import {
  BrainScene,
  type BrainCameraPreset,
  type BrainViewMode,
} from '../../three/BrainScene';

export function BrainExplorerView() {
  const { lang, navigate, isBookmarked, toggleBookmark, recordVisit } = useAppStore();
  const [mode, setMode] = useState<BrainViewMode>('whole');
  const [cameraPreset, setCameraPreset] = useState<BrainCameraPreset>('perspective');
  const [selectedId, setSelectedId] = useState<string>('prefrontal');
  const [showLabels, setShowLabels] = useState(true);
  const [neuralActivity, setNeuralActivity] = useState(true);

  const labMeta = LABS_CATALOG.find((l) => l.id === 'brain-explorer')!;
  const selectedRegion = BRAIN_REGIONS.find((r) => r.id === selectedId) ?? BRAIN_REGIONS[0];
  const saved = isBookmarked('lab', 'brain-explorer');

  useEffect(() => {
    recordVisit({
      kind: 'lab',
      labId: 'brain-explorer',
      title: labMeta.title,
      subtitle: labMeta.subtitle,
    });
  }, [labMeta.subtitle, labMeta.title, recordVisit]);

  const handleModeChange = (nextMode: BrainViewMode) => {
    setMode(nextMode);
    if (nextMode === 'sagittal') {
      setCameraPreset('sagittal');
      if (
        selectedId !== 'corpus_callosum' &&
        selectedId !== 'hippocampus' &&
        selectedId !== 'thalamus' &&
        selectedId !== 'brainstem'
      ) {
        setSelectedId('corpus_callosum');
      }
    }
  };

  return (
    <main className="lab-shell">
      <header style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 16 }}>
        <div>
          <span className="eyebrow">
            {lang === 'hi' ? 'प्रयोगशाला 01 · तंत्रिका-शरीररचना' : 'Laboratory 01 · Neuroanatomy'}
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
              labId: 'brain-explorer',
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
        {/* 3D Interactive Stage */}
        <section aria-label={t(labMeta.title, lang)}>
          <div className="viewport-frame">
            <div className="viewport-overlay-top">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {(
                  [
                    { id: 'whole', en: 'Whole Cortex', hi: 'संपूर्ण वल्कुट' },
                    { id: 'sagittal', en: 'Sagittal Section', hi: 'अनुदैर्ध्य काट' },
                    { id: 'translucent', en: 'Translucent Glass', hi: 'पारदर्शी वल्कुट' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`hud-chip ${mode === m.id ? 'active' : ''}`}
                    onClick={() => handleModeChange(m.id)}
                  >
                    <Layers size={13} />
                    <span>{lang === 'hi' ? m.hi : m.en}</span>
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  type="button"
                  className={`hud-chip ${showLabels ? 'active' : ''}`}
                  onClick={() => setShowLabels((v) => !v)}
                  aria-pressed={showLabels}
                >
                  <Tag size={13} />
                  <span>{lang === 'hi' ? 'लेबल' : 'Labels'}</span>
                </button>
                <button
                  type="button"
                  className={`hud-chip ${neuralActivity ? 'active' : ''}`}
                  onClick={() => setNeuralActivity((v) => !v)}
                  aria-pressed={neuralActivity}
                >
                  <Sparkles size={13} />
                  <span>{lang === 'hi' ? 'संकेत' : 'Signal'}</span>
                </button>
              </div>
            </div>

            <BrainScene
              mode={mode}
              selectedRegionId={selectedId}
              onSelectRegion={setSelectedId}
              showLabels={showLabels}
              neuralActivity={neuralActivity}
              cameraPreset={cameraPreset}
              lang={lang}
              fallback={<BrainFallbackSvg lang={lang} />}
            />

            <div className="viewport-overlay-bottom">
              {(
                [
                  { id: 'perspective', en: '3/4 Orbit', hi: 'परिप्रेक्ष्य' },
                  { id: 'anterior', en: 'Anterior', hi: 'अग्र' },
                  { id: 'lateral', en: 'Lateral', hi: 'पार्श्व' },
                  { id: 'dorsal', en: 'Dorsal', hi: 'ऊर्ध्व' },
                  { id: 'sagittal', en: 'Medial', hi: 'मध्य' },
                ] as const
              ).map((cam) => (
                <button
                  key={cam.id}
                  type="button"
                  className={`hud-chip ${cameraPreset === cam.id ? 'active' : ''}`}
                  onClick={() => setCameraPreset(cam.id)}
                >
                  <Eye size={12} />
                  <span>{lang === 'hi' ? cam.hi : cam.en}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Anatomical Region Selector Strip */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
            {BRAIN_REGIONS.map((reg) => (
              <button
                key={reg.id}
                type="button"
                className={`hud-chip touch-target ${selectedId === reg.id ? 'active' : ''}`}
                onClick={() => {
                  setSelectedId(reg.id);
                  if (
                    (reg.id === 'hippocampus' ||
                      reg.id === 'amygdala' ||
                      reg.id === 'thalamus' ||
                      reg.id === 'corpus_callosum') &&
                    mode === 'whole'
                  ) {
                    setMode('translucent');
                  }
                }}
              >
                {reg.name[lang].split(' (')[0]}
              </button>
            ))}
          </div>
        </section>

        {/* Region Scientific Dossier */}
        <aside className="lab-panel">
          <div className="epistemic-badge established" style={{ marginBottom: 12 }}>
            {t(UI_STRINGS.epistemicLabels.established, lang)}
          </div>
          <h2 className="editorial-title" style={{ fontSize: '1.45rem' }}>
            {t(selectedRegion.name, lang)}
          </h2>
          <p className="mono-metric" style={{ fontSize: '0.76rem', color: 'var(--accent-cyan)', margin: '6px 0 14px' }}>
            {selectedRegion.latinOrTechnical}
          </p>

          <dl style={{ margin: '0 0 16px', display: 'grid', gap: 8, fontSize: '0.84rem', borderTop: '1px solid var(--border-hairline)', borderBottom: '1px solid var(--border-hairline)', padding: '12px 0' }}>
            <div>
              <dt className="eyebrow" style={{ fontSize: '0.66rem' }}>
                {lang === 'hi' ? 'ब्रॉडमैन / संरचनात्मक क्षेत्र' : 'Brodmann / Cytoarchitecture'}
              </dt>
              <dd className="mono-metric" style={{ margin: '2px 0 0', color: 'var(--ink-primary)' }}>
                {selectedRegion.brodmannAreas}
              </dd>
            </div>
            <div>
              <dt className="eyebrow" style={{ fontSize: '0.66rem' }}>
                {lang === 'hi' ? 'रक्त आपूर्ति' : 'Arterial Supply'}
              </dt>
              <dd style={{ margin: '2px 0 0', color: 'var(--ink-secondary)' }}>
                {selectedRegion.vascularSupply}
              </dd>
            </div>
          </dl>

          <div style={{ display: 'grid', gap: 14, fontSize: '0.92rem', lineHeight: 1.62 }}>
            <div>
              <h3 style={{ margin: '0 0 4px', fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: 'var(--ink-secondary)' }}>
                {lang === 'hi' ? 'संरचनात्मक सारांश' : 'Anatomical Overview'}
              </h3>
              <p style={{ margin: 0, color: 'var(--ink-primary)' }}>{t(selectedRegion.summary, lang)}</p>
            </div>
            <div>
              <h3 style={{ margin: '0 0 4px', fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: 'var(--ink-secondary)' }}>
                {lang === 'hi' ? 'प्रमुख कार्यात्मक भूमिका' : 'Primary Neurophysiological Functions'}
              </h3>
              <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>{t(selectedRegion.functions, lang)}</p>
            </div>
            <div>
              <h3 style={{ margin: '0 0 4px', fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: 'var(--ink-secondary)' }}>
                {lang === 'hi' ? 'नैदानिक एवं क्षति सहसंबंध' : 'Clinical & Lesion Correlations'}
              </h3>
              <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>{t(selectedRegion.clinicalCorrelation, lang)}</p>
            </div>
          </div>

          <button
            type="button"
            className="btn-primary"
            style={{ marginTop: 18, width: '100%', justifyContent: 'space-between' }}
            onClick={() => navigate({ view: 'domain', domainId: selectedRegion.linkedDomainId })}
          >
            <span>{lang === 'hi' ? 'संबंधित ज्ञान क्षेत्र खोलें' : 'Explore Linked Domain'}</span>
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
