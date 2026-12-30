import type { Domain } from '../../types/knowledge';

export const PILLAR_NEURAL_DOMAINS: Domain[] = [
  {
    id: 'brain-anatomy',
    number: '01',
    pillar: 'neural-substrate',
    title: { en: 'Brain Anatomy', hi: 'मस्तिष्क शरीररचना (Brain Anatomy)' },
    subtitle: {
      en: 'Macroscopic organization, cortical cytoarchitecture, white-matter tracts, and subcortical nuclei.',
      hi: 'स्थूल तंत्रिका-संरचना, वल्कुटीय कोशिका-वास्तुकला, श्वेत-द्रव्य पथ और अंतःप्रमस्तिष्कीय केंद्रक।',
    },
    overview: {
      en: 'Human neuroanatomy maps the 1.35 kg organ composed of ~86 billion neurons and ~85 billion non-neuronal glial cells across telencephalon, diencephalon, brainstem, and cerebellum. Structure constrains function: cortical folding (gyrification) expands surface area to ~2,400 cm² while white-matter fasciculi wire distant association hubs.',
      hi: 'मानव मस्तिष्क (~1.35 किग्रा) लगभग 86 अरब न्यूरॉन्स और लगभग उतनी ही ग्लायल कोशिकाओं से निर्मित है। प्रमस्तिष्क वल्कुट की सिलवटें (gyri और sulci) सतह क्षेत्र को बढ़ाती हैं, जबकि श्वेत-द्रव्य पथ (white-matter tracts) दूरस्थ क्षेत्रों को जोड़ते हैं।',
    },
    epistemicNote: {
      en: 'Gross neuroanatomy and primary white-matter tracts are established consensus; fine-grained human cortical parcellations (e.g., HCP-MMP 180 areas/hemisphere) remain an active mapping frontier.',
      hi: 'स्थूल तंत्रिका-शरीररचना स्थापित वैज्ञानिक सहमति है; सूक्ष्म वल्कुटीय उप-विभाजन (जैसे HCP 180 क्षेत्र) सक्रिय मानचित्रण का विषय हैं।',
    },
    featuredLab: 'brain-explorer',
    brainRegionFocus: 'prefrontal',
    books: [
      {
        title: 'Principles of Neural Science (6th ed.)',
        authors: 'Eric R. Kandel, John D. Koester, Sarah H. Mack, Steven A. Siegelbaum',
        year: 2021,
        publisher: 'McGraw-Hill',
        note: {
          en: 'Foundational comprehensive reference bridging gross neuroanatomy with cellular neurophysiology.',
          hi: 'स्थूल मस्तिष्क संरचना को कोशिकीय तंत्रिका-कार्यिकी से जोड़ने वाला मानक ग्रंथ।',
        },
      },
      {
        title: 'The Human Brain: An Introduction to Its Functional Anatomy',
        authors: 'John Nolte',
        year: 2016,
        publisher: 'Elsevier',
        note: {
          en: 'Systematic three-dimensional atlas of brainstem nuclei, cranial nerves, and forebrain pathways.',
          hi: 'मस्तिष्कस्तंभ, कपाल तंत्रिकाओं और अग्रमस्तिष्क पथों का व्यवस्थित त्रि-आयामी वर्णन।',
        },
      },
    ],
    papers: [
      {
        title: 'Equal numbers of neuronal and nonneuronal cells make the human brain an isometrically scaled-up primate brain',
        authors: 'F. A. C. Azevedo et al. (Herculano-Houzel lab)',
        journal: 'Journal of Comparative Neurology',
        year: 2009,
        identifier: 'doi:10.1002/cne.21974',
        summary: {
          en: 'Established the ~86 billion neuron and ~85 billion non-neuronal cell count using isotropic fractionation.',
          hi: 'आइसोट्रोपिक फ्रैक्शनेशन द्वारा मानव मस्तिष्क में ~86 अरब न्यूरॉन्स की सटीक गणना स्थापित की।',
        },
      },
      {
        title: 'A multi-modal parcellation of human cerebral cortex',
        authors: 'M. F. Glasser et al. (Human Connectome Project)',
        journal: 'Nature',
        year: 2016,
        identifier: 'doi:10.1038/nature18933',
        summary: {
          en: 'Delineated 180 distinct cortical areas per hemisphere combining myelin, thickness, task, and resting-state fMRI.',
          hi: 'मायेलिन, मोटाई और fMRI डेटा मिलाकर प्रत्येक गोलार्ध में 180 वल्कुटीय क्षेत्रों का मानचित्रण किया।',
        },
      },
    ],
    caseStudies: [
      {
        id: 'cs-tan',
        title: { en: 'Louis Victor Leborgne ("Patient Tan")', hi: 'रोगी "टैन" (लुई विक्टर लेबोर्गने)' },
        subjectCode: 'Broca (1861)',
        yearOrPeriod: '1861',
        anatomicalFocus: { en: 'Left inferior frontal gyrus (pars opercularis / BA 44–45)', hi: 'बायाँ अधो-ललाट गाइरस (ब्रॉका क्षेत्र)' },
        clinicalObservation: {
          en: 'Loss of articulated speech production (except the syllable "tan") despite intact auditory comprehension.',
          hi: 'भाषा समझने की क्षमता सुरक्षित रहने के बावजूद वाक् उत्पादन की हानि।',
        },
        scientificSignificance: {
          en: 'Provided foundational clinicopathological evidence for cortical localization of cognitive functions.',
          hi: 'मस्तिष्क वल्कुट में कार्यों के स्थानीयकरण का पहला ठोस नैदानिक प्रमाण दिया।',
        },
      },
    ],
    discoveries: [
      {
        year: '1909',
        investigator: 'Korbinian Brodmann',
        title: { en: 'Cytoarchitectonic Map of 52 Cortical Areas', hi: '52 वल्कुटीय क्षेत्रों का कोशिका-वास्तुकला मानचित्र' },
        significance: {
          en: 'Classified human neocortex by laminar cell density and thickness; still forms the standard anatomical coordinate language.',
          hi: 'परतदार कोशिका घनत्व के आधार पर वल्कुट का वर्गीकरण किया जो आज भी मानक संदर्भ है।',
        },
      },
    ],
    theories: [
      {
        name: { en: 'Network-Integrated Localization', hi: 'नेटवर्क-एकीकृत स्थानीयकरण' },
        proponents: 'Marsel Mesulam, Olaf Sporns, Randy Buckner',
        year: '1990–Present',
        status: 'established',
        summary: {
          en: 'Primary sensory/motor regions are strictly localized, while higher cognition emerges from large-scale distributed cortical-subcortical networks.',
          hi: 'प्राथमिक संवेदी क्षेत्र स्थानीयकृत हैं, जबकि उच्च संज्ञान व्यापक वितरित तंत्रिका नेटवर्कों से उत्पन्न होता है।',
        },
        evidenceAndCritique: {
          en: 'Supported by lesion-symptom mapping, tractography, and resting-state functional connectivity.',
          hi: 'ट्रैक्टोग्राफ़ी और कार्यात्मक संयोजकता अध्ययनों से पूर्णतः समर्थित।',
        },
      },
    ],
    experiments: [
      {
        title: { en: 'Direct Cortical Electrical Stimulation Mapping', hi: 'प्रत्यक्ष वल्कुटीय विद्युत उत्तेजन मानचित्रण' },
        paradigm: { en: 'Awake neurosurgical mapping (Penfield, 1937–1954)', hi: 'जाग्रत तंत्रिका-शल्यचिकित्सा मानचित्रण (पेनफ़ील्ड)' },
        finding: {
          en: 'Revealed somatotopic sensory and motor homunculi with disproportionate representation of lips, tongue, and hands.',
          hi: 'होठों, जीभ और हाथों के विशाल प्रतिनिधित्व वाला सोमैटोटॉपिक होम्युनकुलस मानचित्र प्राप्त हुआ।',
        },
        linkedLab: 'brain-explorer',
      },
    ],
    topics: [
      {
        id: 'gross-divisions',
        levelLabel: { en: 'Level 1 · Macroscopic Atlas', hi: 'स्तर 1 · स्थूल शरीररचना' },
        title: { en: 'Cerebrum, Cerebellum & Brainstem Organization', hi: 'प्रमस्तिष्क, अनुमस्तिष्क एवं मस्तिष्कस्तंभ संगठन' },
        summary: {
          en: 'How developmental vesicles (forebrain, midbrain, hindbrain) fold into the mature human central nervous system.',
          hi: 'भ्रूणीय मस्तिष्क खंड किस प्रकार परिपक्व मानव केंद्रीय तंत्रिका तंत्र में विकसित होते हैं।',
        },
        status: 'established',
        readingMinutes: 6,
        linkedLab: 'brain-explorer',
        sections: [
          {
            heading: { en: 'Telencephalic Hemispheres & Lobes', hi: 'प्रमस्तिष्क गोलार्ध एवं पालियाँ' },
            body: {
              en: 'The cerebral cortex forms an outer 2–4 mm sheet of gray matter folded into gyri (ridges) and sulci (fissures). Four major visible lobes—frontal, parietal, temporal, and occipital—plus the buried insula and limbic cingulate cortex partition sensory processing, motor planning, language, and executive valuation.',
              hi: 'प्रमस्तिष्क वल्कुट 2–4 मिमी मोटी धूसर द्रव्य की परत है जो गाइरी और सल्काई में मुड़ी होती है। ललाट, पार्श्विका, शंख और पश्चकपाल पालियाँ तथा आंतरिक इंसुला क्रमशः कार्यकारी नियंत्रण, स्थानिक बोध, श्रवण-भाषा और दृष्टि का संचालन करती हैं।',
            },
          },
          {
            heading: { en: 'Subcortical Gateways & White Matter', hi: 'अंतःप्रमस्तिष्कीय केंद्रक एवं श्वेत द्रव्य' },
            body: {
              en: 'Beneath the cortex lie the basal ganglia (striatum, globus pallidus) governing action selection, the thalamus gating cortical sensory inflow, and the limbic hippocampus and amygdala. Association fibers (arcuate, uncinate), commissural fibers (corpus callosum), and projection tracts connect them at high conduction velocity.',
              hi: 'वल्कुट के नीचे बेसल गैंग्लिया (क्रिया चयन), थैलेमस (संवेदी द्वार), हिप्पोकैम्पस और एमिग्डाला स्थित हैं। श्वेत द्रव्य के तंतु इन्हें तीव्र गति से जोड़ते हैं।',
            },
          },
        ],
        children: [
          {
            id: 'cortical-lamination',
            levelLabel: { en: 'Level 2 · Microanatomy', hi: 'स्तर 2 · सूक्ष्म शरीररचना' },
            title: { en: 'Six-Layered Neocortical Microcircuit (Layers I–VI)', hi: 'छह-परतीय नववल्कुट सूक्ष्मपरिपथ (Layers I–VI)' },
            summary: {
              en: 'Canonical laminar architecture routing feedforward thalamic input into Layer IV and feedback/subcortical output from Layers II/III, V, and VI.',
              hi: 'स्तरीय वास्तुकला जहाँ परत IV थैलेमिक निवेश प्राप्त करती है और परत V व VI उप-वल्कुटीय एवं प्रतिपुष्टि संकेत भेजती हैं।',
            },
            status: 'established',
            readingMinutes: 8,
            diagram: 'cortical-layers',
            sections: [
              {
                heading: { en: 'Canonical Laminar Flow', hi: 'स्तरीय संकेत प्रवाह' },
                body: {
                  en: 'Neocortex organizes neurons into six horizontal strata. Layer IV (internal granular) receives primary thalamic sensory projections and relays vertically to superficial Layers II/III (cortico-cortical association), which in turn drive deep Layer V pyramidal neurons projecting to brainstem/spinal targets and Layer VI corticothalamic feedback neurons.',
                  hi: 'नववल्कुट की छह क्षैतिज परतें हैं। परत IV प्राथमिक थैलेमिक संकेत ग्रहण कर परत II/III को भेजती है, जहाँ से अंतर-वल्कुटीय संचार और परत V/VI द्वारा प्रेरक व थैलेमिक प्रतिपुष्टि निर्गत होती है।',
                },
              },
            ],
            appendices: [
              {
                title: { en: 'Minicolumns & Canonical Microcircuitry', hi: 'मिनीकॉलम एवं कैनोनिकल सूक्ष्मपरिपथ' },
                level: { en: 'Doctoral / Systems', hi: 'उच्चस्तरीय शोध' },
                content: {
                  en: 'Mountcastle (1957) and Douglas & Martin (1991) proposed that ~80–100 vertically linked neurons (~30–50 µm diameter) form an elementary computational column iterated across cortex with region-specific receptor densities.',
                  hi: 'माउंटकासल और डगलस-मार्टिन के अनुसार ~80–100 ऊर्ध्वाधर रूप से जुड़े न्यूरॉन्स एक मौलिक संगणनात्मक स्तंभ (minicolumn) बनाते हैं।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'neuroscience',
    number: '02',
    pillar: 'neural-substrate',
    title: { en: 'Neuroscience', hi: 'तंत्रिका विज्ञान (Neuroscience)' },
    subtitle: {
      en: 'Systems electrophysiology, neural coding, oscillations, and multi-scale brain dynamics.',
      hi: 'तंत्रिका वैद्युत-कार्यिकी, न्यूरल कोडिंग, मस्तिष्क दोलन और बहु-स्तरीय गतिकी।',
    },
    overview: {
      en: 'Systems and computational neuroscience investigate how populations of spiking neurons encode sensory stimuli, maintain internal states, synchronize across gamma/theta/alpha rhythms, and transform sensory evidence into motor commands.',
      hi: 'तंत्रिका विज्ञान यह अध्ययन करता है कि न्यूरॉन्स के समूह स्पाइक ट्रेनों और विद्युत दोलनों (गामा, थीटा, अल्फा) के माध्यम से सूचना को कैसे कूटबद्ध, रूपांतरित और समन्वित करते हैं।',
    },
    epistemicNote: {
      en: 'Biophysical spike generation and primary sensory tuning are established; the functional causal role of specific cross-frequency oscillations in cognition remains actively investigated.',
      hi: 'स्पाइक उत्पादन स्थापित है; विशिष्ट मस्तिष्क तरंगों की कारण-भूमिका पर सक्रिय शोध जारी है।',
    },
    featuredLab: 'neuron-explorer',
    books: [
      {
        title: 'Theoretical Neuroscience: Computational and Mathematical Modeling of Neural Systems',
        authors: 'Peter Dayan & L. F. Abbott',
        year: 2001,
        publisher: 'MIT Press',
        note: {
          en: 'Rigorous mathematical treatment of neural encoding, decoding, firing-rate models, and synaptic plasticity.',
          hi: 'तंत्रिका कूटलेखन, डिकोडिंग और गणितीय मॉडलिंग की मानक पाठ्यपुस्तक।',
        },
      },
      {
        title: 'Rhythms of the Brain',
        authors: 'György Buzsáki',
        year: 2006,
        publisher: 'Oxford University Press',
        note: {
          en: 'Authoritative synthesis of neural oscillations, phase-locking, and hippocampal-neocortical coordination.',
          hi: 'मस्तिष्क दोलनों और हिप्पोकैम्पल-नववल्कुटीय समन्वयन का गहन विश्लेषण।',
        },
      },
    ],
    papers: [
      {
        title: 'Receptive fields, binocular interaction and functional architecture in the cat’s visual cortex',
        authors: 'David H. Hubel & Torsten N. Wiesel',
        journal: 'The Journal of Physiology',
        year: 1962,
        identifier: 'doi:10.1113/jphysiol.1962.sp006837',
        summary: {
          en: 'Discovered simple and complex orientation-selective cells and columnar architecture in V1.',
          hi: 'प्राथमिक दृश्य वल्कुट (V1) में अभिविन्यास-चयनात्मक कोशिकाओं और स्तंभ संरचना की खोज की।',
        },
      },
    ],
    caseStudies: [
      {
        id: 'cs-sperry-wj',
        title: { en: 'Split-Brain Case W.J. (Commissurotomy)', hi: 'स्प्लिट-ब्रेन प्रकरण W.J.' },
        subjectCode: 'Gazzaniga, Bogen & Sperry',
        yearOrPeriod: '1962',
        anatomicalFocus: { en: 'Corpus callosum & anterior commissure', hi: 'कॉर्पस कैलोसम' },
        clinicalObservation: {
          en: 'Visual stimuli flashed to the right hemisphere (left visual field) could be indicated by the left hand but not verbally named by the left hemisphere.',
          hi: 'दाएँ गोलार्ध में प्रस्तुत वस्तु को बायाँ हाथ चुन सकता था, पर बायाँ गोलार्ध उसका नाम नहीं बोल पाता था।',
        },
        scientificSignificance: {
          en: 'Demonstrated lateralized specialization and how unified consciousness relies on callosal bandwidth.',
          hi: 'गोलार्धीय विशिष्टता और चेतना की एकता में कॉर्पस कैलोसम की भूमिका सिद्ध हुई।',
        },
      },
    ],
    discoveries: [
      {
        year: '1929',
        investigator: 'Hans Berger',
        title: { en: 'First Human Electroencephalogram (EEG)', hi: 'प्रथम मानव इलेक्ट्रोएन्सेफलोग्राम (EEG)' },
        significance: {
          en: 'Recorded alpha (8–12 Hz) and beta waves non-invasively from the human scalp, launching clinical neurophysiology.',
          hi: 'मानव कपाल से अल्फा और बीटा मस्तिष्क तरंगों का गैर-आक्रामक अभिलेखन संभव बनाया।',
        },
      },
    ],
    theories: [
      {
        name: { en: 'Communication Through Coherence (CTC)', hi: 'सुसंगतता द्वारा संचार (CTC)' },
        proponents: 'Pascal Fries',
        year: '2005 / 2015',
        status: 'hypothesis',
        summary: {
          en: 'Proposes that rhythmic gamma/theta phase alignment opens transient excitability windows enabling selective routing between cortical areas.',
          hi: 'प्रस्तावित करता है कि लयबद्ध चरण-संरेखण विभिन्न वल्कुटीय क्षेत्रों के बीच चयनात्मक सूचना मार्ग खोलता है।',
        },
        evidenceAndCritique: {
          en: 'Supported by primate V1–V4 recordings; debated regarding whether coherence is causal or an epiphenomenon of firing-rate gain.',
          hi: 'प्राइमेट अध्ययनों से समर्थित, पर यह कारण है या परिणाम—इस पर वैज्ञानिक विमर्श जारी है।',
        },
      },
    ],
    experiments: [
      {
        title: { en: 'Population Vector Decoding in Motor Cortex', hi: 'प्रेरक वल्कुट में जनसंख्या सदिश डिकोडिंग' },
        paradigm: { en: 'Single-unit M1 recordings during center-out reaching (Georgopoulos et al., 1986)', hi: 'M1 न्यूरॉन रिकॉर्डिंग (जॉर्गोपोलोस)' },
        finding: {
          en: 'Summed directional tuning vectors across M1 populations accurately predict intended arm movement trajectory before onset.',
          hi: 'न्यूरॉन समूहों के दिशात्मक वेक्टर का योग गति प्रारंभ होने से पहले ही हाथ की दिशा की सटीक भविष्यवाणी करता है।',
        },
      },
    ],
    topics: [
      {
        id: 'neural-coding',
        levelLabel: { en: 'Level 1 · Information Coding', hi: 'स्तर 1 · सूचना कूटलेखन' },
        title: { en: 'Rate Coding, Temporal Coding & Population Geometry', hi: 'दर कूटलेखन, कालिक कूटलेखन एवं जनसंख्या ज्यामिति' },
        summary: {
          en: 'How spikes transmit sensory and cognitive variables through firing rate, precise spike timing, and low-dimensional neural manifolds.',
          hi: 'फायरिंग दर, सटीक स्पाइक समय और तंत्रिका मैनिफोल्ड के माध्यम से न्यूरॉन्स सूचना कैसे वहन करते हैं।',
        },
        status: 'established',
        readingMinutes: 7,
        sections: [
          {
            heading: { en: 'From Single Spikes to Neural Manifolds', hi: 'एकल स्पाइक से तंत्रिका मैनिफोल्ड तक' },
            body: {
              en: 'Early sensory physiology emphasized firing-rate coding (spikes/sec). Contemporary Neuropixels recordings of thousands of simultaneous neurons reveal that network dynamics evolve along low-dimensional curved subspaces ("neural manifolds") governed by recurrent connectivity.',
              hi: 'प्रारंभिक शोध ने फायरिंग दर पर बल दिया; आधुनिक न्यूरोपिक्सल रिकॉर्डिंग दर्शाती है कि हजारों न्यूरॉन निम्न-आयामी "तंत्रिका मैनिफोल्ड" पर सामूहिक गतिकी में कार्य करते हैं।',
            },
          },
        ],
      },
    ],
  },

  {
    id: 'neurobiology',
    number: '12',
    pillar: 'neural-substrate',
    title: { en: 'Neurobiology', hi: 'तंत्रिका जीवविज्ञान (Neurobiology)' },
    subtitle: {
      en: 'Ion channels, action potential biophysics, neurotransmitter pharmacology, and glial physiology.',
      hi: 'आयन चैनल, क्रिया-विभव जैव-भौतिकी, न्यूरोट्रांसमीटर औषधविज्ञान और ग्लायल कोशिका कार्यिकी।',
    },
    overview: {
      en: 'Neurobiology examines the molecular and cellular machinery of excitable membranes: voltage-gated Na⁺/K⁺/Ca²⁺ channels, SNARE-mediated vesicular release, metabotropic GPCR cascades, and metabolic coupling between astrocytes, oligodendrocytes, and neurons.',
      hi: 'तंत्रिका जीवविज्ञान उत्तेजनीय झिल्लियों की आणविक मशीनरी—आयन चैनल, SNARE पुटिका संलयन, रिसेप्टर्स तथा एस्ट्रोसाइट व ऑलिगोडेंड्रोसाइट की भूमिका का अध्ययन करता है।',
    },
    epistemicNote: {
      en: 'Membrane biophysics and classical synaptic transmission are textbook consensus; glia-neuron tripartite computation and non-canonical neuromodulation remain active research areas.',
      hi: 'झिल्ली जैव-भौतिकी स्थापित है; ग्लायल-न्यूरॉन त्रिपक्षीय संगणना सक्रिय शोध का क्षेत्र है।',
    },
    featuredLab: 'neuron-explorer',
    books: [
      {
        title: 'From Neuron to Brain (6th ed.)',
        authors: 'John G. Nicholls, A. Robert Martin, Paul A. Fuchs, David A. Brown, Mathew E. Diamond, David A. Weisblat',
        year: 2012,
        publisher: 'Sinauer Associates',
        note: {
          en: 'Classic cellular neurobiology exposition from squid giant axon biophysics to mammalian synaptic circuits.',
          hi: 'स्क्विड विशाल अक्षतंतु से लेकर स्तनधारी अंतर्ग्रथनी परिपथों तक कोशिकीय तंत्रिका-जीवविज्ञान का उत्कृष्ट ग्रंथ।',
        },
      },
    ],
    papers: [
      {
        title: 'A quantitative description of membrane current and its application to conduction and excitation in nerve',
        authors: 'A. L. Hodgkin & A. F. Huxley',
        journal: 'The Journal of Physiology',
        year: 1952,
        identifier: 'doi:10.1113/jphysiol.1952.sp004764',
        summary: {
          en: 'Formulated the nonlinear differential equations describing Na⁺ and K⁺ conductances during action potential propagation.',
          hi: 'क्रिया-विभव संचरण के दौरान Na⁺ और K⁺ चालकता का सटीक गणितीय समीकरण प्रस्तुत किया।',
        },
      },
    ],
    caseStudies: [
      {
        id: 'cs-myasthenia',
        title: { en: 'Myasthenia Gravis (Autoimmune nAChR Blockade)', hi: 'मायस्थेनिया ग्रेविस (स्व-प्रतिरक्षी अंतर्ग्रथन अवरोध)' },
        subjectCode: 'Patrick & Lindstrom (1973)',
        yearOrPeriod: '1973',
        anatomicalFocus: { en: 'Neuromuscular junction nicotinic acetylcholine receptors', hi: 'तंत्रिका-पेशी संगम के निकोटिनिक एसिटिलकोलीन रिसेप्टर्स' },
        clinicalObservation: {
          en: 'Fluctuating fatigable skeletal muscle weakness reversible with acetylcholinesterase inhibitors.',
          hi: 'थकान के साथ बढ़ती पेशीय कमजोरी जो एसिटिलकोलीनएस्टरेज़ अवरोधकों से सुधरती है।',
        },
        scientificSignificance: {
          en: 'Demonstrated how quantitative loss of postsynaptic receptor density reduces the synaptic safety factor.',
          hi: 'पोस्टसिनेप्टिक रिसेप्टर घनत्व घटने से अंतर्ग्रथनी सुरक्षा गुणांक कैसे कम होता है—यह स्पष्ट किया।',
        },
      },
    ],
    discoveries: [
      {
        year: '1921',
        investigator: 'Otto Loewi',
        title: { en: 'Chemical Neurotransmission (Vagusstoff / Acetylcholine)', hi: 'रासायनिक तंत्रिका संचरण (एसिटिलकोलीन)' },
        significance: {
          en: 'Proved that nerve impulses across synapses can be mediated by diffusible chemical messengers rather than purely electrical continuity.',
          hi: 'सिद्ध किया कि अंतर्ग्रथन पर संकेत संचरण रासायनिक संदेशवाहकों द्वारा होता है।',
        },
      },
    ],
    theories: [
      {
        name: { en: 'Quantal Vesicular Release Hypothesis', hi: 'क्वांटल पुटिका उत्सर्जन सिद्धांत' },
        proponents: 'Bernard Katz & José del Castillo',
        year: '1954',
        status: 'established',
        summary: {
          en: 'Neurotransmitter is released in discrete multimolecular packets ("quanta") corresponding to single synaptic vesicles fusing via Ca²⁺-triggered SNARE complexes.',
          hi: 'न्यूरोट्रांसमीटर निश्चित पैकेट ("क्वांटा") में मुक्त होता है, जो एकल पुटिका के संलयन के अनुरूप है।',
        },
        evidenceAndCritique: {
          en: 'Confirmed electrophysiologically (miniature end-plate potentials) and via freeze-fracture electron microscopy.',
          hi: 'इलेक्ट्रोफिजियोलॉजी और इलेक्ट्रॉन सूक्ष्मदर्शी द्वारा पूर्णतः प्रमाणित।',
        },
      },
    ],
    experiments: [
      {
        title: { en: 'Voltage-Clamp & Patch-Clamp Single Channel Recording', hi: 'वोल्टेज-क्लैंप एवं पैच-क्लैंप एकल चैनल रिकॉर्डिंग' },
        paradigm: { en: 'Cole, Hodgkin & Huxley (1949–1952); Neher & Sakmann (1976)', hi: 'वोल्टेज और पैच क्लैंप तकनीक' },
        finding: {
          en: 'Isolated discrete picoampere currents through individual ion channel proteins opening stochastically.',
          hi: 'एकल आयन चैनल प्रोटीन से प्रवाहित होने वाली सूक्ष्म पिकोएम्पीयर धाराओं का प्रत्यक्ष मापन किया।',
        },
        linkedLab: 'neuron-explorer',
      },
    ],
    topics: [
      {
        id: 'neuron-doctrine',
        levelLabel: { en: 'Level 1 · Cellular Foundation', hi: 'स्तर 1 · कोशिकीय आधार' },
        title: { en: 'The Neuron Doctrine & Membrane Excitability', hi: 'न्यूरॉन सिद्धांत एवं झिल्ली उत्तेजनीयता' },
        summary: {
          en: 'Discrete cellular architecture, Nernst/Goldman resting potentials, and all-or-none action potential propagation.',
          hi: 'स्वतंत्र न्यूरॉन इकाई, विश्राम झिल्ली विभव और ऑल-ऑर-नन क्रिया-विभव संचरण।',
        },
        status: 'established',
        readingMinutes: 8,
        diagram: 'action-potential',
        linkedLab: 'neuron-explorer',
        sections: [
          {
            heading: { en: 'Electrochemical Equilibrium', hi: 'विद्युत-रासायनिक संतुलन' },
            body: {
              en: 'At rest (~−70 mV), intracellular K⁺ (~140 mM) vastly exceeds extracellular K⁺ (~4 mM), while Na⁺ (~145 mM outside vs ~12 mM inside) is held back by a selective permeability barrier. The Goldman–Hodgkin–Katz equation weights each ion’s Nernst equilibrium by membrane permeability.',
              hi: 'विश्राम अवस्था (~−70 mV) में कोशिका के भीतर K⁺ अधिक और बाहर Na⁺ अधिक होता है। गोल्डमैन-हॉजकिन-काट्ज़ समीकरण झिल्ली पारगम्यता के अनुसार विभव निर्धारित करता है।',
            },
          },
        ],
      },
    ],
  },

  {
    id: 'neuroplasticity',
    number: '18',
    pillar: 'neural-substrate',
    title: { en: 'Neuroplasticity', hi: 'तंत्रिका सुघट्यता (Neuroplasticity)' },
    subtitle: {
      en: 'Hebbian synaptic plasticity, structural spine remodeling, critical periods, and adult neurogenesis.',
      hi: 'हेब्बियन अंतर्ग्रथनी सुघट्यता, संरचनात्मक काँटा पुनर्गठन, क्रांतिक काल और वयस्क न्यूरोजेनेसिस।',
    },
    overview: {
      en: 'The brain continuously reconfigures synaptic weights, dendritic spine morphology, axonal sprouting, and myelin thickness in response to experience, learning, and injury.',
      hi: 'मस्तिष्क अनुभव, अधिगम और क्षति के उत्तर में अंतर्ग्रथनी भार, द्रुमाश्म काँटों के आकार और मायेलिन मोटाई को निरंतर पुनर्गठित करता रहता है।',
    },
    epistemicNote: {
      en: 'Activity-dependent LTP/LTD and cortical map reorganization are established; the functional magnitude of adult human hippocampal neurogenesis remains actively debated.',
      hi: 'LTP/LTD और वल्कुटीय मानचित्र पुनर्गठन स्थापित हैं; वयस्क मानव हिप्पोकैम्पस में नए न्यूरॉन्स बनने की दर पर वैज्ञानिक बहस जारी है।',
    },
    featuredLab: 'memory-lab',
    books: [
      {
        title: 'The Organization of Behavior: A Neuropsychological Theory',
        authors: 'Donald O. Hebb',
        year: 1949,
        publisher: 'Wiley',
        note: {
          en: 'Introduced Hebbian learning ("cells that fire together, wire together") and cell assemblies.',
          hi: 'हेब्बियन अधिगम और कोशिका-समूह सिद्धांत का ऐतिहासिक आधार।',
        },
      },
    ],
    papers: [
      {
        title: 'Long-lasting potentiation of synaptic transmission in the dentate area of the anaesthetized rabbit',
        authors: 'T. V. P. Bliss & T. Lømo',
        journal: 'The Journal of Physiology',
        year: 1973,
        identifier: 'doi:10.1113/jphysiol.1973.sp010273',
        summary: {
          en: 'First experimental demonstration of persistent Long-Term Potentiation (LTP) in mammalian hippocampus.',
          hi: 'स्तनधारी हिप्पोकैम्पस में दीर्घकालिक प्रबलन (LTP) का पहला प्रयोगात्मक प्रदर्शन।',
        },
      },
      {
        title: 'Navigation-related structural change in the hippocampi of taxi drivers',
        authors: 'Eleanor A. Maguire et al.',
        journal: 'PNAS',
        year: 2000,
        identifier: 'doi:10.1073/pnas.070039597',
        summary: {
          en: 'Showed larger posterior hippocampal gray-matter volume correlating with years of spatial navigation experience.',
          hi: 'लंदन के टैक्सी चालकों में स्थानिक अनुभव के साथ पश्च हिप्पोकैम्पस आयतन में वृद्धि दर्शाई।',
        },
      },
    ],
    caseStudies: [
      {
        id: 'cs-phantom',
        title: { en: 'Post-Amputation Cortical Remapping', hi: 'अंग-विच्छेदन के बाद वल्कुटीय मानचित्र पुनर्गठन' },
        subjectCode: 'Merzenich / Ramachandran',
        yearOrPeriod: '1984–1998',
        anatomicalFocus: { en: 'Primary somatosensory cortex (S1 / BA 3b)', hi: 'प्राथमिक स्पर्श-संवेदी वल्कुट (S1)' },
        clinicalObservation: {
          en: 'Adjacent intact sensory representations (e.g., face) expand into deafferented hand territory in S1.',
          hi: 'अंग हानि के बाद निकटवर्ती संवेदी क्षेत्र खाली हुए वल्कुटीय क्षेत्र में फैल जाते हैं।',
        },
        scientificSignificance: {
          en: 'Demonstrated adult human somatotopic plasticity driven by unmasking of silent lateral connections.',
          hi: 'वयस्क मानव मस्तिष्क में पार्श्वीय संयोजनों द्वारा संरचनात्मक सुघट्यता सिद्ध हुई।',
        },
      },
    ],
    discoveries: [
      {
        year: '1963–1970',
        investigator: 'David Hubel & Torsten Wiesel',
        title: { en: 'Visual Critical Period & Ocular Dominance Plasticity', hi: 'दृष्टि क्रांतिक काल एवं नेत्र-प्रभुत्व सुघट्यता' },
        significance: {
          en: 'Showed monocular deprivation during early developmental windows permanently shifts V1 ocular dominance columns.',
          hi: 'प्रारंभिक विकास काल में संवेदी वंचन से वल्कुटीय परिपथ स्थायी रूप से परिवर्तित हो जाते हैं।',
        },
      },
    ],
    theories: [
      {
        name: { en: 'Spike-Timing-Dependent Plasticity (STDP)', hi: 'स्पाइक-समय-आधारित सुघट्यता (STDP)' },
        proponents: 'Guo-qiang Bi & Mu-ming Poo; Henry Markram',
        year: '1997–1998',
        status: 'established',
        summary: {
          en: 'Presynaptic spikes arriving ~10–20 ms before postsynaptic spikes induce LTP, whereas reversed timing induces LTD.',
          hi: 'पोस्टसिनेप्टिक स्पाइक से ठीक पहले आने वाला प्रीसिनेप्टिक स्पाइक LTP उत्पन्न करता है और विपरीत क्रम LTD।',
        },
        evidenceAndCritique: {
          en: 'Observed across cortical and hippocampal synapses; modulated in vivo by dopamine and acetylcholine ("three-factor rules").',
          hi: 'डोपामीन और एसिटिलकोलीन जैसे न्यूरोमॉड्यूलेटर द्वारा जीवित मस्तिष्क में नियंत्रित।',
        },
      },
    ],
    experiments: [
      {
        title: { en: 'NMDA Coincidence Detection & CaMKII Autophosphorylation', hi: 'NMDA संयोग संसूचन एवं CaMKII सक्रियण' },
        paradigm: { en: 'Hippocampal Schaffer-collateral slice electrophysiology', hi: 'हिप्पोकैम्पल स्लाइस इलेक्ट्रोफिजियोलॉजी' },
        finding: {
          en: 'Simultaneous glutamate binding and postsynaptic depolarization expels Mg²⁺ from NMDA pores, admitting Ca²⁺ to trigger AMPA insertion.',
          hi: 'ग्लूटामेट और विध्रुवण के संयोग से NMDA से Mg²⁺ हटता है, Ca²⁺ प्रवेश करता है और नए AMPA रिसेप्टर्स जुड़ते हैं।',
        },
        linkedLab: 'memory-lab',
      },
    ],
    topics: [
      {
        id: 'synaptic-ltp-ltd',
        levelLabel: { en: 'Level 1 · Synaptic Rules', hi: 'स्तर 1 · अंतर्ग्रथनी नियम' },
        title: { en: 'LTP, LTD & Homeostatic Synaptic Scaling', hi: 'LTP, LTD एवं समस्थैतिक अंतर्ग्रथनी संतुलन' },
        summary: {
          en: 'How positive-feedback Hebbian strengthening is stabilized by negative-feedback homeostatic scaling.',
          hi: 'हेब्बियन प्रबलन को अस्थिर होने से बचाने वाला समस्थैतिक अंतर्ग्रथनी संतुलन।',
        },
        status: 'established',
        readingMinutes: 7,
        diagram: 'ltp-synapse',
        linkedLab: 'memory-lab',
        sections: [
          {
            heading: { en: 'Early vs. Late Phase LTP', hi: 'प्रारंभिक बनाम विलंबित LTP' },
            body: {
              en: 'Early-LTP (1–3 hours) requires kinase phosphorylation (CaMKII, PKC) and AMPA receptor trafficking without new protein synthesis. Late-LTP (>24 hours) requires PKA/MAPK signaling to the nucleus, CREB phosphorylation, and de novo synthesis of plasticity-related proteins.',
              hi: 'प्रारंभिक LTP बिना नए प्रोटीन संश्लेषण के AMPA रिसेप्टर्स बढ़ाता है, जबकि दीर्घकालिक Late-LTP के लिए CREB सक्रियण और नए प्रोटीन संश्लेषण की आवश्यकता होती है।',
            },
          },
        ],
      },
    ],
  },
];
