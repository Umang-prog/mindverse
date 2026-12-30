import { useEffect, useState } from 'react';
import { ArrowUpRight, Bookmark, Play, RotateCcw, Zap } from 'lucide-react';
import { MonographDiagram } from '../../components/ScientificDiagrams';
import { LABS_CATALOG } from '../../data/metadata';
import { t, UI_STRINGS } from '../../i18n/uiStrings';
import { useAppStore } from '../../state/useAppStore';
import { MemoryScene } from '../../three/MemoryScene';

type MemoryModule = 'ltp' | 'working-memory' | 'consolidation';

export function MemoryLabView() {
  const { lang, navigate, isBookmarked, toggleBookmark, recordVisit } = useAppStore();
  const [module, setModule] = useState<MemoryModule>('ltp');

  // LTP Simulator state
  const [ltpStrength, setLtpStrength] = useState(20);
  const [isTetanus, setIsTetanus] = useState(false);

  // Working Memory Span state (Real live user trial)
  const [wmPhase, setWmPhase] = useState<'idle' | 'showing' | 'input' | 'result'>('idle');
  const [wmChunkMode, setWmChunkMode] = useState<'random' | 'chunked'>('random');
  const [wmLength, setWmLength] = useState(4);
  const [wmTarget, setWmTarget] = useState('');
  const [wmGuess, setWmGuess] = useState('');
  const [wmHistory, setWmHistory] = useState<{ len: number; mode: 'random' | 'chunked'; correct: boolean }[]>([]);

  // Consolidation timeline stage
  const [consolStage, setConsolStage] = useState(0);

  const labMeta = LABS_CATALOG.find((l) => l.id === 'memory-lab')!;
  const saved = isBookmarked('lab', 'memory-lab');

  useEffect(() => {
    recordVisit({
      kind: 'lab',
      labId: 'memory-lab',
      title: labMeta.title,
      subtitle: labMeta.subtitle,
    });
  }, [labMeta.subtitle, labMeta.title, recordVisit]);

  const triggerTetanus = () => {
    setIsTetanus(true);
    setLtpStrength((prev) => Math.min(100, prev + 28));
    setTimeout(() => setIsTetanus(false), 1800);
  };

  const applyLowFreq = () => {
    setIsTetanus(false);
    setLtpStrength((prev) => Math.max(0, prev - 22));
  };

  const startWmTrial = (nextLen = wmLength) => {
    let seq = '';
    if (wmChunkMode === 'random') {
      for (let i = 0; i < nextLen; i++) {
        seq += Math.floor(Math.random() * 10).toString();
      }
    } else {
      // Structured meaningful chunks (e.g., familiar triplets/years)
      const chunks = ['196', '204', '365', '747', '808', '512'];
      while (seq.length < nextLen) {
        seq += chunks[Math.floor(Math.random() * chunks.length)];
      }
      seq = seq.slice(0, nextLen);
    }
    setWmTarget(seq);
    setWmGuess('');
    setWmPhase('showing');
    setTimeout(() => {
      setWmPhase('input');
    }, 1700 + nextLen * 220);
  };

  const submitWmGuess = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = wmGuess.replace(/\s+/g, '');
    const correct = cleaned === wmTarget;
    setWmHistory((prev) => [...prev, { len: wmTarget.length, mode: wmChunkMode, correct }]);
    setWmPhase('result');
    if (correct) {
      setWmLength((l) => Math.min(12, l + 1));
    } else {
      setWmLength((l) => Math.max(3, l - 1));
    }
  };

  const epspPercent = Math.round(100 + ltpStrength * 0.95);
  const ampaReceptors = 2 + Math.round((ltpStrength / 100) * 6);

  const consolidationStages = [
    {
      time: { en: '0 – 30 Seconds · Prefrontal Persistence', hi: '0 – 30 सेकंड · अग्र-ललाट सक्रियता' },
      status: 'established' as const,
      mechanism: {
        en: 'Sensory cortex & dorsolateral PFC hold ~4 active chunks via recurrent firing and short-term synaptic calcium facilitation.',
        hi: 'संवेदी वल्कुट और dlPFC आवर्ती फायरिंग द्वारा ~4 इकाइयों को सक्रिय रखते हैं।',
      },
    },
    {
      time: { en: 'Hours · Hippocampal Sharp-Wave Ripples (NREM)', hi: 'घंटे · हिप्पोकैम्पल शार्प-वेव रिपल्स (NREM)' },
      status: 'established' as const,
      mechanism: {
        en: '150–250 Hz ripples replay wakeful cell assemblies coupled to thalamocortical sleep spindles, driving Late-LTP protein synthesis (CREB).',
        hi: 'निद्रा के दौरान 150–250 Hz रिपल्स जागृत अनुभवों को दोहराते हैं और CREB प्रोटीन संश्लेषण को प्रेरित करते हैं।',
      },
    },
    {
      time: { en: 'Months – Years · Neocortical Integration (Debated)', hi: 'महीने – वर्ष · नववल्कुटीय एकीकरण (विवादास्पद)' },
      status: 'debated' as const,
      mechanism: {
        en: 'Standard Consolidation Theory predicts complete hippocampal independence; Multiple Trace Theory argues rich episodic details keep relying on hippocampal indexing.',
        hi: 'मानक सिद्धांत पूर्ण स्वतंत्रता मानता है; बहु-अनुरेख सिद्धांत के अनुसार सजीव विवरण हिप्पोकैम्पस पर निर्भर बने रहते हैं।',
      },
    },
  ];

  return (
    <main className="lab-shell">
      <header style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 16 }}>
        <div>
          <span className="eyebrow">
            {lang === 'hi' ? 'प्रयोगशाला 03 · स्मृति एवं अंतर्ग्रथनी सुघट्यता' : 'Laboratory 03 · Memory & Plasticity'}
          </span>
          <h1 className="editorial-title" style={{ fontSize: 'clamp(1.6rem, 4vw, 2.3rem)', marginTop: 4 }}>
            {t(labMeta.title, lang)}
          </h1>
        </div>
        <button
          type="button"
          className={`bar-btn touch-target ${saved ? 'active' : ''}`}
          onClick={() =>
            toggleBookmark({
              kind: 'lab',
              labId: 'memory-lab',
              title: labMeta.title,
              subtitle: labMeta.subtitle,
            })
          }
        >
          <Bookmark size={15} />
          <span>{saved ? t(UI_STRINGS.savedBookmark, lang) : t(UI_STRINGS.saveBookmark, lang)}</span>
        </button>
      </header>

      <div className="tab-strip">
        {(
          [
            { id: 'ltp', en: '1. Synaptic LTP (3D)', hi: '1. अंतर्ग्रथनी LTP (3D)' },
            { id: 'working-memory', en: '2. Working Memory Span Trial', hi: '2. कार्यशील स्मृति परीक्षण' },
            { id: 'consolidation', en: '3. Consolidation Timeline', hi: '3. समेकन समय-रेखा' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`tab-pill touch-target ${module === tab.id ? 'active' : ''}`}
            onClick={() => setModule(tab.id)}
          >
            {lang === 'hi' ? tab.hi : tab.en}
          </button>
        ))}
      </div>

      {module === 'ltp' && (
        <div className="lab-grid">
          <div className="viewport-frame">
            <div className="viewport-overlay-top">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                <button type="button" className="btn-primary" style={{ minHeight: 38, padding: '6px 12px', fontSize: '0.8rem' }} onClick={triggerTetanus}>
                  <Zap size={14} />
                  <span>{lang === 'hi' ? '100 Hz टिटेनस (LTP)' : '100 Hz Tetanus (LTP)'}</span>
                </button>
                <button type="button" className="hud-chip" onClick={applyLowFreq}>
                  <span>{lang === 'hi' ? '1 Hz आवृत्ति (LTD)' : '1 Hz Low-Freq (LTD)'}</span>
                </button>
              </div>
              <div className="hud-chip">EPSP: {epspPercent}%</div>
            </div>
            <MemoryScene
              ltpStrength={ltpStrength}
              isTetanusActive={isTetanus}
              fallback={<MonographDiagram id="ltp-synapse" lang={lang} />}
            />
          </div>

          <aside className="lab-panel">
            <div className="epistemic-badge established" style={{ marginBottom: 12 }}>
              {t(UI_STRINGS.epistemicLabels.established, lang)}
            </div>
            <h2 className="editorial-title" style={{ fontSize: '1.4rem' }}>
              {lang === 'hi' ? 'NMDA संयोग एवं AMPA अंतःस्थापन' : 'NMDA Coincidence & AMPA Insertion'}
            </h2>
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.92rem', lineHeight: 1.62 }}>
              {lang === 'hi'
                ? 'उच्च-आवृत्ति उत्तेजना (100 Hz) पोस्टसिनेप्टिक झिल्ली को विध्रुवित कर NMDA चैनल से Mg²⁺ अवरोध हटाती है। भीतर आने वाला Ca²⁺ CaMKII को सक्रिय करता है, जिससे नए AMPA रिसेप्टर्स जुड़ते हैं और द्रुमाश्म काँटा संरचनात्मक रूप से बड़ा होता है।'
                : 'High-frequency tetanus (100 Hz) depolarizes the spine enough to expel Mg²⁺ from NMDA pores. Ca²⁺ influx activates CaMKII, driving GluA1 AMPA receptor trafficking and F-actin spine enlargement.'}
            </p>
            <dl style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, padding: '12px 0', borderTop: '1px solid var(--border-hairline)', borderBottom: '1px solid var(--border-hairline)' }}>
              <div>
                <dt className="eyebrow" style={{ fontSize: '0.66rem' }}>EPSP Amplitude</dt>
                <dd className="mono-metric" style={{ margin: '4px 0 0', fontSize: '1.2rem' }}>{epspPercent}%</dd>
              </div>
              <div>
                <dt className="eyebrow" style={{ fontSize: '0.66rem' }}>AMPA Clusters</dt>
                <dd className="mono-metric" style={{ margin: '4px 0 0', fontSize: '1.2rem' }}>{ampaReceptors} units</dd>
              </div>
            </dl>
            <button
              type="button"
              className="btn-primary"
              style={{ marginTop: 16, width: '100%', justifyContent: 'space-between' }}
              onClick={() => navigate({ view: 'topic', domainId: 'memory-learning', topicId: 'molecular-mechanisms-ltp' })}
            >
              <span>{lang === 'hi' ? 'आणविक LTP लेख पढ़ें' : 'Read Molecular LTP Monograph'}</span>
              <ArrowUpRight size={16} />
            </button>
          </aside>
        </div>
      )}

      {module === 'working-memory' && (
        <section className="lab-panel" style={{ maxWidth: 680 }}>
          <div className="epistemic-badge established" style={{ marginBottom: 10 }}>
            {lang === 'hi' ? 'वास्तविक संज्ञानात्मक प्रयोग' : 'Live Empirical Trial'}
          </div>
          <h2 className="editorial-title" style={{ fontSize: '1.45rem', marginBottom: 8 }}>
            {lang === 'hi' ? 'कार्यशील स्मृति विस्तार एवं चंकिंग परीक्षण' : 'Working Memory Span & Chunking Experiment'}
          </h2>
          <p style={{ color: 'var(--ink-secondary)', fontSize: '0.92rem', marginBottom: 16 }}>
            {lang === 'hi'
              ? 'यादृच्छिक अंकों (Cowan की ~4 इकाई सीमा) बनाम 3-अंकीय सार्थक चंक अनुक्रमों में अपनी वास्तविक स्मरण क्षमता की तुलना करें।'
              : 'Compare your immediate recall span on unchunked random digits (Cowan’s ~4-slot limit) vs. structured 3-digit chunks.'}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
            <button
              type="button"
              className={`hud-chip touch-target ${wmChunkMode === 'random' ? 'active' : ''}`}
              onClick={() => {
                setWmChunkMode('random');
                setWmPhase('idle');
              }}
            >
              {lang === 'hi' ? 'यादृच्छिक अंक' : 'Random Digits'}
            </button>
            <button
              type="button"
              className={`hud-chip touch-target ${wmChunkMode === 'chunked' ? 'active' : ''}`}
              onClick={() => {
                setWmChunkMode('chunked');
                setWmPhase('idle');
              }}
            >
              {lang === 'hi' ? 'संरचित चंकिंग (3-अंक)' : 'Structured Chunks (3-digit)'}
            </button>
          </div>

          <div style={{ padding: 24, border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius-sm)', background: 'rgba(4,6,11,0.72)', textAlign: 'center', minHeight: 150, display: 'grid', placeItems: 'center' }}>
            {wmPhase === 'idle' && (
              <button type="button" className="btn-primary" onClick={() => startWmTrial(wmLength)}>
                <Play size={15} />
                <span>
                  {lang === 'hi' ? `${wmLength} अंकों का परीक्षण प्रारंभ करें` : `Begin ${wmLength}-Digit Trial`}
                </span>
              </button>
            )}

            {wmPhase === 'showing' && (
              <div>
                <div className="eyebrow" style={{ marginBottom: 8 }}>
                  {lang === 'hi' ? 'याद रखें' : 'Encode Sequence'}
                </div>
                <div className="mono-metric" style={{ fontSize: '2rem', letterSpacing: wmChunkMode === 'chunked' ? '0.12em' : '0.24em', color: 'var(--accent-cyan)' }}>
                  {wmChunkMode === 'chunked'
                    ? wmTarget.match(/.{1,3}/g)?.join(' · ')
                    : wmTarget}
                </div>
              </div>
            )}

            {wmPhase === 'input' && (
              <form onSubmit={submitWmGuess} style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%', maxWidth: 320 }}>
                <label htmlFor="wm-recall" className="eyebrow">
                  {lang === 'hi' ? 'अनुक्रम लिखें' : 'Recall Digits'}
                </label>
                <input
                  id="wm-recall"
                  type="text"
                  inputMode="numeric"
                  autoFocus
                  value={wmGuess}
                  onChange={(e) => setWmGuess(e.target.value)}
                  placeholder="e.g. 4829"
                  style={{
                    padding: '10px 14px',
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border-strong)',
                    borderRadius: 'var(--radius-sm)',
                    textAlign: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.2rem',
                  }}
                />
                <button type="submit" className="btn-primary" style={{ justifyContent: 'center' }}>
                  {lang === 'hi' ? 'जाँचें' : 'Verify Recall'}
                </button>
              </form>
            )}

            {wmPhase === 'result' && (
              <div style={{ display: 'grid', gap: 10 }}>
                <div className="mono-metric" style={{ color: wmHistory[wmHistory.length - 1]?.correct ? 'var(--accent-emerald)' : 'var(--accent-amber)', fontSize: '1rem' }}>
                  {wmHistory[wmHistory.length - 1]?.correct
                    ? lang === 'hi'
                      ? `सटीक स्मरण (${wmTarget})`
                      : `Accurate Recall (${wmTarget})`
                    : lang === 'hi'
                    ? `अंतर: लक्ष्य ${wmTarget} · आपका उत्तर ${wmGuess || '—'}`
                    : `Mismatch: Target ${wmTarget} · Yours ${wmGuess || '—'}`}
                </div>
                <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                  <button type="button" className="btn-primary" onClick={() => startWmTrial(wmLength)}>
                    <RotateCcw size={14} />
                    <span>{lang === 'hi' ? `अगला (${wmLength} अंक)` : `Next Trial (${wmLength} digits)`}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {wmHistory.length > 0 && (
            <div style={{ marginTop: 16, fontSize: '0.82rem', color: 'var(--ink-secondary)' }} className="mono-metric">
              {lang === 'hi' ? 'पूर्ण परीक्षण:' : 'Recorded Trials:'} {wmHistory.length} ·{' '}
              {lang === 'hi' ? 'अधिकतम सटीक लंबाई:' : 'Max Accurate Span:'}{' '}
              {Math.max(0, ...wmHistory.filter((h) => h.correct).map((h) => h.len))}
            </div>
          )}
        </section>
      )}

      {module === 'consolidation' && (
        <section className="lab-panel" style={{ maxWidth: 740 }}>
          <h2 className="editorial-title" style={{ fontSize: '1.4rem', marginBottom: 14 }}>
            {lang === 'hi' ? 'हिप्पोकैम्पल-नववल्कुटीय समेकन समय-रेखा' : 'Hippocampal–Neocortical Consolidation Timeline'}
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
            {consolidationStages.map((st, idx) => (
              <button
                key={idx}
                type="button"
                className={`hud-chip touch-target ${consolStage === idx ? 'active' : ''}`}
                onClick={() => setConsolStage(idx)}
              >
                {t(st.time, lang).split(' · ')[0]}
              </button>
            ))}
          </div>
          <div className="ref-card">
            <div className={`epistemic-badge ${consolidationStages[consolStage].status}`} style={{ marginBottom: 8 }}>
              {t(UI_STRINGS.epistemicLabels[consolidationStages[consolStage].status], lang)}
            </div>
            <h3 style={{ margin: '0 0 8px', fontSize: '1.08rem', fontFamily: 'var(--font-serif)' }}>
              {t(consolidationStages[consolStage].time, lang)}
            </h3>
            <p style={{ margin: 0, color: 'var(--ink-secondary)', lineHeight: 1.64 }}>
              {t(consolidationStages[consolStage].mechanism, lang)}
            </p>
          </div>
          <MonographDiagram id="working-memory" lang={lang} />
        </section>
      )}
    </main>
  );
}
