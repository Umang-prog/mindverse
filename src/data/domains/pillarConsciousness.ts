import type { Domain } from '../../types/knowledge';

export const PILLAR_CONSCIOUSNESS_DOMAINS: Domain[] = [
  {
    id: 'consciousness',
    number: '04',
    pillar: 'consciousness-inner',
    title: { en: 'Consciousness', hi: 'चेतना विज्ञान (Consciousness)' },
    subtitle: {
      en: 'Neural correlates of consciousness (NCC), GNWT, Integrated Information Theory (IIT), and predictive selfhood.',
      hi: 'चेतना के तंत्रिका सहसंबंध (NCC), वैश्विक कार्यक्षेत्र (GNWT), एकीकृत सूचना सिद्धांत (IIT) और आत्म-बोध।',
    },
    overview: {
      en: 'Consciousness science distinguishes arousal/wakefulness (brainstem-thalamic state) from phenomenal content (what it is like to experience). Leading theories remain under active adversarial empirical testing.',
      hi: 'चेतना विज्ञान जागरण अवस्था को आनुभविक विषयवस्तु से अलग करता है। प्रमुख सिद्धांत वर्तमान में सक्रिय प्रतिकूल प्रयोगात्मक परीक्षण के अधीन हैं।',
    },
    epistemicNote: {
      en: 'Distinguishing conscious access from unconscious processing is empirical; competing theoretical frameworks (GNWT, IIT, HOT, Predictive Processing) remain actively debated without consensus.',
      hi: 'सचेत अभिगम को अचेतन प्रसंस्करण से अलग करना प्रयोगात्मक है; GNWT, IIT और HOT जैसे प्रमुख सिद्धांतों पर अभी सर्वसम्मति नहीं है।',
    },
    featuredLab: 'consciousness-explorer',
    brainRegionFocus: 'thalamus',
    books: [
      {
        title: 'Consciousness and the Brain: Deciphering How the Brain Codes Our Thoughts',
        authors: 'Stanislas Dehaene',
        year: 2014,
        publisher: 'Viking',
        note: {
          en: 'Experimental synthesis of masking paradigms, P300 ignition, and Global Neuronal Workspace Theory.',
          hi: 'वैश्विक तंत्रिका कार्यक्षेत्र सिद्धांत (GNWT) और P300 प्रज्वलन पर प्रयोगात्मक विश्लेषण।',
        },
      },
      {
        title: 'Being You: A New Science of Consciousness',
        authors: 'Anil Seth',
        year: 2021,
        publisher: 'Faber & Faber',
        note: {
          en: 'Frames perceptual and embodied selfhood through controlled hallucination and predictive active inference.',
          hi: 'पूर्वानुमानित प्रसंस्करण और नियंत्रित अनुभूति के माध्यम से चेतना की व्याख्या।',
        },
      },
    ],
    papers: [
      {
        title: 'An adversarial collaboration to critically evaluate theories of consciousness',
        authors: 'Cogitate Consortium (Melloni, Mudrik, Pitts, Koch, Dehaene, Tononi et al.)',
        journal: 'Nature (Preprint / 2023–2025)',
        year: 2025,
        identifier: 'doi:10.1038/s41586-025-08888-1',
        summary: {
          en: 'Preregistered multi-modal adversarial test challenging key predictions of both IIT (sustained posterior synchronization) and GNWT (late prefrontal offset ignition).',
          hi: 'पूर्व-पंजीकृत बहु-प्रयोगशाला परीक्षण जिसने IIT और GNWT दोनों की कुछ प्रमुख भविष्यवाणियों को चुनौती दी।',
        },
      },
    ],
    caseStudies: [
      {
        id: 'cs-minimally-conscious',
        title: { en: 'Covert Awareness in Vegetative / Unresponsive Wakefulness Syndrome', hi: 'अप्रतिक्रियाशील जागृति अवस्था में गुप्त चेतना' },
        subjectCode: 'Owen et al. (2006)',
        yearOrPeriod: '2006',
        anatomicalFocus: { en: 'Supplementary motor area (SMA) & parahippocampal gyrus', hi: 'सहायक प्रेरक क्षेत्र (SMA) एवं पैराहिप्पोकैम्पल गाइरस' },
        clinicalObservation: {
          en: 'A behaviorally unresponsive patient instructed to imagine playing tennis or walking through her home showed fMRI activations indistinguishable from healthy volunteers.',
          hi: 'बाहरी रूप से अप्रतिक्रियाशील रोगी में टेनिस खेलने की कल्पना करने पर स्वस्थ व्यक्तियों जैसा fMRI पैटर्न देखा गया।',
        },
        scientificSignificance: {
          en: 'Proved motor unresponsiveness does not preclude intact conscious command-following (cognitive motor dissociation).',
          hi: 'सिद्ध किया कि शारीरिक प्रतिक्रिया के अभाव में भी आंतरिक सचेत संज्ञान उपस्थित हो सकता है।',
        },
      },
    ],
    discoveries: [
      {
        year: '1990',
        investigator: 'Francis Crick & Christof Koch',
        title: { en: 'Empirical Program for Neural Correlates of Consciousness (NCC)', hi: 'चेतना के तंत्रिका सहसंबंध (NCC) का शोध कार्यक्रम' },
        significance: {
          en: 'Shifted consciousness from purely philosophical speculation to testable neurobiological protocols.',
          hi: 'चेतना को केवल दार्शनिक अनुमान से निकालकर परीक्षणीय तंत्रिका-वैज्ञानिक प्रयोगों के दायरे में लाया।',
        },
      },
    ],
    theories: [
      {
        name: { en: 'Global Neuronal Workspace Theory (GNWT)', hi: 'वैश्विक तंत्रिका कार्यक्षेत्र सिद्धांत (GNWT)' },
        proponents: 'Bernard Baars, Stanislas Dehaene, Jean-Pierre Changeux',
        year: '1988 / 2001',
        status: 'debated',
        summary: {
          en: 'Consciousness arises when local sensory representations trigger nonlinear "ignition" across long-range frontoparietal pyramidal hubs, broadcasting information globally.',
          hi: 'जब स्थानीय संवेदी संकेत अग्र-पार्श्व (frontoparietal) हब्स में वैश्विक प्रज्वलन उत्पन्न कर मस्तिष्क भर में प्रसारित होते हैं, तब सचेत बोध होता है।',
        },
        evidenceAndCritique: {
          en: 'Explains late P3b/prefrontal ignition in masking; criticized for conflating cognitive reportability/access with phenomenal experience.',
          hi: 'मास्किंग प्रयोगों की व्याख्या करता है; पर आनुभविक चेतना को रिपोर्ट करने की क्षमता से मिलाने की आलोचना होती है।',
        },
      },
      {
        name: { en: 'Integrated Information Theory (IIT 4.0)', hi: 'एकीकृत सूचना सिद्धांत (IIT 4.0)' },
        proponents: 'Giulio Tononi, Christof Koch',
        year: '2004–2023',
        status: 'debated',
        summary: {
          en: 'Starts from phenomenological axioms to identify consciousness with a physical system’s maximal irreducible cause-effect power (Φ), prioritizing posterior cortical hot zones.',
          hi: 'चेतना को किसी भौतिक तंत्र की अपरिवर्तनीय एकीकृत कार्य-कारण शक्ति (Φ) मानता है और पश्च वल्कुटीय क्षेत्र को प्रमुख मानता है।',
        },
        evidenceAndCritique: {
          en: 'Accounts for cerebellar non-consciousness despite high neuron count; criticized over falsifiability of Φ in large brains and panpsychist implications.',
          hi: 'अनुमस्तिष्क में चेतना क्यों नहीं होती इसकी व्याख्या करता है; बड़े मस्तिष्कों में Φ की गणना और दार्शनिक निहितार्थों पर विवाद है।',
        },
      },
    ],
    experiments: [
      {
        title: { en: 'Binocular Rivalry & Backward Masking', hi: 'द्विनेत्री प्रतिद्वंद्विता एवं पश्च मास्किंग' },
        paradigm: { en: 'Constant retinal input yielding fluctuating conscious percepts', hi: 'स्थिर रेटिनल निवेश के बावजूद बदलती सचेत अनुभूति' },
        finding: {
          en: 'Allows isolating neural activity tracking subjective perception rather than physical stimulus parameters.',
          hi: 'भौतिक उद्दीपन को स्थिर रखकर केवल आत्मनिष्ठ सचेत बोध से जुड़े तंत्रिका संकेतों को अलग किया जा सकता है।',
        },
        linkedLab: 'consciousness-explorer',
      },
    ],
    topics: [
      {
        id: 'theories-of-consciousness',
        levelLabel: { en: 'Level 1 · Competing Paradigms', hi: 'स्तर 1 · प्रतिस्पर्धी सिद्धांत' },
        title: { en: 'GNWT, IIT, Predictive Processing & Higher-Order Theories', hi: 'GNWT, IIT, पूर्वानुमानित प्रसंस्करण एवं उच्च-क्रम सिद्धांत' },
        summary: {
          en: 'Rigorous comparison of where the brain generates phenomenal experience vs. global cognitive broadcast.',
          hi: 'मस्तिष्क में आनुभविक अनुभूति बनाम वैश्विक संज्ञानात्मक प्रसार के सिद्धांतों की तुलनात्मक समीक्षा।',
        },
        status: 'debated',
        readingMinutes: 8,
        linkedLab: 'consciousness-explorer',
        sections: [
          {
            heading: { en: 'Access Consciousness vs. Phenomenal Consciousness', hi: 'अभिगम चेतना बनाम आनुभविक चेतना' },
            body: {
              en: 'Ned Block distinguished Phenomenal Consciousness (P-consciousness: subjective sensory quality) from Access Consciousness (A-consciousness: availability for reasoning, working memory, and verbal report). GNWT models A-consciousness via frontoparietal broadcast, whereas IIT and local recurrency theories target P-consciousness in posterior sensory-parietal zones.',
              hi: 'नेड ब्लॉक ने आनुभविक चेतना (अनुभूति की गुणवत्ता) को अभिगम चेतना (तर्क व रिपोर्ट हेतु उपलब्धता) से अलग किया। GNWT मुख्यतः अभिगम और IIT मुख्यतः आनुभविक संरचना को लक्षित करता है।',
            },
          },
        ],
      },
    ],
  },

  {
    id: 'subconscious-processes',
    number: '06',
    pillar: 'consciousness-inner',
    title: { en: 'Subconscious Processes', hi: 'अवचेतन प्रक्रियाएँ (Subconscious Processes)' },
    subtitle: {
      en: 'Implicit memory, subliminal priming, procedural automaticity, and blindsight dissociation.',
      hi: 'अंतर्निहित स्मृति, अवचेतन प्राइमिंग, स्वचालित कौशल और ब्लाइंडसाइट पृथक्करण।',
    },
    overview: {
      en: 'Most neural computation—from autonomic homeostasis and basal-ganglia motor habits to early semantic/orthographic priming and subcortical threat appraisal—executes outside conscious reportability.',
      hi: 'अधिकांश तंत्रिका संगणना—स्वायत्त नियंत्रण, कौशल आदतें, अवचेतन प्राइमिंग और त्वरित संकट मूल्यांकन—सचेत जागरूकता के बाहर संचालित होती है।',
    },
    epistemicNote: {
      en: 'Empirical implicit priming, procedural learning, and blindsight are established; older psychoanalytic claims of symbolic repression lack direct neurobiological validation.',
      hi: 'प्रायोगिक प्राइमिंग, कौशल स्मृति और ब्लाइंडसाइट प्रमाणित हैं; पारंपरिक मनोविश्लेषणात्मक दमन दावों का प्रत्यक्ष तंत्रिका प्रमाण सीमित है।',
    },
    books: [
      {
        title: 'Strangers to Ourselves: Discovering the Adaptive Unconscious',
        authors: 'Timothy D. Wilson',
        year: 2002,
        publisher: 'Harvard University Press',
        note: {
          en: 'Empirical cognitive-social account of non-conscious information processing distinct from Freudian metapsychology.',
          hi: 'वैज्ञानिक संज्ञानात्मक अवचेतन का प्रयोगात्मक विश्लेषण।',
        },
      },
    ],
    papers: [
      {
        title: 'Visual capacity in the hemianopic field following a restricted occipital ablation',
        authors: 'Lawrence Weiskrantz et al.',
        journal: 'Brain',
        year: 1974,
        identifier: 'doi:10.1093/brain/97.1.709',
        summary: {
          en: 'Documented "blindsight": above-chance forced-choice visual localization without conscious visual awareness after V1 injury.',
          hi: 'V1 क्षति के बाद सचेत दृष्टि के बिना भी सही स्थान पहचान ("ब्लाइंडसाइट") का प्रमाण दिया।',
        },
      },
    ],
    caseStudies: [
      {
        id: 'cs-db-blindsight',
        title: { en: 'Patient D.B. (Subcortical Blindsight)', hi: 'रोगी D.B. (अवचेतन ब्लाइंडसाइट)' },
        subjectCode: 'D.B. (Weiskrantz)',
        yearOrPeriod: '1974–1986',
        anatomicalFocus: { en: 'Right calcarine V1 lesion sparing superior colliculus/pulvinar', hi: 'दायाँ V1 क्षेत्र (कोलिकुलस पथ सुरक्षित)' },
        clinicalObservation: {
          en: 'Reported seeing nothing in the left hemifield yet pointed accurately to flashed targets and discriminated orientations when forced to guess.',
          hi: 'रोगी ने कुछ न देखने की बात कही, फिर भी अनुमान लगाने पर लक्ष्य की दिशा व स्थिति सटीक बताई।',
        },
        scientificSignificance: {
          en: 'Demonstrated parallel subcortical visuomotor pathways operating independently of cortical conscious sight.',
          hi: 'सचेत दृष्टि से स्वतंत्र उप-वल्कुटीय दृश्य-प्रेरक मार्गों को सिद्ध किया।',
        },
      },
    ],
    discoveries: [
      {
        year: '1977',
        investigator: 'Richard Nisbett & Timothy Wilson',
        title: { en: 'Introspective Blindness in Causal Attribution', hi: 'कारण-निर्धारण में आत्मनिरीक्षण की सीमा' },
        significance: {
          en: 'Showed participants often confabulate plausible reasons for choices actually driven by unreportable situational cues.',
          hi: 'दर्शाया कि लोग अवचेतन संकेतों से प्रभावित निर्णयों के लिए बाद में तार्किक दिखने वाले कारण गढ़ लेते हैं।',
        },
      },
    ],
    theories: [
      {
        name: { en: 'Adaptive Unconscious & Procedural Automaticity', hi: 'अनुकूली अवचेतन एवं स्वचालित प्रक्रिया' },
        proponents: 'Timothy Wilson, John Bargh, Ann Graybiel',
        year: '1990–Present',
        status: 'established',
        summary: {
          en: 'Habitual sensorimotor chunking in dorsolateral striatum offloads executive cortex, executing complex sequences rapidly without conscious monitoring.',
          hi: 'डॉर्सोलेटरल स्ट्रायटम में आदतों का समूहन कार्यकारी वल्कुट का भार कम कर तीव्र स्वचालित क्रिया संभव बनाता है।',
        },
        evidenceAndCritique: {
          en: 'Habit automaticity and implicit motor sequence learning are robust; claims of strong subliminal behavioral persuasion are tightly constrained.',
          hi: 'कौशल स्वचालन ठोस है; अत्यधिक अवचेतन मन-नियंत्रण के दावे अतिरंजित पाए गए हैं।',
        },
      },
    ],
    experiments: [
      {
        title: { en: 'Masked Semantic Priming', hi: 'मास्क्ड शब्दार्थ प्राइमिंग प्रयोग' },
        paradigm: { en: 'Sub-threshold (<33 ms) masked prime preceding lexical decision target (Dehaene et al., 1998)', hi: 'अति-संक्षिप्त मास्क्ड शब्द प्राइम प्रयोग' },
        finding: {
          en: 'Invisible primes measurably speed congruent responses and modulate motor cortex readiness potentials without conscious detection.',
          hi: 'अदृश्य संकेत भी प्रतिक्रिया समय को मापनीय रूप से प्रभावित करते हैं।',
        },
      },
    ],
    topics: [
      {
        id: 'implicit-vs-explicit',
        levelLabel: { en: 'Level 1 · Non-Conscious Computation', hi: 'स्तर 1 · अचेतन संगणना' },
        title: { en: 'Implicit Processing, Masked Priming & Striatal Habit Loops', hi: 'अंतर्निहित प्रसंस्करण, मास्क्ड प्राइमिंग एवं आदत परिपथ' },
        summary: {
          en: 'How unconscious perception differs empirically from conscious global availability.',
          hi: 'अचेतन संवेदी प्रसंस्करण और सचेत वैश्विक उपलब्धता के बीच प्रयोगात्मक अंतर।',
        },
        status: 'established',
        readingMinutes: 6,
        sections: [
          {
            heading: { en: 'Limits of Unconscious Depth', hi: 'अचेतन प्रसंस्करण की सीमाएँ' },
            body: {
              en: 'Empirical research confirms subliminal stimuli undergo visual feature extraction, emotional valence tagging, and single-word semantic activation, but multi-step symbolic arithmetic, sustained planning, and flexible cross-context rule recombination reliably require conscious access.',
              hi: 'प्रयोग दर्शाते हैं कि अवचेतन संकेत शब्दार्थ या संवेगात्मक मूल्य को सक्रिय कर सकते हैं, किंतु बहु-चरणीय तार्किक गणना और लचीली योजना के लिए सचेत अभिगम आवश्यक होता है।',
            },
          },
        ],
      },
    ],
  },

  {
    id: 'dreams-sleep',
    number: '07',
    pillar: 'consciousness-inner',
    title: { en: 'Dreams & Sleep', hi: 'निद्रा एवं स्वप्न विज्ञान (Dreams & Sleep)' },
    subtitle: {
      en: 'Circadian SCN clock, NREM slow-wave vs. REM architecture, glymphatic clearance, and dream neurobiology.',
      hi: 'सर्कैडियन SCN घड़ी, NREM गहन निद्रा बनाम REM चक्र, ग्लायम्फैटिक शोधन और स्वप्न तंत्रिका-जीवविज्ञान।',
    },
    overview: {
      en: 'Sleep is an active, highly structured neurobiological state oscillating every ~90 minutes between slow-wave NREM (memory consolidation, synaptic homeostasis, interstitial clearance) and REM sleep (pontogeniculo-occipital waves, muscular atonia, vivid narrative dreaming).',
      hi: 'निद्रा एक सक्रिय तंत्रिका अवस्था है जो ~90 मिनट के चक्र में NREM (स्मृति समेकन एवं मस्तिष्क शोधन) और REM (तीव्र नेत्र गति, पेशीय शिथिलता एवं सजीव स्वप्न) के बीच दोलन करती है।',
    },
    epistemicNote: {
      en: 'Polysomnographic sleep stages, two-process regulation, and glymphatic clearance in mammals are well-supported; the evolutionary function of dreaming itself (threat simulation vs. memory integration vs. epiphenomenon) remains debated.',
      hi: 'निद्रा चरण और द्वि-प्रक्रिया नियमन स्थापित हैं; स्वप्नों के सटीक उद्विकासीय उद्देश्य पर विभिन्न सिद्धांत प्रचलित हैं।',
    },
    brainRegionFocus: 'brainstem',
    books: [
      {
        title: 'Principles and Practice of Sleep Medicine',
        authors: 'Meir H. Kryger, Thomas Roth, William C. Dement',
        year: 2022,
        publisher: 'Elsevier',
        note: {
          en: 'Comprehensive clinical and basic neurobiology reference for sleep-wake circuitry.',
          hi: 'निद्रा-जागरण तंत्रिका परिपथों और नैदानिक निद्रा चिकित्सा का मानक ग्रंथ।',
        },
      },
    ],
    papers: [
      {
        title: 'Sleep drives metabolite clearance from the adult brain',
        authors: 'Lulu Xie, Maiken Nedergaard et al.',
        journal: 'Science',
        year: 2013,
        identifier: 'doi:10.1126/science.1241224',
        summary: {
          en: 'Demonstrated a ~60% expansion of cortical interstitial space during sleep accelerating convective clearance of beta-amyloid via glymphatic flow.',
          hi: 'निद्रा के दौरान अंतर-कोशिकीय स्थान ~60% फैलकर ग्लायम्फैटिक प्रणाली द्वारा चयापचयी अपशिष्ट को बाहर निकालता है।',
        },
      },
    ],
    caseStudies: [
      {
        id: 'cs-rbd',
        title: { en: 'REM Sleep Behavior Disorder (Loss of Pontine Atonia)', hi: 'REM निद्रा व्यवहार विकार (एटोनिया हानि)' },
        subjectCode: 'Schenck et al. (1986)',
        yearOrPeriod: '1986',
        anatomicalFocus: { en: 'Sublaterodorsal tegmental nucleus / medullary inhibitory relay', hi: 'पोंस-मेडुला अवरोधक पेशी-शिथिलन केंद्रक' },
        clinicalObservation: {
          en: 'Patients physically enact violent or defensive dream narratives because normal REM descending spinal motor paralysis fails.',
          hi: 'REM निद्रा में सामान्य पेशीय पक्षाघात विफल होने पर व्यक्ति अपने स्वप्नों की क्रियाएँ शारीरिक रूप से करने लगता है।',
        },
        scientificSignificance: {
          en: 'Confirmed distinct brainstem circuits separately generate dream imagery and protective motor atonia.',
          hi: 'सिद्ध किया कि स्वप्न निर्माण और सुरक्षात्मक पेशीय शिथिलन अलग-अलग मस्तिष्कस्तंभ परिपथों से नियंत्रित होते हैं।',
        },
      },
    ],
    discoveries: [
      {
        year: '1953',
        investigator: 'Eugene Aserinsky & Nathaniel Kleitman',
        title: { en: 'Discovery of REM Sleep and Its Link to Dreaming', hi: 'REM निद्रा और स्वप्नों से इसके संबंध की खोज' },
        significance: {
          en: 'Overturned the view of sleep as passive quiescence by revealing periodic cortical desynchronization and rapid eye movements.',
          hi: 'निद्रा को निष्क्रिय विश्राम मानने की धारणा तोड़कर सक्रिय REM अवस्था की खोज की।',
        },
      },
    ],
    theories: [
      {
        name: { en: 'Synaptic Homeostasis Hypothesis (SHY)', hi: 'अंतर्ग्रथनी समस्थैतिकता परिकल्पना (SHY)' },
        proponents: 'Giulio Tononi & Chiara Cirelli',
        year: '2003 / 2014',
        status: 'hypothesis',
        summary: {
          en: 'Wakeful learning produces net synaptic potentiation that consumes energy and saturates capacity; NREM slow oscillations globally downscale weak synapses while sparing strong ones.',
          hi: 'जाग्रत अधिगम से अंतर्ग्रथनी भार संतृप्त होता है; NREM धीमी तरंगें कमजोर अंतर्ग्रथनों को समस्थैतिक रूप से घटाकर ऊर्जा और क्षमता बहाल करती हैं।',
        },
        evidenceAndCritique: {
          en: 'Supported by ultrastructural spine shrinkage in mouse cortex during sleep; interacts alongside selective LTP replay.',
          hi: 'माउस वल्कुट में निद्रा के दौरान काँटों के संकुचन से समर्थित; चयनात्मक स्मृति प्रबलन के साथ समन्वित।',
        },
      },
    ],
    experiments: [
      {
        title: { en: 'Polysomnographic Sleep Architecture & Hypnogram Analysis', hi: 'पॉलिसोम्नोग्राफ़ी एवं निद्रा वास्तुकला विश्लेषण' },
        paradigm: { en: 'Simultaneous EEG, EOG, and submental EMG overnight staging', hi: 'EEG, EOG एवं EMG द्वारा रात्रिकालीन निद्रा चरण मापन' },
        finding: {
          en: 'Early night cycles are N3 slow-wave rich (homeostatic sleep pressure), while late morning cycles elongate REM episodes.',
          hi: 'रात्रि के प्रारंभ में गहन N3 निद्रा और भोर की ओर REM चक्र की अवधि बढ़ती है।',
        },
      },
    ],
    topics: [
      {
        id: 'sleep-cycles-dreams',
        levelLabel: { en: 'Level 1 · Chronobiology & Neurobiology', hi: 'स्तर 1 · निद्रा चक्र एवं स्वप्न' },
        title: { en: 'Two-Process Sleep Regulation, NREM/REM Cycles & Dreaming', hi: 'द्वि-प्रक्रिया निद्रा नियमन, NREM/REM चक्र एवं स्वप्न तंत्र' },
        summary: {
          en: 'Interaction of circadian Process C (SCN) with homeostatic adenosine Process S and aminergic/cholinergic REM switching.',
          hi: 'सर्कैडियन प्रक्रिया C (SCN) और एडिनोसिन-आधारित प्रक्रिया S की अंतःक्रिया।',
        },
        status: 'established',
        readingMinutes: 7,
        diagram: 'sleep-architecture',
        sections: [
          {
            heading: { en: 'Borbély’s Two-Process Model & Brainstem Flip-Flop', hi: 'द्वि-प्रक्रिया मॉडल एवं मस्तिष्कस्तंभ स्विच' },
            body: {
              en: 'Sleep propensity reflects the sum of Process S (progressive adenosine accumulation across waking hours, cleared during sleep) and Process C (suprachiasmatic nucleus 24-hour rhythm entrained by melanopsin retinal ganglion cells). At sleep onset, GABAergic/galaninergic VLPO neurons mutually inhibit monoaminergic arousal nuclei in a bistable flip-flop switch.',
              hi: 'निद्रा प्रवृत्ति प्रक्रिया S (जाग्रत रहने पर एडिनोसिन संचयन) और प्रक्रिया C (SCN की 24-घंटे की घड़ी) के योग से नियंत्रित होती है। VLPO केंद्रक और जागृति केंद्रक परस्पर अवरोधन स्विच की तरह कार्य करते हैं।',
            },
          },
        ],
      },
    ],
  },

  {
    id: 'emotions',
    number: '09',
    pillar: 'consciousness-inner',
    title: { en: 'Emotions', hi: 'संवेग एवं भावनात्मक तंत्र (Emotions)' },
    subtitle: {
      en: 'Affective neuroscience, amygdala threat circuits, interoceptive insula, and constructed emotion debate.',
      hi: 'भावात्मक तंत्रिका विज्ञान, एमिग्डाला संकट परिपथ, आंतरिक बोध (इंसुला) और निर्मित संवेग सिद्धांत।',
    },
    overview: {
      en: 'Affective neuroscience investigates how survival circuits (amygdala, hypothalamus, PAG), interoceptive cortical maps (anterior insula, ACC), and conceptual categorization generate fear, reward, empathy, and mood.',
      hi: 'संवेग विज्ञान अध्ययन करता है कि एमिग्डाला, हाइपोथैलेमस, इंसुला और अग्र-सिंगुलेट वल्कुट भय, आनंद, करुणा और मनोदशा कैसे उत्पन्न करते हैं।',
    },
    epistemicNote: {
      en: 'Subcortical survival/threat circuits are established; whether discrete "basic emotions" have dedicated brain modules vs. being constructed from core affect + concepts is a major ongoing scientific debate.',
      hi: 'उप-वल्कुटीय संकट परिपथ स्थापित हैं; "बुनियादी संवेगों" के जन्मजात मॉड्यूल बनाम संज्ञानात्मक निर्माण सिद्धांत के बीच प्रमुख वैज्ञानिक बहस जारी है।',
    },
    brainRegionFocus: 'amygdala',
    books: [
      {
        title: 'The Emotional Brain (LeDoux) & How Emotions Are Made (Barrett)',
        authors: 'Joseph LeDoux; Lisa Feldman Barrett',
        year: 2017,
        publisher: 'Simon & Schuster / Houghton Mifflin',
        note: {
          en: 'Represents two essential contrasting perspectives: survival circuit dual-pathways vs. Theory of Constructed Emotion.',
          hi: 'संवेग विज्ञान के दो प्रमुख विपरीत दृष्टिकोणों का प्रतिनिधित्व करने वाले ग्रंथ।',
        },
      },
    ],
    papers: [
      {
        title: 'The theory of constructed emotion: an active inference account of interoception and categorization',
        authors: 'Lisa Feldman Barrett',
        journal: 'Social Cognitive and Affective Neuroscience',
        year: 2017,
        identifier: 'doi:10.1093/scan/nsw154',
        summary: {
          en: 'Synthesizes predictive interoception and allostasis to argue emotions are predictive categories rather than fixed fingerprints.',
          hi: 'आंतरिक शरीर-संवेदी पूर्वानुमान के आधार पर संवेगों को मस्तिष्क द्वारा निर्मित श्रेणियों के रूप में प्रस्तुत किया।',
        },
      },
    ],
    caseStudies: [
      {
        id: 'cs-sm-amygdala',
        title: { en: 'Patient S.M. (Bilateral Amygdala Calcification)', hi: 'रोगी S.M. (द्विपक्षीय एमिग्डाला क्षति)' },
        subjectCode: 'Feinstein, Adolphs & Damasio',
        yearOrPeriod: '1994–2013',
        anatomicalFocus: { en: 'Bilateral amygdala (Urbach–Wiethe lipoid proteinosis)', hi: 'द्विपक्षीय एमिग्डाला' },
        clinicalObservation: {
          en: 'Selective inability to recognize fearful facial expressions or experience fear to snakes/spiders/haunted stimuli, while still experiencing panic to CO₂-induced air hunger.',
          hi: 'बाहरी खतरों से भय का अनुभव समाप्त, परंतु CO₂ श्वास-अवरोध के प्रति मस्तिष्कस्तंभ द्वारा उत्पन्न तीव्र घबराहट सुरक्षित।',
        },
        scientificSignificance: {
          en: 'Separated amygdala-mediated exteroceptive threat appraisal from brainstem chemosensory panic.',
          hi: 'बाहरी संकट-जन्य भय और मस्तिष्कस्तंभ-आधारित आंतरिक श्वास-घबराहट को पृथक सिद्ध किया।',
        },
      },
    ],
    discoveries: [
      {
        year: '1937',
        investigator: 'James Papez',
        title: { en: 'The Papez Limbic Circuit', hi: 'पापेज़ लिम्बिक परिपथ' },
        significance: {
          en: 'Proposed an interconnected anatomical loop (hippocampus–mammillary bodies–anterior thalamus–cingulate cortex) underlying emotional experience.',
          hi: 'संवेगों के लिए एक परस्पर जुड़े लिम्बिक मस्तिष्क परिपथ का पहला ढाँचा प्रस्तुत किया।',
        },
      },
    ],
    theories: [
      {
        name: { en: 'Basic Emotion Fingerprints vs. Constructed Emotion', hi: 'मूलभूत संवेग मॉड्यूल बनाम निर्मित संवेग सिद्धांत' },
        proponents: 'Ekman / Panksepp vs. Barrett / Russell',
        year: '1992–Present',
        status: 'debated',
        summary: {
          en: 'Basic Emotion models posit evolved discrete affective circuits; Constructionist models argue emotions emerge dynamically from valence, arousal, interoception, and conceptual prediction.',
          hi: 'मूलभूत सिद्धांत जन्मजात पृथक परिपथ मानता है, जबकि निर्माणवादी सिद्धांत उन्हें आंतरिक शारीरिक उत्तेजना और संदर्भ-आधारित भविष्यवाणी का परिणाम मानता है।',
        },
        evidenceAndCritique: {
          en: 'Meta-analyses show overlapping rather than unique single-region fMRI signatures per emotion word, yet subcortical survival circuits (PAG, CeA) retain functional specificity.',
          hi: 'मेटा-विश्लेषण दर्शाते हैं कि वल्कुटीय मानचित्र अतिव्यापी हैं, जबकि उप-वल्कुटीय रक्षा परिपथ विशिष्ट कार्य करते हैं।',
        },
      },
    ],
    experiments: [
      {
        title: { en: 'Pavlovian Fear Conditioning & Extinction', hi: 'पावलोवियन भय अनुकूलन एवं विलोपन' },
        paradigm: { en: 'Auditory CS paired with aversive US; vmPFC-driven extinction learning', hi: 'ध्वनि संकेत और भय अनुकूलन व विलोपन परीक्षण' },
        finding: {
          en: 'Extinction does not erase basolateral amygdala traces; instead vmPFC recruits intercalated GABAergic neurons to inhibit central amygdala output.',
          hi: 'भय विलोपन पुरानी स्मृति को मिटाता नहीं है, बल्कि vmPFC अवरोधक न्यूरॉन्स द्वारा एमिग्डाला को शांत करता है।',
        },
      },
    ],
    topics: [
      {
        id: 'affective-circuits',
        levelLabel: { en: 'Level 1 · Affective Neurocircuitry', hi: 'स्तर 1 · भावात्मक परिपथ' },
        title: { en: 'Survival Circuits, Interoception & Emotion Regulation', hi: 'रक्षा परिपथ, अंतःसंवेदी बोध एवं संवेग नियमन' },
        summary: {
          en: 'How LeDoux’s low/high roads, anterior insula interoception, and prefrontal reappraisal govern affect.',
          hi: 'एमिग्डाला के त्वरित पथ, इंसुला आंतरिक बोध और अग्र-ललाट संवेग नियमन की भूमिका।',
        },
        status: 'established',
        readingMinutes: 6,
        sections: [
          {
            heading: { en: 'Top-Down Cognitive Reappraisal', hi: 'शीर्ष-पाद संज्ञानात्मक पुनर्मूल्यांकन' },
            body: {
              en: 'Cognitive reappraisal recruits dorsolateral and ventrolateral PFC to reinterpret a stressor’s meaning, dampening amygdala reactivity via vmPFC projections—forming the neurobiological rationale behind cognitive-behavioral therapies.',
              hi: 'संज्ञानात्मक पुनर्मूल्यांकन तनावपूर्ण घटना के अर्थ को बदलने के लिए dlPFC को सक्रिय करता है, जो vmPFC के माध्यम से एमिग्डाला की प्रतिक्रिया को कम करता है।',
            },
          },
        ],
      },
    ],
  },

  {
    id: 'perception-senses',
    number: '10',
    pillar: 'consciousness-inner',
    title: { en: 'Perception & Senses', hi: 'प्रत्यक्ष बोध एवं संवेदी तंत्र (Perception & Senses)' },
    subtitle: {
      en: 'Sensory transduction, cortical receptive fields, dorsal/ventral streams, and Bayesian predictive perception.',
      hi: 'संवेदी पारगमन, ग्राही क्षेत्र, पृष्ठीय/उदर दृश्य पथ और बायेसियन पूर्वानुमानित प्रत्यक्ष बोध।',
    },
    overview: {
      en: 'Perception is not passive camera recording; it is active hierarchical Bayesian inference combining noisy sensory transduction (photoreceptors, cochlear hair cells, mechanoreceptors) with prior expectations.',
      hi: 'प्रत्यक्ष बोध केवल निष्क्रिय कैमरा रिकॉर्डिंग नहीं है; यह संवेदी संकेतों को पूर्वानुमानों के साथ जोड़कर अर्थ गढ़ने की सक्रिय बायेसियन प्रक्रिया है।',
    },
    epistemicNote: {
      en: 'Sensory receptor biophysics and retinotopic/tonotopic/somatotopic maps are established; hierarchical predictive coding microcircuit specifics remain an active computational hypothesis.',
      hi: 'संवेदी रिसेप्टर जैव-भौतिकी और मानचित्र स्थापित हैं; पदानुक्रमित पूर्वानुमानित कूटलेखन सूक्ष्मपरिपथ पर शोध जारी है।',
    },
    brainRegionFocus: 'occipital',
    books: [
      {
        title: 'Vision: A Computational Investigation into the Human Representation and Processing of Visual Information',
        authors: 'David Marr',
        year: 1982,
        publisher: 'W. H. Freeman',
        note: {
          en: 'Introduced the three levels of analysis (computational, algorithmic, implementation) transforming vision science.',
          hi: 'दृष्टि विज्ञान में संगणनात्मक, एल्गोरिदमिक और कार्यान्वयन स्तरों की प्रसिद्ध रूपरेखा प्रस्तुत की।',
        },
      },
    ],
    papers: [
      {
        title: 'Predictive coding in the visual cortex: a functional interpretation of some extra-classical receptive-field effects',
        authors: 'Rajesh P. N. Rao & Dana H. Ballard',
        journal: 'Nature Neuroscience',
        year: 1999,
        identifier: 'doi:10.1038/4580',
        summary: {
          en: 'Demonstrated how top-down predictions suppress expected sensory input while bottom-up connections transmit prediction error.',
          hi: 'दिखाया कि शीर्ष-पाद पूर्वानुमान अपेक्षित संकेतों को शांत करते हैं और केवल "पूर्वानुमान त्रुटि" ऊपर भेजी जाती है।',
        },
      },
    ],
    caseStudies: [
      {
        id: 'cs-df-agnosia',
        title: { en: 'Patient D.F. (Visual Form Agnosia vs. Intact Visuomotor Grasping)', hi: 'रोगी D.F. (आकृति अज्ञानता बनाम सुरक्षित हस्त-निर्देशन)' },
        subjectCode: 'Goodale & Milner (1992)',
        yearOrPeriod: '1992',
        anatomicalFocus: { en: 'Bilateral lateral occipital complex (ventral stream)', hi: 'द्विपक्षीय पार्श्व पश्चकपाल क्षेत्र (उदर पथ)' },
        clinicalObservation: {
          en: 'Unable to consciously perceive or report the orientation of a mail slot, yet rotated her hand accurately when posting an envelope into it.',
          hi: 'खाँचे का कोण सचेत रूप से न बता पाने के बावजूद लिफाफा डालते समय हाथ को सटीक कोण पर घुमा लिया।',
        },
        scientificSignificance: {
          en: 'Provided decisive double-dissociation evidence for Vision-for-Perception (ventral) vs. Vision-for-Action (dorsal).',
          hi: 'पहचान-दृष्टि (उदर पथ) और क्रिया-दृष्टि (पृष्ठीय पथ) के दोहरे पृथक्करण का निर्णायक प्रमाण दिया।',
        },
      },
    ],
    discoveries: [
      {
        year: '1867',
        investigator: 'Hermann von Helmholtz',
        title: { en: 'Unconscious Inference in Perception', hi: 'प्रत्यक्ष बोध में अचेतन निष्कर्ष सिद्धांत' },
        significance: {
          en: 'Recognized that ambiguous retinal projections require probabilistic inference from prior world experience—the foundation of modern Bayesian perception.',
          hi: 'पहचाना कि अस्पष्ट रेटिनल छवि की व्याख्या पूर्व अनुभव से संभाव्य निष्कर्ष द्वारा होती है।',
        },
      },
    ],
    theories: [
      {
        name: { en: 'Hierarchical Predictive Processing', hi: 'पदानुक्रमित पूर्वानुमानित प्रसंस्करण' },
        proponents: 'Karl Friston, Andy Clark, Rajesh Rao',
        year: '1999–Present',
        status: 'hypothesis',
        summary: {
          en: 'Deep cortical layers transmit generative predictions downward while superficial pyramidal cells pass precision-weighted prediction errors upward.',
          hi: 'गहरी वल्कुटीय परतें नीचे की ओर पूर्वानुमान भेजती हैं और ऊपरी परतें ऊपर की ओर पूर्वानुमान त्रुटियाँ प्रेषित करती हैं।',
        },
        evidenceAndCritique: {
          en: 'Explains illusions, mismatch negativity, and sensory attenuation; canonical laminar routing remains under microcircuit testing.',
          hi: 'दृष्टि भ्रमों और संवेदी क्षीणन की व्याख्या करता है; सटीक स्तरीय परिपथ परीक्षण जारी है।',
        },
      },
    ],
    experiments: [
      {
        title: { en: 'McGurk Audiovisual Integration & Signal Detection (d′)', hi: 'मैकगर्क श्रव्य-दृश्य एकीकरण एवं सिग्नल संसूचन' },
        paradigm: { en: 'Cross-modal Bayesian cue integration and ROC sensitivity analysis', hi: 'बहु-संवेदी बायेसियन एकीकरण विश्लेषण' },
        finding: {
          en: 'Perception weights auditory and visual cues inversely proportional to each modality’s sensory variance.',
          hi: 'मस्तिष्क प्रत्येक संवेदी स्रोत को उसकी विश्वसनीयता (न्यूनतम प्रसरण) के अनुपात में भार देता है।',
        },
      },
    ],
    topics: [
      {
        id: 'predictive-perception',
        levelLabel: { en: 'Level 1 · Computational Perception', hi: 'स्तर 1 · संगणनात्मक प्रत्यक्ष बोध' },
        title: { en: 'Transduction, Receptive Fields & Predictive Coding', hi: 'संवेदी पारगमन, ग्राही क्षेत्र एवं पूर्वानुमानित कूटलेखन' },
        summary: {
          en: 'How physical energy converts into graded receptor potentials and Bayesian cortical inference.',
          hi: 'भौतिक ऊर्जा का जैव-विद्युत विभव में रूपांतरण और बायेसियन वल्कुटीय अनुमान।',
        },
        status: 'hypothesis',
        readingMinutes: 7,
        diagram: 'predictive-coding',
        sections: [
          {
            heading: { en: 'Two Visual Cortical Streams', hi: 'दो दृश्य वल्कुटीय पथ' },
            body: {
              en: 'From V1, visual processing bifurcates into a ventral occipitotemporal "what" pathway supporting invariant object and face recognition (IT/FFA), and a dorsal occipitoparietal "where/how" pathway computing egocentric spatial coordinates for grasping and saccades.',
              hi: 'V1 के बाद दृश्य सूचना उदर "क्या" पथ (वस्तु/चेहरा पहचान) और पृष्ठीय "कहाँ/कैसे" पथ (हाथ की गति व स्थानिक समन्वय) में विभाजित होती है।',
            },
          },
        ],
      },
    ],
  },

  {
    id: 'attention-awareness',
    number: '17',
    pillar: 'consciousness-inner',
    title: { en: 'Attention & Awareness', hi: 'अवधान एवं सचेत जागरूकता (Attention & Awareness)' },
    subtitle: {
      en: 'Endogenous/exogenous orienting, biased competition, frontoparietal salience networks, and inattentional blindness.',
      hi: 'अंतर्जात/बहिर्जात अवधान, पक्षपाती प्रतिस्पर्धा, फ्रंटोपैरिएटल नेटवर्क और अनवधानी अंधता।',
    },
    overview: {
      en: 'Attention allocates finite neural gain across competing sensory inputs. Dorsal frontoparietal networks (FEF, IPS) steer goal-directed spotlighting while ventral networks (TPJ, VFC) act as a circuit breaker for unexpected salient events.',
      hi: 'अवधान प्रतिस्पर्धी संवेदी संकेतों के बीच सीमित तंत्रिका संसाधनों का आवंटन करता है। पृष्ठीय नेटवर्क लक्ष्य-निर्देशित ध्यान और उदर नेटवर्क आकस्मिक संकेतों पर पुनर्नियंत्रण करता है।',
    },
    epistemicNote: {
      en: 'Biased competition and dorsal/ventral attention networks are established; exact relationship between attention and consciousness (whether attention is strictly necessary or dissociable) remains debated.',
      hi: 'पक्षपाती प्रतिस्पर्धा और अवधान नेटवर्क स्थापित हैं; क्या चेतना अवधान के बिना संभव है—इस पर विमर्श जारी है।',
    },
    featuredLab: 'psychology-lab',
    books: [
      {
        title: 'The Cognitive Neuroscience of Attention',
        authors: 'Michael I. Posner (ed.)',
        year: 2012,
        publisher: 'Guilford Press',
        note: {
          en: 'Integrates alerting, orienting, and executive attention networks.',
          hi: 'सचेतन, अभिविन्यास और कार्यकारी अवधान नेटवर्कों का समग्र संकलन।',
        },
      },
    ],
    papers: [
      {
        title: 'Control of goal-directed and stimulus-driven attention in the brain',
        authors: 'Maurizio Corbetta & Gordon L. Shulman',
        journal: 'Nature Reviews Neuroscience',
        year: 2002,
        identifier: 'doi:10.1038/nrn755',
        summary: {
          en: 'Defined the bilateral Dorsal Attention Network (goal-directed) vs. right-lateralized Ventral Attention Network (reorienting).',
          hi: 'लक्ष्य-निर्देशित पृष्ठीय अवधान नेटवर्क और उद्दीपन-चालित उदर अवधान नेटवर्क का स्पष्ट विभाजन किया।',
        },
      },
    ],
    caseStudies: [
      {
        id: 'cs-neglect',
        title: { en: 'Left Hemispatial Neglect', hi: 'वाम अर्ध-स्थानिक उपेक्षा (Hemispatial Neglect)' },
        subjectCode: 'Mesulam / Karnath',
        yearOrPeriod: '1981–2001',
        anatomicalFocus: { en: 'Right temporoparietal junction & superior temporal/inferior parietal cortex', hi: 'दायाँ टेम्परोपैरिएटल जंक्शन' },
        clinicalObservation: {
          en: 'Patients ignore the left side of space, food on the left half of a plate, or draw only the right half of a clock face despite intact primary visual tracts.',
          hi: 'दृष्टि मार्ग सुरक्षित रहने के बावजूद रोगी घड़ी के केवल दाएँ हिस्से को बनाते हैं और बाईं ओर की उपेक्षा करते हैं।',
        },
        scientificSignificance: {
          en: 'Revealed right-hemisphere dominance for bilateral spatial attentional allocation.',
          hi: 'दोनों दिशाओं में स्थानिक अवधान आवंटन हेतु दाएँ गोलार्ध के प्रभुत्व को सिद्ध किया।',
        },
      },
    ],
    discoveries: [
      {
        year: '1999',
        investigator: 'Daniel Simons & Christopher Chabris',
        title: { en: 'Inattentional Blindness ("Invisible Gorilla")', hi: 'अनवधानी अंधता (Inattentional Blindness)' },
        significance: {
          en: 'Showed ~50% of observers tracking basketball passes completely miss an unexpected person in a gorilla suit walking across center field.',
          hi: 'सिद्ध किया कि किसी कार्य पर ध्यान केंद्रित होने पर सामने से गुजरती स्पष्ट अप्रत्याशित वस्तु भी सचेत बोध से छूट सकती है।',
        },
      },
    ],
    theories: [
      {
        name: { en: 'Biased Competition Theory of Attention', hi: 'अवधान का पक्षपाती प्रतिस्पर्धा सिद्धांत' },
        proponents: 'Robert Desimone & John Duncan',
        year: '1995',
        status: 'established',
        summary: {
          en: 'Multiple objects inside a visual neuron’s receptive field compete for representation; top-down prefrontal bias tips competition toward behaviorally relevant targets.',
          hi: 'एक ही ग्राही क्षेत्र की वस्तुएँ प्रतिनिधित्व हेतु प्रतिस्पर्धा करती हैं; अग्र-ललाट से आने वाला शीर्ष-पाद संकेत लक्ष्य वस्तु को प्राथमिकता देता है।',
        },
        evidenceAndCritique: {
          en: 'Validated by single-unit recordings in macaque V4/IT and human fMRI.',
          hi: 'प्राइमेट V4/IT रिकॉर्डिंग और मानव fMRI से प्रमाणित।',
        },
      },
    ],
    experiments: [
      {
        title: { en: 'Posner Spatial Cueing & Visual Search Slopes', hi: 'पॉज़नर स्थानिक संकेत एवं दृश्य खोज ढलान' },
        paradigm: { en: 'Valid vs. invalid attentional pre-cues & feature/conjunction search', hi: 'वैध बनाम अवैध संकेत एवं दृश्य खोज परीक्षण' },
        finding: {
          en: 'Covert spatial attention accelerates detection at cued locations without eye movements.',
          hi: 'आँखों को हिलाए बिना भी गुप्त स्थानिक अवधान लक्षित स्थान पर पहचान तेज कर देता है।',
        },
        linkedLab: 'psychology-lab',
      },
    ],
    topics: [
      {
        id: 'attention-networks',
        levelLabel: { en: 'Level 1 · Attentional Control', hi: 'स्तर 1 · अवधान नियंत्रण' },
        title: { en: 'Alerting, Orienting & Executive Attention Networks', hi: 'सचेतन, अभिविन्यास एवं कार्यकारी अवधान नेटवर्क' },
        summary: {
          en: 'Neuromodulatory and cortical architectures separating vigilance, spatial orienting, and conflict resolution.',
          hi: 'सतर्कता (नॉरएड्रेनालाईन), स्थानिक ध्यान (एसिटिलकोलीन) और द्वंद्व समाधान (डोपामीन/ACC) के पृथक परिपथ।',
        },
        status: 'established',
        readingMinutes: 6,
        linkedLab: 'psychology-lab',
        sections: [
          {
            heading: { en: 'Attention Without Consciousness?', hi: 'क्या चेतना के बिना अवधान संभव है?' },
            body: {
              en: 'Christof Koch and Naotsugu Tsuchiya argued that top-down attention and conscious awareness are double-dissociable: invisible stimuli can capture spatial attention (attention without awareness), while gist perception of natural scenes can occur with minimal focal attention.',
              hi: 'कोख और त्सुचिया ने तर्क दिया कि अदृश्य उद्दीपन ध्यान आकर्षित कर सकते हैं और व्यापक दृश्य सार न्यूनतम ध्यान में भी अनुभव हो सकता है—अर्थात् दोनों प्रक्रियाएँ आंशिक रूप से पृथक हैं।',
            },
          },
        ],
      },
    ],
  },
];
