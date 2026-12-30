import { useEffect, useState } from 'react';
import { ArrowUpRight, Bookmark } from 'lucide-react';
import { BrainFallbackSvg } from '../../components/ScientificDiagrams';
import { LABS_CATALOG } from '../../data/metadata';
import { t, UI_STRINGS } from '../../i18n/uiStrings';
import { useAppStore } from '../../state/useAppStore';
import {
  ConsciousnessScene,
  type ConsciousnessModelId,
} from '../../three/ConsciousnessScene';
import type { EpistemicStatus, LocalizedText } from '../../types/knowledge';

interface TheorySpec {
  id: ConsciousnessModelId;
  name: LocalizedText;
  proponents: string;
  status: EpistemicStatus;
  locus: LocalizedText;
  signature: LocalizedText;
  summary: LocalizedText;
  cogitateOutcome: LocalizedText;
}

const CONSCIOUSNESS_MODELS: TheorySpec[] = [
  {
    id: 'gnwt',
    name: { en: 'Global Neuronal Workspace (GNWT)', hi: 'वैश्विक तंत्रिका कार्यक्षेत्र (GNWT)' },
    proponents: 'Baars, Dehaene, Changeux',
    status: 'debated',
    locus: {
      en: 'Long-range Frontoparietal Pyramidal Hubs (dlPFC, ACC, Parietal)',
      hi: 'दीर्घ-दूरी फ्रंटोपैरिएटल पिरामिडल हब (dlPFC, ACC, पार्श्विका)',
    },
    signature: {
      en: 'Late (~300 ms) nonlinear cortical "ignition", P3b wave, and burst at stimulus onset & offset',
      hi: '~300 ms पर गैर-रैखिक प्रज्वलन, P3b तरंग और उद्दीपन प्रारंभ-समाप्ति पर सक्रियता',
    },
    summary: {
      en: 'Sensory modules process stimuli unconsciously until global workspace amplification broadcasts representations to executive, memory, and verbal report networks.',
      hi: 'संवेदी मॉड्यूल अचेतन रूप से संकेत संसाधित करते हैं जब तक वैश्विक कार्यक्षेत्र प्रवर्धन उन्हें कार्यकारी और भाषायी नेटवर्कों तक प्रसारित न कर दे।',
    },
    cogitateOutcome: {
      en: 'Cogitate (2023–2025) observed stimulus-onset prefrontal decoding as predicted, but did not consistently find the predicted stimulus-offset ignition burst.',
      hi: 'Cogitate परीक्षण में उद्दीपन प्रारंभ पर प्रीफ्रंटल डिकोडिंग मिली, पर समाप्ति पर अपेक्षित प्रज्वलन विस्फोट निरंतर नहीं मिला।',
    },
  },
  {
    id: 'iit',
    name: { en: 'Integrated Information Theory (IIT 4.0)', hi: 'एकीकृत सूचना सिद्धांत (IIT 4.0)' },
    proponents: 'Giulio Tononi, Christof Koch',
    status: 'debated',
    locus: {
      en: 'Posterior Cortical "Hot Zone" (Temporo-Parieto-Occipital Grid)',
      hi: 'पश्च वल्कुटीय "हॉट ज़ोन" (शंख-पार्श्विका-पश्चकपाल ग्रिड)',
    },
    signature: {
      en: 'Sustained content-specific activity and high-frequency synchrony across posterior sensory cortex throughout percept duration',
      hi: 'अनुभूति की पूरी अवधि में पश्च संवेदी वल्कुट में निरंतर विषय-विशिष्ट सक्रियता और उच्च-आवृत्ति समन्वयन',
    },
    summary: {
      en: 'Identifies consciousness with a physical substrate’s maximal irreducible cause-effect structure (Φ), predicting frontal report networks are unnecessary for raw experience.',
      hi: 'चेतना को भौतिक तंत्र की अपरिवर्तनीय एकीकृत कार्य-कारण संरचना (Φ) मानता है; रिपोर्ट नेटवर्क को आनुभविक चेतना के लिए आवश्यक नहीं मानता।',
    },
    cogitateOutcome: {
      en: 'Cogitate observed sustained posterior stimulus decoding matching IIT, yet failed to observe sustained long-range posterior gamma synchronization.',
      hi: 'Cogitate में पश्च वल्कुटीय निरंतर डिकोडिंग मिली, किंतु दीर्घ-दूरी गामा समन्वयन की भविष्यवाणी पूरी तरह सिद्ध नहीं हुई।',
    },
  },
  {
    id: 'predictive',
    name: { en: 'Predictive Processing / Beast Machine', hi: 'पूर्वानुमानित प्रसंस्करण एवं आत्म-मॉडल' },
    proponents: 'Karl Friston, Anil Seth, Andy Clark',
    status: 'hypothesis',
    locus: {
      en: 'Laminar Cortical Hierarchy + Interoceptive Insula',
      hi: 'स्तरीय वल्कुटीय पदानुक्रम एवं आंतरिक इंसुला',
    },
    signature: {
      en: 'Top-down generative expectations sculpted by precision-weighted bottom-up prediction errors',
      hi: 'यथार्थता-भारित पूर्वानुमान त्रुटियों द्वारा निरंतर अद्यतन होते शीर्ष-पाद जनरेटिव मॉडल',
    },
    summary: {
      en: 'Frames conscious perception as "controlled hallucination" and embodied emotional selfhood as predictive allostatic regulation of internal bodily states.',
      hi: 'सचेत अनुभूति को "नियंत्रित पूर्वानुमान" और आत्म-बोध को आंतरिक शारीरिक अवस्थाओं के नियमन के रूप में समझाता है।',
    },
    cogitateOutcome: {
      en: 'Provides an integrative computational vocabulary compatible with local recurrency, though specific conscious threshold rules remain under formalization.',
      hi: 'गणनात्मक रूप से अत्यंत प्रभावशाली, यद्यपि सचेत बनाम अचेतन सीमा का सटीक नियम अभी विकसित हो रहा है।',
    },
  },
  {
    id: 'hot',
    name: { en: 'Higher-Order Thought & Attention Schema', hi: 'उच्च-क्रम विचार एवं अवधान स्कीमा सिद्धांत' },
    proponents: 'David Rosenthal, Hakwan Lau, Michael Graziano',
    status: 'debated',
    locus: {
      en: 'Lateral Prefrontal Meta-Representational Cortex & TPJ',
      hi: 'पार्श्व प्रीफ्रंटल मेटा-निरूपण वल्कुट एवं TPJ',
    },
    signature: {
      en: 'Metacognitive prefrontal re-representation indexing first-order sensory states',
      hi: 'प्रथम-क्रम संवेदी अवस्थाओं की निगरानी करने वाला मेटा-संज्ञानात्मक प्रीफ्रंटल संकेतन',
    },
    summary: {
      en: 'Argues a sensory representation becomes conscious only when targeted by a higher-order mental state or internal attention-control schema.',
      hi: 'प्रस्तावित करता है कि कोई संवेदी संकेत तभी सचेत होता है जब उच्च-क्रम मानसिक अवस्था या अवधान स्कीमा उसे लक्षित करे।',
    },
    cogitateOutcome: {
      en: 'Explains dissociations in blindsight and metacognitive confidence deficits; criticized over whether infants/animals require prefrontal meta-thoughts for pain.',
      hi: 'ब्लाइंडसाइट की व्याख्या करता है; पर शिशुओं व पशुओं में संवेदना हेतु प्रीफ्रंटल आवश्यकता पर बहस है।',
    },
  },
];

export function ConsciousnessExplorerView() {
  const { lang, navigate, isBookmarked, toggleBookmark, recordVisit } = useAppStore();
  const [selectedId, setSelectedId] = useState<ConsciousnessModelId>('gnwt');

  const labMeta = LABS_CATALOG.find((l) => l.id === 'consciousness-explorer')!;
  const current = CONSCIOUSNESS_MODELS.find((m) => m.id === selectedId) ?? CONSCIOUSNESS_MODELS[0];
  const saved = isBookmarked('lab', 'consciousness-explorer');

  useEffect(() => {
    recordVisit({
      kind: 'lab',
      labId: 'consciousness-explorer',
      title: labMeta.title,
      subtitle: labMeta.subtitle,
    });
  }, [labMeta.subtitle, labMeta.title, recordVisit]);

  return (
    <main className="lab-shell">
      <header style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 16 }}>
        <div>
          <span className="eyebrow">
            {lang === 'hi' ? 'प्रयोगशाला 04 · चेतना एवं NCC' : 'Laboratory 04 · Consciousness & NCC'}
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
              labId: 'consciousness-explorer',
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
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {CONSCIOUSNESS_MODELS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`hud-chip ${selectedId === m.id ? 'active' : ''}`}
                    onClick={() => setSelectedId(m.id)}
                  >
                    {m.id.toUpperCase()}
                  </button>
                ))}
              </div>
              <div className={`epistemic-badge ${current.status}`}>
                {t(UI_STRINGS.epistemicLabels[current.status], lang)}
              </div>
            </div>

            <ConsciousnessScene
              model={selectedId}
              fallback={<BrainFallbackSvg lang={lang} />}
            />
          </div>
        </section>

        <aside className="lab-panel">
          <div className={`epistemic-badge ${current.status}`} style={{ marginBottom: 12 }}>
            {t(UI_STRINGS.epistemicLabels[current.status], lang)}
          </div>
          <h2 className="editorial-title" style={{ fontSize: '1.45rem' }}>
            {t(current.name, lang)}
          </h2>
          <p className="mono-metric" style={{ fontSize: '0.76rem', color: 'var(--accent-cyan)', margin: '6px 0 14px' }}>
            {current.proponents}
          </p>

          <div style={{ display: 'grid', gap: 14, fontSize: '0.92rem', lineHeight: 1.62 }}>
            <div>
              <h3 style={{ margin: '0 0 4px', fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--ink-secondary)' }}>
                {lang === 'hi' ? 'प्रस्तावित तंत्रिका केंद्र' : 'Predicted Anatomical Locus'}
              </h3>
              <p style={{ margin: 0 }}>{t(current.locus, lang)}</p>
            </div>
            <div>
              <h3 style={{ margin: '0 0 4px', fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--ink-secondary)' }}>
                {lang === 'hi' ? 'प्रमुख तंत्रिका संकेत' : 'Electrophysiological Signature'}
              </h3>
              <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>{t(current.signature, lang)}</p>
            </div>
            <div>
              <h3 style={{ margin: '0 0 4px', fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--ink-secondary)' }}>
                {lang === 'hi' ? 'सैद्धांतिक व्याख्या' : 'Theoretical Mechanism'}
              </h3>
              <p style={{ margin: 0, color: 'var(--ink-primary)' }}>{t(current.summary, lang)}</p>
            </div>
            <div style={{ padding: 12, background: 'rgba(139, 92, 246, 0.08)', border: '1px solid rgba(139, 92, 246, 0.25)', borderRadius: 'var(--radius-sm)' }}>
              <h3 style={{ margin: '0 0 4px', fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: '#c4b5fd' }}>
                {lang === 'hi' ? 'प्रतिकूल प्रयोगात्मक प्रमाण (Cogitate)' : 'Adversarial Testing (Cogitate Evidence)'}
              </h3>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                {t(current.cogitateOutcome, lang)}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="btn-primary"
            style={{ marginTop: 18, width: '100%', justifyContent: 'space-between' }}
            onClick={() => navigate({ view: 'domain', domainId: 'consciousness' })}
          >
            <span>{lang === 'hi' ? 'चेतना ज्ञान क्षेत्र पढ़ें' : 'Open Consciousness Domain'}</span>
            <ArrowUpRight size={16} />
          </button>
        </aside>
      </div>
    </main>
  );
}
