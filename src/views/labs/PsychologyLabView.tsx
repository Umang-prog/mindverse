import { useEffect, useMemo, useRef, useState } from 'react';
import { Bookmark, Play, RotateCcw } from 'lucide-react';
import { LABS_CATALOG } from '../../data/metadata';
import { t, UI_STRINGS } from '../../i18n/uiStrings';
import { useAppStore } from '../../state/useAppStore';

type PsychModule = 'stroop' | 'visual-search' | 'decision-bias';

interface StroopTrial {
  wordIdx: number;
  inkIdx: number;
  congruent: boolean;
}

const STROOP_COLORS = [
  { id: 'cyan', label: { en: 'CYAN', hi: 'नीला' }, hex: '#38bdf8' },
  { id: 'amber', label: { en: 'AMBER', hi: 'पीला' }, hex: '#f59e0b' },
  { id: 'emerald', label: { en: 'GREEN', hi: 'हरा' }, hex: '#34d399' },
  { id: 'crimson', label: { en: 'RED', hi: 'लाल' }, hex: '#f87171' },
];

export function PsychologyLabView() {
  const { lang, isBookmarked, toggleBookmark, recordVisit } = useAppStore();
  const [module, setModule] = useState<PsychModule>('stroop');

  // 1. Stroop Experiment State
  const [stroopTrials, setStroopTrials] = useState<StroopTrial[]>([]);
  const [stroopIndex, setStroopIndex] = useState<number>(-1);
  const [stroopResults, setStroopResults] = useState<{ congruent: boolean; rt: number; correct: boolean }[]>([]);
  const trialStartRef = useRef<number>(0);

  // 2. Visual Search (Feature vs Conjunction)
  const [searchMode, setSearchMode] = useState<'feature' | 'conjunction'>('feature');
  const [searchActive, setSearchActive] = useState(false);
  const [searchItems, setSearchItems] = useState<{ shape: 'circle' | 'square'; color: string; isTarget: boolean }[]>([]);
  const [searchResults, setSearchResults] = useState<{ mode: 'feature' | 'conjunction'; rt: number; size: number }[]>([]);
  const searchStartRef = useRef<number>(0);

  // 3. Framing & Base-Rate Calibration
  const [frameChoice, setFrameChoice] = useState<string | null>(null);
  const [baseRateAnswer, setBaseRateAnswer] = useState<string | null>(null);

  const labMeta = LABS_CATALOG.find((l) => l.id === 'psychology-lab')!;
  const saved = isBookmarked('lab', 'psychology-lab');

  useEffect(() => {
    recordVisit({
      kind: 'lab',
      labId: 'psychology-lab',
      title: labMeta.title,
      subtitle: labMeta.subtitle,
    });
  }, [labMeta.subtitle, labMeta.title, recordVisit]);

  const startStroopRun = () => {
    const generated: StroopTrial[] = Array.from({ length: 10 }, (_, i) => {
      const congruent = i % 2 === 0;
      const inkIdx = Math.floor(Math.random() * 4);
      const wordIdx = congruent ? inkIdx : (inkIdx + 1 + Math.floor(Math.random() * 3)) % 4;
      return { wordIdx, inkIdx, congruent };
    }).sort(() => Math.random() - 0.5);
    setStroopTrials(generated);
    setStroopResults([]);
    setStroopIndex(0);
    trialStartRef.current = performance.now();
  };

  const handleStroopAnswer = (chosenInkIdx: number) => {
    const rt = Math.round(performance.now() - trialStartRef.current);
    const current = stroopTrials[stroopIndex];
    if (!current) return;
    setStroopResults((prev) => [
      ...prev,
      { congruent: current.congruent, rt, correct: chosenInkIdx === current.inkIdx },
    ]);
    if (stroopIndex + 1 < stroopTrials.length) {
      setStroopIndex(stroopIndex + 1);
      trialStartRef.current = performance.now();
    } else {
      setStroopIndex(stroopTrials.length);
    }
  };

  const stroopSummary = useMemo(() => {
    const cong = stroopResults.filter((r) => r.congruent && r.correct);
    const incong = stroopResults.filter((r) => !r.congruent && r.correct);
    const avg = (arr: typeof stroopResults) =>
      arr.length ? Math.round(arr.reduce((s, a) => s + a.rt, 0) / arr.length) : null;
    const meanC = avg(cong);
    const meanI = avg(incong);
    const acc = stroopResults.length
      ? Math.round((stroopResults.filter((r) => r.correct).length / stroopResults.length) * 100)
      : 0;
    return {
      meanC,
      meanI,
      interference: meanC !== null && meanI !== null ? meanI - meanC : null,
      acc,
    };
  }, [stroopResults]);

  const startVisualSearch = (mode: 'feature' | 'conjunction', size = 16) => {
    setSearchMode(mode);
    const targetIdx = Math.floor(Math.random() * size);
    const items = Array.from({ length: size }, (_, idx) => {
      if (idx === targetIdx) {
        return { shape: 'circle' as const, color: '#38bdf8', isTarget: true };
      }
      if (mode === 'feature') {
        // Distractors differ purely by color (amber circles) -> parallel pop-out
        return { shape: 'circle' as const, color: '#f59e0b', isTarget: false };
      }
      // Conjunction: mix of amber circles and cyan squares -> serial search for cyan circle
      return idx % 2 === 0
        ? { shape: 'circle' as const, color: '#f59e0b', isTarget: false }
        : { shape: 'square' as const, color: '#38bdf8', isTarget: false };
    });
    setSearchItems(items);
    setSearchActive(true);
    searchStartRef.current = performance.now();
  };

  const handleSearchClick = (isTarget: boolean) => {
    if (!isTarget) return;
    const rt = Math.round(performance.now() - searchStartRef.current);
    setSearchResults((prev) => [...prev, { mode: searchMode, rt, size: searchItems.length }]);
    setSearchActive(false);
  };

  return (
    <main className="lab-shell">
      <header style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 16 }}>
        <div>
          <span className="eyebrow">
            {lang === 'hi' ? 'प्रयोगशाला 05 · प्रयोगात्मक मनोभौतिकी' : 'Laboratory 05 · Experimental Psychophysics'}
          </span>
          <h1 className="editorial-title" style={{ fontSize: 'clamp(1.6rem, 4vw, 2.3rem)', marginTop: 4 }}>
            {t(labMeta.title, lang)}
          </h1>
          <p style={{ margin: '6px 0 0', color: 'var(--ink-secondary)', maxWidth: '64ch', fontSize: '0.92rem' }}>
            {t(labMeta.epistemicNotice, lang)}
          </p>
        </div>
        <button
          type="button"
          className={`bar-btn touch-target ${saved ? 'active' : ''}`}
          onClick={() =>
            toggleBookmark({
              kind: 'lab',
              labId: 'psychology-lab',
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
            { id: 'stroop', en: '1. Stroop Interference', hi: '1. स्ट्रूप हस्तक्षेप' },
            { id: 'visual-search', en: '2. Feature vs. Conjunction Search', hi: '2. दृश्य खोज प्रतिमान' },
            { id: 'decision-bias', en: '3. Framing & Base-Rate Calibration', hi: '3. निर्णय अभिनति एवं बेस-रेट' },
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

      {module === 'stroop' && (
        <section className="lab-panel" style={{ maxWidth: 680 }}>
          <h2 className="editorial-title" style={{ fontSize: '1.4rem', marginBottom: 6 }}>
            {lang === 'hi' ? 'स्ट्रूप रंग-शब्द हस्तक्षेप कार्य (Stroop, 1935)' : 'Stroop Color–Word Interference (Stroop, 1935)'}
          </h2>
          <p style={{ color: 'var(--ink-secondary)', fontSize: '0.92rem', marginBottom: 18 }}>
            {lang === 'hi'
              ? 'लिखे गए शब्द को अनदेखा करें और केवल अक्षर के वास्तविक रंग (Ink Color) वाले बटन को जितनी जल्दी हो सके दबाएँ।'
              : 'Ignore the written word meaning and tap the button matching the physical INK COLOR as rapidly and accurately as possible.'}
          </p>

          {stroopIndex === -1 && (
            <button type="button" className="btn-primary" onClick={startStroopRun}>
              <Play size={15} />
              <span>{lang === 'hi' ? '10 परीक्षण प्रारंभ करें' : 'Start 10-Trial Run'}</span>
            </button>
          )}

          {stroopIndex >= 0 && stroopIndex < stroopTrials.length && (
            <div style={{ textAlign: 'center', padding: '26px 12px', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius-sm)', background: 'rgba(4,6,11,0.75)' }}>
              <div className="eyebrow" style={{ marginBottom: 12 }}>
                {lang === 'hi' ? `परीक्षण ${stroopIndex + 1} / ${stroopTrials.length}` : `Trial ${stroopIndex + 1} of ${stroopTrials.length}`}
              </div>
              <div
                style={{
                  fontSize: '2.5rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  color: STROOP_COLORS[stroopTrials[stroopIndex].inkIdx].hex,
                  marginBottom: 24,
                }}
              >
                {STROOP_COLORS[stroopTrials[stroopIndex].wordIdx].label[lang]}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10, maxWidth: 340, margin: '0 auto' }}>
                {STROOP_COLORS.map((col, idx) => (
                  <button
                    key={col.id}
                    type="button"
                    className="btn-secondary touch-target"
                    style={{ justifyContent: 'center', borderColor: col.hex, color: col.hex }}
                    onClick={() => handleStroopAnswer(idx)}
                  >
                    {col.label[lang]}
                  </button>
                ))}
              </div>
            </div>
          )}

          {stroopIndex === stroopTrials.length && stroopTrials.length > 0 && (
            <div className="ref-card">
              <h3 className="eyebrow" style={{ marginBottom: 12 }}>
                {lang === 'hi' ? 'आपका वास्तविक प्रतिक्रिया-काल परिणाम' : 'Measured Reaction-Time Telemetry'}
              </h3>
              <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 12, margin: 0 }}>
                <div>
                  <dt style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{lang === 'hi' ? 'संगत औसत' : 'Congruent Mean'}</dt>
                  <dd className="mono-metric" style={{ margin: '4px 0 0', fontSize: '1.25rem' }}>{stroopSummary.meanC ?? '—'} ms</dd>
                </div>
                <div>
                  <dt style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{lang === 'hi' ? 'असंगत औसत' : 'Incongruent Mean'}</dt>
                  <dd className="mono-metric" style={{ margin: '4px 0 0', fontSize: '1.25rem' }}>{stroopSummary.meanI ?? '—'} ms</dd>
                </div>
                <div>
                  <dt style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{lang === 'hi' ? 'हस्तक्षेप लागत' : 'Interference Cost'}</dt>
                  <dd className="mono-metric" style={{ margin: '4px 0 0', fontSize: '1.25rem', color: 'var(--accent-cyan)' }}>
                    {stroopSummary.interference !== null ? `${stroopSummary.interference > 0 ? '+' : ''}${stroopSummary.interference} ms` : '—'}
                  </dd>
                </div>
                <div>
                  <dt style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{lang === 'hi' ? 'सटीकता' : 'Accuracy'}</dt>
                  <dd className="mono-metric" style={{ margin: '4px 0 0', fontSize: '1.25rem' }}>{stroopSummary.acc}%</dd>
                </div>
              </dl>
              <button type="button" className="btn-primary" style={{ marginTop: 16 }} onClick={startStroopRun}>
                <RotateCcw size={14} />
                <span>{lang === 'hi' ? 'पुनः परीक्षण करें' : 'Run Again'}</span>
              </button>
            </div>
          )}
        </section>
      )}

      {module === 'visual-search' && (
        <section className="lab-panel" style={{ maxWidth: 680 }}>
          <h2 className="editorial-title" style={{ fontSize: '1.4rem', marginBottom: 6 }}>
            {lang === 'hi' ? 'लक्षण बनाम संयोजन दृश्य खोज (Treisman, 1980)' : 'Feature vs. Conjunction Visual Search (Treisman, 1980)'}
          </h2>
          <p style={{ color: 'var(--ink-secondary)', fontSize: '0.92rem', marginBottom: 14 }}>
            {lang === 'hi'
              ? 'लक्ष्य: नीला वृत्त (Cyan Circle) खोजकर उस पर टैप करें। एकल-लक्षण पॉप-आउट और संयुक्त खोज में समय अंतर देखें।'
              : 'Target: Locate and tap the single CYAN CIRCLE. Compare parallel pop-out (Feature) against serial attention binding (Conjunction).'}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            <button type="button" className="btn-primary" onClick={() => startVisualSearch('feature', 16)}>
              {lang === 'hi' ? '1. लक्षण खोज (16 वस्तुएँ)' : '1. Feature Search (16 items)'}
            </button>
            <button type="button" className="btn-secondary" onClick={() => startVisualSearch('conjunction', 16)}>
              {lang === 'hi' ? '2. संयोजन खोज (16 वस्तुएँ)' : '2. Conjunction Search (16 items)'}
            </button>
          </div>

          {searchActive && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: 14,
                padding: 20,
                border: '1px solid var(--border-strong)',
                borderRadius: 'var(--radius-sm)',
                background: '#04060b',
                justifyItems: 'center',
              }}
            >
              {searchItems.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={item.isTarget ? 'Target cyan circle' : 'Distractor'}
                  onClick={() => handleSearchClick(item.isTarget)}
                  style={{
                    width: 44,
                    height: 44,
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <span
                    style={{
                      width: 24,
                      height: 24,
                      background: item.color,
                      borderRadius: item.shape === 'circle' ? '50%' : '3px',
                      display: 'block',
                    }}
                  />
                </button>
              ))}
            </div>
          )}

          {searchResults.length > 0 && (
            <div className="ref-card" style={{ marginTop: 14 }}>
              <div className="eyebrow" style={{ marginBottom: 8 }}>
                {lang === 'hi' ? 'खोज समय अभिलेख' : 'Measured Search Latencies'}
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                {searchResults.slice(-6).map((res, i) => (
                  <li key={i}>
                    {res.mode.toUpperCase()} ({res.size} items): <strong style={{ color: 'var(--accent-cyan)' }}>{res.rt} ms</strong>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {module === 'decision-bias' && (
        <section className="lab-panel" style={{ maxWidth: 720, display: 'grid', gap: 20 }}>
          <div>
            <h2 className="editorial-title" style={{ fontSize: '1.35rem', marginBottom: 6 }}>
              {lang === 'hi' ? 'प्रॉस्पेक्ट थ्योरी एवं हानि-विमुखता (Kahneman & Tversky)' : 'Framing & Loss Aversion Probe (Kahneman & Tversky)'}
            </h2>
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.92rem' }}>
              {lang === 'hi'
                ? 'एक समुदाय में 600 लोगों को प्रभावित करने वाले प्रकोप के लिए दो समान सांख्यिकीय विकल्पों पर विचार करें:'
                : 'Consider an outbreak expected to affect 600 people. Choose between two mathematically identical expected values framed as survival:'}
            </p>
            <div style={{ display: 'grid', gap: 8, marginTop: 10 }}>
              <button
                type="button"
                className={`ref-card ${frameChoice === 'certain' ? 'active' : ''}`}
                style={{ textAlign: 'left', borderColor: frameChoice === 'certain' ? 'var(--accent-cyan)' : undefined }}
                onClick={() => setFrameChoice('certain')}
              >
                <strong>{lang === 'hi' ? 'विकल्प A: 200 लोग निश्चित रूप से बच जाएँगे।' : 'Program A: 200 people will be saved with certainty.'}</strong>
              </button>
              <button
                type="button"
                className={`ref-card ${frameChoice === 'risky' ? 'active' : ''}`}
                style={{ textAlign: 'left', borderColor: frameChoice === 'risky' ? 'var(--accent-cyan)' : undefined }}
                onClick={() => setFrameChoice('risky')}
              >
                <strong>
                  {lang === 'hi'
                    ? 'विकल्प B: 1/3 संभावना कि सभी 600 बचेंगे, 2/3 संभावना कि कोई नहीं बचेगा।'
                    : 'Program B: 1/3 probability all 600 are saved, 2/3 probability nobody is saved.'}
                </strong>
              </button>
            </div>
            {frameChoice && (
              <p style={{ marginTop: 10, fontSize: '0.88rem', color: 'var(--accent-cyan)' }}>
                {lang === 'hi'
                  ? 'वैज्ञानिक विश्लेषण: दोनों विकल्पों का अपेक्षित मान ठीक 200 जीवन है। "बचाव" फ्रेम में ~72% लोग निश्चित विकल्प A चुनते हैं, किंतु "400 निश्चित मृत्यु" के रूप में फ्रेम करने पर अधिकांश लोग जोखिमपूर्ण B चुन लेते हैं।'
                  : 'Analysis: Both programs have identical expected utility (200 lives saved). Under gain framing (~72% choose certain A), people exhibit risk aversion; when framed identically as "400 will die", the majority switch to risk-seeking B.'}
              </p>
            )}
          </div>

          <div style={{ borderTop: '1px solid var(--border-hairline)', paddingTop: 16 }}>
            <h3 className="editorial-title" style={{ fontSize: '1.25rem', marginBottom: 6 }}>
              {lang === 'hi' ? 'बायेसियन बेस-रेट उपेक्षा परीक्षण' : 'Bayesian Base-Rate Calibration'}
            </h3>
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>
              {lang === 'hi'
                ? 'यदि किसी दुर्लभ स्थिति का प्रचलन 1% (0.01) है, और एक परीक्षण की संवेदनशीलता 90% तथा मिथ्या-धनात्मक दर 9% है—तो धनात्मक परिणाम आने पर वास्तविक स्थिति होने की संभावना क्या है?'
                : 'A condition has a 1% base rate (P = 0.01). A screening test has 90% true-positive sensitivity and 9% false-positive rate. If a test comes back positive, what is the posterior probability?'}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
              {['~9%', '~50%', '~90%'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`hud-chip touch-target ${baseRateAnswer === opt ? 'active' : ''}`}
                  onClick={() => setBaseRateAnswer(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
            {baseRateAnswer && (
              <p style={{ marginTop: 10, fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                <strong style={{ color: 'var(--accent-emerald)' }}>P(Condition | +) ≈ 9.2%</strong> —{' '}
                {lang === 'hi'
                  ? '1000 लोगों में 10 वास्तविक मामले (9 सही धनात्मक) और 990 स्वस्थ लोगों में ~89 मिथ्या धनात्मक आते हैं: 9 / (9 + 89) ≈ 9.2%।'
                  : 'Out of 1,000 people: 10 true cases yield 9 true positives; 990 healthy individuals yield ~89 false positives. Posterior = 9 / (9 + 89) ≈ 9.2%.'}
              </p>
            )}
          </div>
        </section>
      )}
    </main>
  );
}
