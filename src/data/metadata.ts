import type { LabMeta, LocalizedText, PillarMeta } from '../types/knowledge';

export const PILLARS: PillarMeta[] = [
  {
    id: 'neural-substrate',
    numeral: 'I',
    title: {
      en: 'I. Neural & Biological Substrate',
      hi: 'I. तंत्रिका एवं जैविक आधार',
    },
    description: {
      en: 'Macroscopic neuroanatomy, cellular electrophysiology, molecular neurobiology, and experience-dependent synaptic remodeling.',
      hi: 'स्थूल तंत्रिका-शरीररचना, कोशिकीय वैद्युत-कार्यिकी, आणविक तंत्रिका-जीवविज्ञान और अनुभवजन्य अंतर्ग्रथनी पुनर्गठन।',
    },
  },
  {
    id: 'cognitive-architecture',
    numeral: 'II',
    title: {
      en: 'II. Cognitive & Computational Architecture',
      hi: 'II. संज्ञानात्मक एवं संगणनात्मक संरचना',
    },
    description: {
      en: 'Information processing, memory systems, intelligence, formal neural networks, language, and bounded rationality.',
      hi: 'सूचना प्रसंस्करण, स्मृति तंत्र, बुद्धि, कृत्रिम व जैविक तंत्रिका नेटवर्क, भाषा और निर्णय-निर्माण।',
    },
  },
  {
    id: 'consciousness-inner',
    numeral: 'III',
    title: {
      en: 'III. Consciousness, Perception & Affect',
      hi: 'III. चेतना, प्रत्यक्ष बोध एवं संवेग',
    },
    description: {
      en: 'Subjective experience, non-conscious processing, sleep cycles, emotional neurocircuitry, sensory transduction, and attention.',
      hi: 'आत्मनिष्ठ अनुभूति, अवचेतन प्रक्रियाएँ, निद्रा चक्र, संवेगात्मक परिपथ, संवेदी बोध और अवधान।',
    },
  },
  {
    id: 'behaviour-evolution',
    numeral: 'IV',
    title: {
      en: 'IV. Behaviour, Lifespan & Evolution',
      hi: 'IV. मानव व्यवहार, विकास एवं क्रमिक उद्विकास',
    },
    description: {
      en: 'Social and ecological behaviour, ontogenetic brain maturation, and adaptive evolutionary pressures shaping human cognition.',
      hi: 'सामाजिक एवं पर्यावरणीय व्यवहार, जीवनपर्यंत मस्तिष्क विकास और मानव संज्ञान को आकार देने वाले उद्विकासीय सिद्धांत।',
    },
  },
];

export const LABS_CATALOG: LabMeta[] = [
  {
    id: 'brain-explorer',
    number: '01',
    title: {
      en: '3D Brain Explorer',
      hi: '3D मस्तिष्क अन्वेषक',
    },
    subtitle: {
      en: 'Cortical lobes, subcortical nuclei, sagittal cross-section, and Brodmann functional mapping.',
      hi: 'प्रमस्तिष्क पालि, अंतःप्रमस्तिष्कीय केंद्रक, अनुदैर्ध्य काट और ब्रॉडमैन कार्यात्मक मानचित्रण।',
    },
    scope: {
      en: 'Interactive 3D anatomical atlas with region inspection, translucent cortex mode, and clinical lesion correlations.',
      hi: 'क्षेत्रीय निरीक्षण, पारदर्शी वल्कुट मोड और नैदानिक सहसंबंधों सहित संवादात्मक 3D शरीररचना मानचित्र।',
    },
    epistemicNotice: {
      en: 'Anatomical subdivisions and primary sensory-motor projections reflect established neuroanatomical consensus.',
      hi: 'शारीरिक विभाजन और प्राथमिक संवेदी-प्रेरक प्रक्षेपण स्थापित तंत्रिका-शरीररचना सहमति पर आधारित हैं।',
    },
  },
  {
    id: 'neuron-explorer',
    number: '02',
    title: {
      en: 'Neuron & Action Potential Explorer',
      hi: 'न्यूरॉन एवं क्रिया-विभव अन्वेषक',
    },
    subtitle: {
      en: 'Multipolar pyramidal morphology, saltatory conduction, and synaptic vesicle exocytosis.',
      hi: 'बहुध्रुवीय न्यूरॉन संरचना, सॉल्टेटरी चालन और अंतर्ग्रथनी पुटिका उत्सर्जन।',
    },
    scope: {
      en: 'Real-time biophysical simulation of Hodgkin–Huxley membrane depolarization across myelinated Nodes of Ranvier.',
      hi: 'मायेलिनेटेड रैनवियर नोड्स के पार हॉजकिन-हक्सले झिल्ली विध्रुवण का वास्तविक-समय जैव-भौतिकीय अनुकरण।',
    },
    epistemicNotice: {
      en: 'Ion channel dynamics follow the Hodgkin–Huxley (1952) conductance model and standard mammalian saltatory physiology.',
      hi: 'आयन चैनल गतिकी हॉजकिन-हक्सले (1952) चालकता मॉडल और स्तनधारी सॉल्टेटरी शरीरक्रिया विज्ञान पर आधारित है।',
    },
  },
  {
    id: 'memory-lab',
    number: '03',
    title: {
      en: 'Memory & Plasticity Laboratory',
      hi: 'स्मृति एवं सुघट्यता प्रयोगशाला',
    },
    subtitle: {
      en: 'Working memory span trial, NMDA/AMPA long-term potentiation, and hippocampal consolidation.',
      hi: 'कार्यशील स्मृति विस्तार परीक्षण, NMDA/AMPA दीर्घकालिक प्रबलन और हिप्पोकैम्पल समेकन।',
    },
    scope: {
      en: 'Measure your empirical working-memory capacity and simulate high-frequency synaptic potentiation.',
      hi: 'अपनी कार्यशील स्मृति क्षमता मापें और उच्च-आवृत्ति अंतर्ग्रथनी प्रबलन (LTP) का अनुकरण करें।',
    },
    epistemicNotice: {
      en: 'LTP molecular cascades are established; systems consolidation timescales remain actively debated between Standard and Multiple-Trace theories.',
      hi: 'LTP आणविक प्रक्रिया स्थापित है; दीर्घकालिक समेकन मानक बनाम बहु-अनुरेख सिद्धांतों के बीच सक्रिय विमर्श का विषय है।',
    },
  },
  {
    id: 'consciousness-explorer',
    number: '04',
    title: {
      en: 'Consciousness Explorer',
      hi: 'चेतना अन्वेषक',
    },
    subtitle: {
      en: 'Global Neuronal Workspace, Integrated Information (IIT), Predictive Processing, and adversarial evidence.',
      hi: 'वैश्विक तंत्रिका कार्यक्षेत्र (GNWT), एकीकृत सूचना सिद्धांत (IIT) और पूर्वानुमानित प्रसंस्करण।',
    },
    scope: {
      en: 'Compare competing neurobiological theories of conscious access and phenomenal experience in 3D cortical space.',
      hi: '3D वल्कुटीय स्थान में सचेत अभिगम और आनुभविक चेतना के प्रतिस्पर्धी तंत्रिका-वैज्ञानिक सिद्धांतों की तुलना करें।',
    },
    epistemicNotice: {
      en: 'No single theory of consciousness holds consensus. Models are explicitly tagged as competing hypotheses under adversarial testing.',
      hi: 'चेतना के किसी एक सिद्धांत पर सर्वसम्मति नहीं है। मॉडलों को स्पष्ट रूप से प्रतिस्पर्धी परिकल्पनाओं के रूप में चिह्नित किया गया है।',
    },
  },
  {
    id: 'psychology-lab',
    number: '05',
    title: {
      en: 'Cognitive Psychology Laboratory',
      hi: 'संज्ञानात्मक मनोविज्ञान प्रयोगशाला',
    },
    subtitle: {
      en: 'Live Stroop interference timing, feature vs. conjunction visual search, and framing heuristics.',
      hi: 'सजीव स्ट्रूप हस्तक्षेप समय मापन, दृश्य खोज प्रतिमान और निर्णय अभिनति प्रयोग।',
    },
    scope: {
      en: 'Run millisecond-timed psychophysical experiments directly on your device using your own reaction times.',
      hi: 'अपने उपकरण पर मिलीसेकंड-सटीकता के साथ मनोभौतिकीय प्रयोग चलाएँ और वास्तविक प्रतिक्रिया समय मापें।',
    },
    epistemicNotice: {
      en: 'Reaction times are measured strictly from your live interactions; no synthetic participant data is generated.',
      hi: 'प्रतिक्रिया समय पूरी तरह आपकी वास्तविक सहभागिता से मापा जाता है; कोई कृत्रिम आँकड़ा उत्पन्न नहीं किया जाता।',
    },
  },
];

export interface BrainRegionInfo {
  id: string;
  name: LocalizedText;
  latinOrTechnical: string;
  brodmannAreas: string;
  vascularSupply: string;
  colorHex: string;
  position: [number, number, number];
  summary: LocalizedText;
  functions: LocalizedText;
  clinicalCorrelation: LocalizedText;
  linkedDomainId: string;
}

export const BRAIN_REGIONS: BrainRegionInfo[] = [
  {
    id: 'prefrontal',
    name: {
      en: 'Prefrontal Cortex',
      hi: 'प्रमस्तिष्क अग्रललाट वल्कुट (Prefrontal Cortex)',
    },
    latinOrTechnical: 'Cortex praefrontalis (dlPFC / vmPFC / OFC)',
    brodmannAreas: 'BA 9, 10, 11, 44, 45, 46, 47',
    vascularSupply: 'Anterior & Middle Cerebral Arteries (ACA / MCA)',
    colorHex: '#38bdf8',
    position: [0, 0.34, 1.05],
    summary: {
      en: 'Rostral frontal lobe association cortex mediating executive control, working memory maintenance, goal arbitration, and value-based decision making.',
      hi: 'ललाट पालि का अग्रभाग जो कार्यकारी नियंत्रण, कार्यशील स्मृति, लक्ष्य निर्धारण और मूल्य-आधारित निर्णय लेने का संचालन करता है।',
    },
    functions: {
      en: 'Sustained delay-period firing during working memory, cognitive flexibility (set-shifting), inhibitory control over subcortical impulses, and prospective planning.',
      hi: 'कार्यशील स्मृति के दौरान निरंतर तंत्रिका सक्रियता, संज्ञानात्मक लचीलापन, आवेग अवरोधन और भविष्य की योजना बनाना।',
    },
    clinicalCorrelation: {
      en: 'Dorsolateral lesions impair executive planning and Wisconsin Card Sorting; ventromedial lesions disrupt somatic-marker decision making (classic Phineas Gage syndrome).',
      hi: 'डॉर्सोलेटरल क्षति से कार्यकारी योजना बाधित होती है; वेंट्रोमेडियल क्षति से भावनात्मक निर्णय-निर्माण प्रभावित होता है (फिनीस गेज प्रकरण)।',
    },
    linkedDomainId: 'decision-making',
  },
  {
    id: 'motor_parietal',
    name: {
      en: 'Parietal & Sensorimotor Cortex',
      hi: 'पार्श्विका एवं संवेदी-प्रेरक वल्कुट (Parietal Cortex)',
    },
    latinOrTechnical: 'Gyrus praecentralis / postcentralis & Lobus parietalis',
    brodmannAreas: 'BA 1, 2, 3a/b, 4, 5, 7, 39, 40',
    vascularSupply: 'Middle & Anterior Cerebral Arteries',
    colorHex: '#4f9cf9',
    position: [0.35, 0.78, -0.15],
    summary: {
      en: 'Integrates somatosensory maps across the postcentral gyrus with posterior parietal spatial coordinate frames, multisensory binding, and motor execution.',
      hi: 'पोस्टसेंट्रल गाइरस के स्पर्श-संवेदी मानचित्रों को पार्श्विका पालि के स्थानिक समन्वय और स्वैच्छिक गति नियंत्रण के साथ एकीकृत करता है।',
    },
    functions: {
      en: 'Somatotopic body representation (Penfield homunculus), dorsal stream visuomotor guidance ("where/how" pathway), numerical cognition, and attentional orienting.',
      hi: 'शारीरिक मानचित्रण (पेनफ़ील्ड होम्युनकुलस), दृश्य-प्रेरक मार्गदर्शन, संख्यात्मक संज्ञान और स्थानिक अवधान।',
    },
    clinicalCorrelation: {
      en: 'Right posterior parietal lesions frequently produce contralateral hemispatial neglect; left inferior parietal injury can cause Gerstmann syndrome or ideomotor apraxia.',
      hi: 'दाहिनी पार्श्विका क्षति से अर्ध-स्थानिक उपेक्षा (hemispatial neglect) उत्पन्न हो सकती है।',
    },
    linkedDomainId: 'perception-senses',
  },
  {
    id: 'temporal',
    name: {
      en: 'Temporal Cortex',
      hi: 'शंख वल्कुट (Temporal Cortex)',
    },
    latinOrTechnical: 'Lobus temporalis (A1, Wernicke, Ventral Stream)',
    brodmannAreas: 'BA 20, 21, 22, 37, 38, 41, 42',
    vascularSupply: 'Middle & Posterior Cerebral Arteries',
    colorHex: '#60a5fa',
    position: [0.88, -0.12, 0.02],
    summary: {
      en: 'Houses primary auditory cortex, receptive language comprehension networks (Wernicke region), and the ventral visual object-recognition pathway.',
      hi: 'प्राथमिक श्रवण वल्कुट, भाषा बोध तंत्र (वेर्निके क्षेत्र) और दृश्य वस्तु-पहचान पथ का प्रमुख केंद्र।',
    },
    functions: {
      en: 'Phonemic decoding, semantic lexical memory storage, prosopagnosia-linked face processing (fusiform gyrus), and cross-modal conceptual integration.',
      hi: 'ध्वन्यात्मक व्याख्या, शब्दार्थ स्मृति भंडारण, चेहरा पहचान (फ़्यूज़ीफ़ॉर्म गाइरस) और बहु-संवेदी अर्थ एकीकरण।',
    },
    clinicalCorrelation: {
      en: 'Posterior superior temporal lesions produce fluent receptive aphasia (Wernicke aphasia); bilateral anterior temporal degeneration yields semantic dementia.',
      hi: 'पश्च ऊर्ध्व शंख क्षेत्र की क्षति से प्रवाहपूर्ण परंतु अर्थहीन वाचाघात (वेर्निके अफ़ेज़िया) होता है।',
    },
    linkedDomainId: 'language-communication',
  },
  {
    id: 'occipital',
    name: {
      en: 'Occipital Visual Cortex',
      hi: 'पश्चकपाल दृश्य वल्कुट (Occipital Cortex)',
    },
    latinOrTechnical: 'Cortex visualis primarius (V1 / Striate) & Extrastriate V2–V5',
    brodmannAreas: 'BA 17, 18, 19',
    vascularSupply: 'Posterior Cerebral Artery (PCA)',
    colorHex: '#22d3ee',
    position: [0, 0.14, -1.08],
    summary: {
      en: 'Calcarine and peristriate cortex performing retinotopic edge, orientation, spatial frequency, color, and motion extraction.',
      hi: 'रेटिनोटोपिक किनारों, अभिविन्यास, रंग और गति विश्लेषण करने वाला प्राथमिक एवं द्वितीयक दृश्य प्रसंस्करण क्षेत्र।',
    },
    functions: {
      en: 'Retinotopic mapping of contralateral visual hemifields, ocular dominance columns (Hubel & Wiesel), and segregation into dorsal ("where") and ventral ("what") streams.',
      hi: 'दृष्टि क्षेत्र मानचित्रण, ओरिएंटेशन कॉलम और पृष्ठीय व उदर दृश्य पथों में सूचना विभाजन।',
    },
    clinicalCorrelation: {
      en: 'Unilateral V1 lesions cause contralateral homonymous hemianopia (sometimes preserving residual "blindsight" via subcortical collicular pathways).',
      hi: 'एकतरफ़ा V1 क्षति से विपरीत दृष्टि क्षेत्र में अंधता (hemianopia) होती है; कभी-कभी अवचेतन "ब्लाइंडसाइट" शेष रहती है।',
    },
    linkedDomainId: 'perception-senses',
  },
  {
    id: 'cerebellum',
    name: {
      en: 'Cerebellum',
      hi: 'अनुमस्तिष्क (Cerebellum)',
    },
    latinOrTechnical: 'Cerebellum (Arbor vitae, Purkinje & Granule layers)',
    brodmannAreas: 'Subcortical / Cerebellar Folia',
    vascularSupply: 'SCA, AICA, PICA',
    colorHex: '#7dd3fc',
    position: [0, -0.56, -0.78],
    summary: {
      en: 'Contains more than half of all neurons in the human brain; executes forward internal models for motor timing, error correction, and cognitive sequencing.',
      hi: 'मानव मस्तिष्क के आधे से अधिक न्यूरॉन्स का आवास; गति समन्वय, त्रुटि सुधार और संज्ञानात्मक अनुक्रमण के लिए आंतरिक मॉडल संचालित करता है।',
    },
    functions: {
      en: 'Fine motor coordination, vestibulo-ocular reflex adaptation, procedural timing, and cerebro-cerebellar loops supporting working memory and linguistic fluency.',
      hi: 'सूक्ष्म गति समन्वय, संतुलन अनुकूलन, कार्यविधि-गत समय निर्धारण और संज्ञानात्मक प्रवाह में योगदान।',
    },
    clinicalCorrelation: {
      en: 'Cerebellar injury leads to dysmetria, intention tremor, ataxia, and Cerebellar Cognitive Affective Syndrome (Schmahmann syndrome).',
      hi: 'अनुमस्तिष्क क्षति से असंतुलन (ataxia), गति लक्ष्य त्रुटि और संज्ञानात्मक-भावात्मक सिंड्रोम उत्पन्न होता है।',
    },
    linkedDomainId: 'brain-anatomy',
  },
  {
    id: 'brainstem',
    name: {
      en: 'Brainstem (Midbrain, Pons, Medulla)',
      hi: 'मस्तिष्कस्तंभ (Brainstem)',
    },
    latinOrTechnical: 'Truncus encephali (Mesencephalon, Pons, Medulla oblongata)',
    brodmannAreas: 'Cranial Nerve Nuclei & Reticular Formation',
    vascularSupply: 'Vertebrobasilar System',
    colorHex: '#93c5fd',
    position: [0, -0.72, -0.18],
    summary: {
      en: 'Vital autonomic conduit and neuromodulatory hub housing ascending reticular activating nuclei, raphe serotonin, locus coeruleus norepinephrine, and VTA dopamine.',
      hi: 'जीवनरक्षक स्वायत्त मार्ग और न्यूरोमॉड्यूलेटरी केंद्र, जिसमें जालीदार सक्रियण तंत्र (ARAS), सेरोटोनिन, नॉरएड्रेनालाईन और डोपामीन केंद्रक स्थित हैं।',
    },
    functions: {
      en: 'Respiration, cardiovascular rhythm, sleep-wake arousal gating (ARAS), cranial nerve reflexes, and cortical neuromodulation.',
      hi: 'श्वसन, हृदय गति नियंत्रण, निद्रा-जागरण चक्र (ARAS), कपाल तंत्रिका प्रतिवर्त और वल्कुटीय नियमन।',
    },
    clinicalCorrelation: {
      en: 'Ascending reticular formation lesions cause coma; ventral pontine infarcts can cause locked-in syndrome while sparing cortical awareness.',
      hi: 'ARAS क्षति से कोमा होता है; वेंट्रल पोंस आघात से चेतना सुरक्षित रहते हुए "लॉक्ड-इन सिंड्रोम" हो सकता है।',
    },
    linkedDomainId: 'dreams-sleep',
  },
  {
    id: 'hippocampus',
    name: {
      en: 'Hippocampus',
      hi: 'हिप्पोकैम्पस (Hippocampus)',
    },
    latinOrTechnical: 'Hippocampus proper (CA1–CA3), Dentate Gyrus & Subiculum',
    brodmannAreas: 'Archicortex / Medial Temporal Lobe',
    vascularSupply: 'Posterior Cerebral & Anterior Choroidal Arteries',
    colorHex: '#a78bfa',
    position: [0.32, -0.22, -0.08],
    summary: {
      en: 'Medial temporal archicortical circuit indispensable for episodic memory encoding, relational binding, and cognitive spatial navigation (place & grid coordination).',
      hi: 'प्रासंगिक स्मृति निर्माण, घटना-संबंधन और स्थानिक संज्ञानात्मक मानचित्रण के लिए अनिवार्य मध्य-शंख संरचना।',
    },
    functions: {
      en: 'Pattern separation (dentate gyrus), pattern completion (CA3 autoassociative network), sharp-wave ripple replay during sleep, and contextual indexing.',
      hi: 'पैटर्न पृथक्करण (डेंटेट गाइरस), पैटर्न पूर्णता (CA3), निद्रा के दौरान शार्प-वेव रिपल पुनःसक्रियण।',
    },
    clinicalCorrelation: {
      en: 'Bilateral medial temporal resection (Patient H.M.) causes profound anterograde episodic amnesia while sparing procedural motor learning.',
      hi: 'द्विपक्षीय मध्य-शंख उच्छेदन (रोगी H.M.) से नई प्रासंगिक स्मृतियाँ बनना बंद हो जाती हैं, जबकि कौशल स्मृति सुरक्षित रहती है।',
    },
    linkedDomainId: 'memory-learning',
  },
  {
    id: 'amygdala',
    name: {
      en: 'Amygdala',
      hi: 'एमिग्डाला (Amygdala)',
    },
    latinOrTechnical: 'Corpus amygdaloideum (Basolateral & Central Nuclei)',
    brodmannAreas: 'Subcortical Limbic Nuclear Complex',
    vascularSupply: 'Anterior Choroidal Artery',
    colorHex: '#c4b5fd',
    position: [0.34, -0.26, 0.25],
    summary: {
      en: 'Almond-shaped limbic nuclear cluster evaluating threat salience, emotional arousal, fear conditioning, and emotional tagging of memory consolidation.',
      hi: 'खतरे की पहचान, संवेगात्मक उत्तेजना, भय अनुकूलन और स्मृतियों को भावनात्मक महत्व प्रदान करने वाला लिम्बिक केंद्रक।',
    },
    functions: {
      en: 'Pavlovian threat conditioning, rapid subcortical appraisal via thalamo-amygdala pathways, and noradrenergic modulation of hippocampal memory strength.',
      hi: 'भय अनुकूलन, त्वरित संकट मूल्यांकन और संवेगात्मक घटनाओं की स्मृति दृढ़ता बढ़ाना।',
    },
    clinicalCorrelation: {
      en: 'Bilateral amygdala calcification (Urbach–Wiethe disease, Patient S.M.) selectively abolishes fear recognition and autonomic threat responses.',
      hi: 'द्विपक्षीय एमिग्डाला क्षति (रोगी S.M.) से भय की पहचान और संकट प्रतिक्रिया समाप्त हो जाती है।',
    },
    linkedDomainId: 'emotions',
  },
  {
    id: 'thalamus',
    name: {
      en: 'Thalamus',
      hi: 'थैलेमस (Thalamus)',
    },
    latinOrTechnical: 'Thalamus dorsalis (Relay, Association & Reticular Nuclei)',
    brodmannAreas: 'Diencephalon',
    vascularSupply: 'Posterior Cerebral Artery Perforators',
    colorHex: '#818cf8',
    position: [0.16, 0.02, -0.05],
    summary: {
      en: 'Bilateral diencephalic gateway routing all sensory modalities (except olfaction) to cortex and orchestrating thalamocortical oscillations and attentional gating.',
      hi: 'घ्राण को छोड़कर सभी संवेदी संकेतों को वल्कुट तक पहुँचाने वाला मुख्य द्वार तथा थैलेमोकॉर्टिकल दोलनों का नियामक।',
    },
    functions: {
      en: 'Sensory relay (LGN, MGN, VPL/VPM), pulvinar attentional synchronization, thalamic reticular nucleus gating, and sleep spindle generation.',
      hi: 'संवेदी रिले, पल्वाइनर अवधान समन्वयन, और निद्रा स्पिंडल (sleep spindles) का निर्माण।',
    },
    clinicalCorrelation: {
      en: 'Intralaminar thalamic lesions severely impair consciousness and arousal; mammillothalamic damage causes Korsakoff-type diencephalic amnesia.',
      hi: 'इंट्रालैमिनर थैलेमस क्षति चेतना को गंभीर रूप से बाधित करती है।',
    },
    linkedDomainId: 'consciousness',
  },
  {
    id: 'corpus_callosum',
    name: {
      en: 'Corpus Callosum',
      hi: 'कॉर्पस कैलोसम (Corpus Callosum)',
    },
    latinOrTechnical: 'Commissura magna (Rostrum, Genu, Body, Splenium)',
    brodmannAreas: 'Interhemispheric White Matter Tract (~200M axons)',
    vascularSupply: 'Pericallosal Artery (ACA) & PCA',
    colorHex: '#bae6fd',
    position: [0, 0.24, 0.05],
    summary: {
      en: 'The largest commissural white-matter bundle (~200 million axons) uniting homologous and heterotopic cortical regions across left and right hemispheres.',
      hi: 'लगभग 20 करोड़ अक्षतंतुओं से बना सबसे बड़ा श्वेत-द्रव्य सेतु जो बाएँ और दाएँ प्रमस्तिष्क गोलार्धों को जोड़ता है।',
    },
    functions: {
      en: 'Interhemispheric transfer of sensory, motor, and linguistic representations, enabling unified perceptual consciousness and bimanual coordination.',
      hi: 'दोनों गोलार्धों के बीच संवेदी, प्रेरक और भाषायी सूचनाओं का तीव्र आदान-प्रदान।',
    },
    clinicalCorrelation: {
      en: 'Callosotomy ("split-brain" patients studied by Sperry & Gazzaniga) reveals functional hemispheric specialization and dissociated conscious access.',
      hi: 'कॉर्पस कैलोसम विच्छेदन ("स्प्लिट-ब्रेन" रोगी) से दोनों गोलार्धों के विशिष्ट कार्यों और विभाजित सचेत अभिगम का प्रमाण मिला।',
    },
    linkedDomainId: 'neuroscience',
  },
];

export interface NeuronPartInfo {
  id: string;
  name: LocalizedText;
  technical: string;
  scaleMicrons: string;
  summary: LocalizedText;
  biophysics: LocalizedText;
}

export const NEURON_PARTS: NeuronPartInfo[] = [
  {
    id: 'dendrites',
    name: { en: 'Dendritic Arbor & Spines', hi: 'द्रुमाश्म शाखाएँ एवं काँटे (Dendrites)' },
    technical: 'Dendritae & Spinae dendriticae',
    scaleMicrons: '0.5–2 µm spines; 100–500 µm arbor',
    summary: {
      en: 'Branched postsynaptic receivers covered in actin-rich dendritic spines where ~90% of excitatory glutamatergic synapses terminate.',
      hi: 'शाखित ग्रहणशील प्रवर्ध जिन पर उत्तेजक ग्लूटामेटर्जिक अंतर्ग्रथन (synapses) के अधिकांश रिसेप्टर्स स्थित होते हैं।',
    },
    biophysics: {
      en: 'Integrate graded EPSPs and IPSPs passively via cable properties and actively via dendritic voltage-gated Ca²⁺/NMDA spikes.',
      hi: 'केबल गुणों के माध्यम से क्रमिक EPSP/IPSP का समाकलन करते हैं और सक्रिय NMDA स्पाइक्स उत्पन्न करते हैं।',
    },
  },
  {
    id: 'soma',
    name: { en: 'Soma (Cell Body & Nucleus)', hi: 'कोशिका काय एवं केंद्रक (Soma)' },
    technical: 'Perikaryon (Nucleus, Nissl bodies / Rough ER)',
    scaleMicrons: '10–50 µm diameter',
    summary: {
      en: 'Metabolic and transcriptional center synthesizing ion channels, neurotransmitter enzymes, and cytoskeletal proteins.',
      hi: 'चयापचय और आनुवंशिक केंद्र जो आयन चैनल, न्यूरोट्रांसमीटर एंजाइम और प्रोटीन का संश्लेषण करता है।',
    },
    biophysics: {
      en: 'Maintains resting potential (~−70 mV) via the electrogenic 3Na⁺/2K⁺ ATPase pump and K⁺ leak channels.',
      hi: '3Na⁺/2K⁺ ATPase पंप द्वारा विश्राम झिल्ली विभव (~−70 mV) बनाए रखता है।',
    },
  },
  {
    id: 'hillock',
    name: { en: 'Axon Initial Segment (Hillock)', hi: 'अक्षतंतु प्रारंभिक खंड (Axon Hillock)' },
    technical: 'Segmentum initiale axonis (AIS)',
    scaleMicrons: '20–60 µm length',
    summary: {
      en: 'Decision trigger zone containing an ultra-dense cluster of voltage-gated Na⁺ (Nav1.6) channels anchored by Ankyrin-G.',
      hi: 'विद्युत आवेग (Action Potential) प्रारंभ करने वाला क्षेत्र जहाँ वोल्टेज-गेटेड Na⁺ चैनलों का घनत्व सर्वाधिक होता है।',
    },
    biophysics: {
      en: 'When summated somatic depolarization crosses threshold (~−55 mV), regenerative Na⁺ influx initiates an all-or-none action potential.',
      hi: 'जब झिल्ली विभव दहलीज (~−55 mV) को पार करता है, तो Na⁺ आयनों के तीव्र प्रवेश से ऑल-ऑर-नन क्रिया-विभव प्रारंभ होता है।',
    },
  },
  {
    id: 'myelin',
    name: { en: 'Myelin Sheath & Nodes of Ranvier', hi: 'मायेलिन आवरण एवं रैनवियर नोड' },
    technical: 'Stratum myelini (Oligodendrocytes / Schwann) & Nodi Ranvier',
    scaleMicrons: '100–1500 µm internodes; ~1 µm nodes',
    summary: {
      en: 'Lipid-rich multilamellar insulation wrapped by oligodendrocytes (CNS) or Schwann cells (PNS), interrupted by exposed unmyelinated nodes.',
      hi: 'लिपिड-समृद्ध विद्युत रोधी आवरण जो रैनवियर नोड्स के बीच अंतराल छोड़कर आवेग संचरण की गति को कई गुना बढ़ा देता है।',
    },
    biophysics: {
      en: 'Increases membrane resistance and reduces capacitance, enabling saltatory conduction up to 120 m/s as the impulse jumps node-to-node.',
      hi: 'झिल्ली धारिता कम करके सॉल्टेटरी चालन द्वारा संकेत गति को 120 m/s तक पहुँचाता है।',
    },
  },
  {
    id: 'synapse',
    name: { en: 'Presynaptic Bouton & Synaptic Cleft', hi: 'अंतर्ग्रथनी घुंडी एवं दरार (Synapse)' },
    technical: 'Bouton terminale & Fissura synaptica (~20 nm)',
    scaleMicrons: '0.02 µm (20 nm) cleft',
    summary: {
      en: 'Electrochemical transduction junction where arriving depolarization opens voltage-gated Ca²⁺ channels, triggering SNARE-mediated vesicle fusion.',
      hi: 'विद्युत-रासायनिक संगम जहाँ Ca²⁺ प्रवेश से न्यूरोट्रांसमीटर पुटिकाएँ 20 nm चौड़ी दरार में मुक्त होती हैं।',
    },
    biophysics: {
      en: 'Neurotransmitter molecules (e.g., glutamate, GABA) diffuse across the 20 nm cleft in <100 µs to gate postsynaptic ligand-gated receptors.',
      hi: 'न्यूरोट्रांसमीटर अणु 20 nm दरार को पार कर उत्तर-अंतर्ग्रथनी रिसेप्टर्स को सक्रिय करते हैं।',
    },
  },
];

export const FEATURED_DISCOVERIES = [
  {
    id: 'disc-cajal',
    year: '1888',
    scientist: 'Santiago Ramón y Cajal',
    domainId: 'neurobiology',
    topicId: 'neuron-doctrine',
    title: {
      en: 'The Neuron Doctrine & Dynamic Polarization',
      hi: 'न्यूरॉन सिद्धांत एवं गतिशील ध्रुवीकरण',
    },
    excerpt: {
      en: 'Using Golgi silver-chromate staining, Cajal proved the nervous system consists of discrete cellular units rather than a continuous syncytial web.',
      hi: 'गॉल्जी अभिरंजन का उपयोग करके काजल ने सिद्ध किया कि तंत्रिका तंत्र निरंतर जाल नहीं बल्कि स्वतंत्र न्यूरॉन कोशिकाओं से बना है।',
    },
  },
  {
    id: 'disc-hm',
    year: '1957',
    scientist: 'Scoville & Milner (Patient H.M.)',
    domainId: 'memory-learning',
    topicId: 'declarative-vs-nondeclarative',
    title: {
      en: 'Multiple Memory Systems & Hippocampal Dissociation',
      hi: 'बहु-स्मृति तंत्र एवं हिप्पोकैम्पल पृथक्करण',
    },
    excerpt: {
      en: 'Study of Henry Molaison demonstrated that episodic memory consolidation depends on medial temporal structures distinct from procedural skill acquisition.',
      hi: 'हेनरी मोलाइज़न (H.M.) के अध्ययन ने प्रमाणित किया कि प्रासंगिक स्मृति निर्माण और कौशल स्मृति अलग-अलग मस्तिष्क प्रणालियों पर निर्भर हैं।',
    },
  },
  {
    id: 'disc-ltp',
    year: '1973',
    scientist: 'Tim Bliss & Terje Lømo',
    domainId: 'neuroplasticity',
    topicId: 'synaptic-ltp-ltd',
    title: {
      en: 'Long-Term Potentiation (LTP) in Hippocampal Pathways',
      hi: 'हिप्पोकैम्पल मार्गों में दीर्घकालिक प्रबलन (LTP)',
    },
    excerpt: {
      en: 'Brief high-frequency stimulation of perforant-path fibers produced persistent synaptic strengthening lasting hours to weeks—confirming Hebb’s postulate.',
      hi: 'उच्च-आवृत्ति उत्तेजना से अंतर्ग्रथन की शक्ति में दीर्घकालिक वृद्धि हुई, जिसने हेब के सीखने के नियम को जैविक आधार दिया।',
    },
  },
  {
    id: 'disc-cogitate',
    year: '2023–2025',
    scientist: 'Cogitate Consortium (Adversarial Collaboration)',
    domainId: 'consciousness',
    topicId: 'theories-of-consciousness',
    title: {
      en: 'Adversarial Testing of GNWT vs. IIT',
      hi: 'GNWT बनाम IIT का प्रतिकूल प्रयोगात्मक परीक्षण',
    },
    excerpt: {
      en: 'Multi-lab fMRI, MEG, and iEEG experiments challenged pure predictions of both Global Workspace and Integrated Information theories, demonstrating active scientific falsification.',
      hi: 'बहु-प्रयोगशाला न्यूरोइमेजिंग परीक्षणों ने दोनों प्रमुख चेतना सिद्धांतों की भविष्यवाणियों को कसौटी पर परखा—जो आधुनिक चेतना विज्ञान की प्रगति को दर्शाता है।',
    },
  },
];
