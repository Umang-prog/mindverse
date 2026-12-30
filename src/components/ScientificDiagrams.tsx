import type { DiagramId, Language } from '../types/knowledge';

export function BrainFallbackSvg({ lang = 'en' }: { lang?: Language }) {
  return (
    <figure style={{ margin: 0, width: '100%', height: '100%', display: 'grid', placeItems: 'center', padding: 16 }}>
      <svg
        role="img"
        aria-label={lang === 'hi' ? 'मानव मस्तिष्क पार्श्व आरेख' : 'Human Brain Sagittal Schematic'}
        viewBox="0 0 360 260"
        style={{ maxWidth: 340, width: '100%', height: 'auto' }}
      >
        <defs>
          <radialGradient id="brainGlow" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#04060b" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="360" height="260" fill="url(#brainGlow)" />
        {/* Cortical contour */}
        <path
          d="M90,152 C62,140 58,96 82,66 C108,36 168,26 218,38 C268,50 296,88 292,128 C288,160 262,174 236,174 C216,174 202,164 190,164 C166,164 148,174 126,170 C108,166 98,156 90,152 Z"
          fill="rgba(30, 58, 108, 0.35)"
          stroke="#4f9cf9"
          strokeWidth="1.6"
        />
        {/* Corpus callosum */}
        <path
          d="M126,118 C148,92 206,90 228,118"
          fill="none"
          stroke="#bae6fd"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Thalamus & Hippocampus */}
        <ellipse cx="176" cy="132" rx="22" ry="13" fill="rgba(129, 140, 248, 0.4)" stroke="#818cf8" />
        {/* Cerebellum */}
        <ellipse cx="242" cy="182" rx="36" ry="24" fill="rgba(56, 189, 248, 0.2)" stroke="#7dd3fc" strokeWidth="1.3" />
        {/* Brainstem */}
        <path
          d="M178,156 C182,184 194,212 202,238 L220,234 C214,206 206,180 202,156 Z"
          fill="rgba(147, 197, 253, 0.24)"
          stroke="#93c5fd"
          strokeWidth="1.2"
        />
        <text x="180" y="250" textAnchor="middle" fill="#70829c" fontSize="10" fontFamily="monospace">
          {lang === 'hi' ? '2D शारीरिक संदर्भ आरेख (WebGL फॉलबैक)' : '2D Anatomical Reference Schematic'}
        </text>
      </svg>
    </figure>
  );
}

export function NeuronFallbackSvg({ lang = 'en' }: { lang?: Language }) {
  return (
    <figure style={{ margin: 0, width: '100%', height: '100%', display: 'grid', placeItems: 'center', padding: 16 }}>
      <svg
        role="img"
        aria-label={lang === 'hi' ? 'न्यूरॉन संरचना आरेख' : 'Multipolar Neuron Schematic'}
        viewBox="0 0 380 200"
        style={{ maxWidth: 360, width: '100%', height: 'auto' }}
      >
        <path d="M35,55 L75,92 M30,100 L72,100 M40,145 L75,108" stroke="#4f9cf9" strokeWidth="1.5" />
        <circle cx="92" cy="100" r="24" fill="rgba(56, 189, 248, 0.22)" stroke="#38bdf8" strokeWidth="1.6" />
        <circle cx="92" cy="100" r="9" fill="#93c5fd" />
        <line x1="116" y1="100" x2="310" y2="100" stroke="#6485b5" strokeWidth="3" />
        {[140, 190, 240, 290].map((x) => (
          <rect key={x} x={x} y="90" width="36" height="20" rx="8" fill="rgba(138, 165, 204, 0.35)" stroke="#7dd3fc" />
        ))}
        <circle cx="322" cy="100" r="10" fill="rgba(139, 92, 246, 0.45)" stroke="#a78bfa" />
        <text x="190" y="182" textAnchor="middle" fill="#70829c" fontSize="10" fontFamily="monospace">
          {lang === 'hi' ? 'मायेलिनेटेड न्यूरॉन (2D आरेख)' : 'Myelinated Neuron Schematic'}
        </text>
      </svg>
    </figure>
  );
}

export function MonographDiagram({ id, lang }: { id: DiagramId; lang: Language }) {
  return (
    <figure
      style={{
        margin: '28px 0',
        padding: '18px',
        border: '1px solid var(--border-hairline)',
        borderRadius: 'var(--radius-sm)',
        background: 'rgba(8, 13, 24, 0.72)',
      }}
    >
      {id === 'cortical-layers' && (
        <svg role="img" aria-label="Neocortical Layers I to VI" viewBox="0 0 560 230" style={{ width: '100%', height: 'auto' }}>
          {[
            { y: 18, h: 24, label: 'I · Molecular', desc: lang === 'hi' ? 'शीर्ष द्रुमाश्म एवं अंतर-वल्कुटीय तंतु' : 'Apical tufts & horizontal fibers', col: 'rgba(56,189,248,0.08)' },
            { y: 46, h: 32, label: 'II/III · Ext. Pyramidal', desc: lang === 'hi' ? 'अंतर-वल्कुटीय साहचर्य प्रक्षेपण' : 'Cortico-cortical association output', col: 'rgba(79,156,249,0.12)' },
            { y: 82, h: 34, label: 'IV · Internal Granular', desc: lang === 'hi' ? 'प्राथमिक थैलेमिक संवेदी निवेश' : 'Primary thalamic sensory input', col: 'rgba(52,211,153,0.14)' },
            { y: 120, h: 42, label: 'V · Internal Pyramidal', desc: lang === 'hi' ? 'उप-वल्कुटीय, बेसल गैंग्लिया व रीढ़ प्रक्षेपण' : 'Subcortical, basal ganglia & spinal output', col: 'rgba(139,92,246,0.14)' },
            { y: 166, h: 36, label: 'VI · Multiform', desc: lang === 'hi' ? 'कॉर्टिकोथैलेमिक प्रतिपुष्टि' : 'Corticothalamic feedback loop', col: 'rgba(56,189,248,0.1)' },
          ].map((layer) => (
            <g key={layer.label}>
              <rect x="12" y={layer.y} width="536" height={layer.h} rx="3" fill={layer.col} stroke="rgba(148,179,214,0.2)" />
              <text x="24" y={layer.y + layer.h / 2 + 4} fill="#38bdf8" fontSize="11" fontFamily="monospace">
                {layer.label}
              </text>
              <text x="210" y={layer.y + layer.h / 2 + 4} fill="#cbd5e1" fontSize="11">
                {layer.desc}
              </text>
            </g>
          ))}
        </svg>
      )}

      {id === 'action-potential' && (
        <svg role="img" aria-label="Action Potential Waveform" viewBox="0 0 560 220" style={{ width: '100%', height: 'auto' }}>
          <line x1="56" y1="20" x2="56" y2="185" stroke="rgba(148,179,214,0.3)" />
          <line x1="56" y1="145" x2="530" y2="145" stroke="rgba(148,179,214,0.25)" strokeDasharray="4 4" />
          <line x1="56" y1="126" x2="530" y2="126" stroke="rgba(226,167,79,0.5)" strokeDasharray="3 3" />
          <path
            d="M 56 145 L 140 145 Q 165 142 180 126 C 195 92 205 28 220 28 C 236 28 252 132 275 168 C 296 178 335 150 385 145 L 520 145"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.4"
          />
          <text x="12" y="34" fill="#a8b7cc" fontSize="10" fontFamily="monospace">+40 mV</text>
          <text x="12" y="130" fill="#e2a74f" fontSize="10" fontFamily="monospace">-55 mV</text>
          <text x="12" y="150" fill="#a8b7cc" fontSize="10" fontFamily="monospace">-70 mV</text>
          <text x="220" y="18" textAnchor="middle" fill="#38bdf8" fontSize="10" fontFamily="monospace">
            {lang === 'hi' ? 'Na⁺ अंतःप्रवाह शिखर' : 'Na⁺ Influx Peak (+38 mV)'}
          </text>
          <text x="292" y="192" textAnchor="middle" fill="#8b5cf6" fontSize="10" fontFamily="monospace">
            {lang === 'hi' ? 'K⁺ बहिर्प्रवाह अतिध्रुवण' : 'K⁺ After-Hyperpolarization'}
          </text>
        </svg>
      )}

      {id === 'working-memory' && (
        <svg role="img" aria-label="Baddeley Working Memory Architecture" viewBox="0 0 560 210" style={{ width: '100%', height: 'auto' }}>
          <rect x="175" y="16" width="210" height="44" rx="4" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" />
          <text x="280" y="42" textAnchor="middle" fill="#edf2f7" fontSize="12" fontFamily="monospace">
            {lang === 'hi' ? 'केंद्रीय कार्यकारी (Central Executive)' : 'Central Executive (dlPFC)'}
          </text>
          {[
            { x: 24, label: lang === 'hi' ? 'ध्वन्यात्मक पाश' : 'Phonological Loop' },
            { x: 192, label: lang === 'hi' ? 'प्रासंगिक बफ़र' : 'Episodic Buffer' },
            { x: 360, label: lang === 'hi' ? 'दृश्य-स्थानिक स्केचपैड' : 'Visuospatial Sketchpad' },
          ].map((box) => (
            <g key={box.label}>
              <line x1="280" y1="60" x2={box.x + 88} y2="96" stroke="rgba(148,179,214,0.45)" />
              <rect x={box.x} y="96" width="176" height="44" rx="4" fill="rgba(16,25,43,0.85)" stroke="rgba(148,179,214,0.35)" />
              <text x={box.x + 88} y="122" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                {box.label}
              </text>
            </g>
          ))}
          <rect x="105" y="162" width="350" height="34" rx="4" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" />
          <text x="280" y="183" textAnchor="middle" fill="#ddd6fe" fontSize="11" fontFamily="monospace">
            {lang === 'hi' ? 'दीर्घकालिक स्मृति (हिप्पोकैम्पल-नववल्कुटीय अंतःक्रिया)' : 'Long-Term Memory (Hippocampal–Neocortical)'}
          </text>
        </svg>
      )}

      {id === 'sleep-architecture' && (
        <svg role="img" aria-label="Sleep Hypnogram" viewBox="0 0 560 190" style={{ width: '100%', height: 'auto' }}>
          <path
            d="M 48 34 L 78 34 L 78 64 L 100 64 L 100 94 L 118 94 L 118 134 L 166 134 L 166 94 L 185 94 L 185 56 L 210 56 L 210 94 L 228 94 L 228 134 L 266 134 L 266 64 L 290 64 L 290 56 L 328 56 L 328 94 L 352 94 L 352 134 L 376 134 L 376 56 L 424 56 L 424 94 L 448 94 L 448 56 L 500 56 L 500 34"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.2"
          />
          <rect x="185" y="48" width="25" height="16" fill="rgba(139,92,246,0.5)" />
          <rect x="290" y="48" width="38" height="16" fill="rgba(139,92,246,0.5)" />
          <rect x="376" y="48" width="48" height="16" fill="rgba(139,92,246,0.5)" />
          <rect x="448" y="48" width="52" height="16" fill="rgba(139,92,246,0.5)" />
          <text x="12" y="38" fill="#a8b7cc" fontSize="10" fontFamily="monospace">Wake</text>
          <text x="12" y="60" fill="#a78bfa" fontSize="10" fontFamily="monospace">REM</text>
          <text x="12" y="98" fill="#a8b7cc" fontSize="10" fontFamily="monospace">N2</text>
          <text x="12" y="138" fill="#34d399" fontSize="10" fontFamily="monospace">N3</text>
          <text x="280" y="176" textAnchor="middle" fill="#70829c" fontSize="10" fontFamily="monospace">
            {lang === 'hi' ? '8-घंटे रात्रिकालीन निद्रा चक्र (~90 मिनट/चक्र)' : '8-Hour Nocturnal Sleep Hypnogram (~90 min cycles)'}
          </text>
        </svg>
      )}

      {id === 'predictive-coding' && (
        <svg role="img" aria-label="Predictive Coding Hierarchy" viewBox="0 0 560 190" style={{ width: '100%', height: 'auto' }}>
          {[
            { x: 40, title: 'Higher Association (PFC/IT)' },
            { x: 215, title: 'Intermediate (V4 / V2)' },
            { x: 390, title: 'Primary Sensory (V1 / Thalamus)' },
          ].map((b) => (
            <g key={b.title}>
              <rect x={b.x} y="64" width="145" height="54" rx="4" fill="rgba(16,25,43,0.9)" stroke="rgba(148,179,214,0.35)" />
              <text x={b.x + 72} y="95" textAnchor="middle" fill="#edf2f7" fontSize="10.5" fontFamily="monospace">
                {b.title}
              </text>
            </g>
          ))}
          <path d="M 185 78 L 215 78 M 360 78 L 390 78" stroke="#38bdf8" strokeWidth="2" />
          <path d="M 215 104 L 185 104 M 390 104 L 360 104" stroke="#34d399" strokeWidth="2" />
          <text x="280" y="34" textAnchor="middle" fill="#38bdf8" fontSize="11" fontFamily="monospace">
            {lang === 'hi' ? 'शीर्ष-पाद पूर्वानुमान (Deep Layers V/VI) →' : 'Top-Down Generative Predictions (Deep Layers) →'}
          </text>
          <text x="280" y="156" textAnchor="middle" fill="#34d399" fontSize="11" fontFamily="monospace">
            {lang === 'hi' ? '← ऊर्ध्वगामी पूर्वानुमान त्रुटि (Superficial Layers II/III)' : '← Bottom-Up Prediction Errors (Superficial Layers)'}
          </text>
        </svg>
      )}

      {id === 'ltp-synapse' && (
        <svg role="img" aria-label="NMDA/AMPA Synaptic LTP Cascade" viewBox="0 0 560 190" style={{ width: '100%', height: 'auto' }}>
          {[
            { x: 20, title: '1. Glutamate + Depol.', sub: 'Mg²⁺ block expelled' },
            { x: 155, title: '2. NMDA Ca²⁺ Influx', sub: 'CaMKII Thr286 active' },
            { x: 290, title: '3. AMPA Insertion', sub: 'GluA1 trafficking' },
            { x: 425, title: '4. Spine Enlargement', sub: 'F-actin & CREB L-LTP' },
          ].map((step, idx) => (
            <g key={step.title}>
              <rect x={step.x} y="56" width="118" height="72" rx="4" fill="rgba(52,211,153,0.09)" stroke="rgba(52,211,153,0.4)" />
              <text x={step.x + 59} y="84" textAnchor="middle" fill="#34d399" fontSize="10" fontFamily="monospace">
                {step.title}
              </text>
              <text x={step.x + 59} y="106" textAnchor="middle" fill="#cbd5e1" fontSize="10">
                {step.sub}
              </text>
              {idx < 3 && <line x1={step.x + 118} y1="92" x2={step.x + 135} y2="92" stroke="#38bdf8" strokeWidth="1.6" />}
            </g>
          ))}
        </svg>
      )}

      <figcaption style={{ marginTop: 10, fontSize: '0.78rem', color: 'var(--ink-muted)', fontFamily: 'var(--font-mono)' }}>
        {lang === 'hi' ? 'वैज्ञानिक योजनाबद्ध आरेख' : 'Scientific Schematic Figure'} · {id}
      </figcaption>
    </figure>
  );
}
