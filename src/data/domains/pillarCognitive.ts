import type { Domain } from '../../types/knowledge';

export const PILLAR_COGNITIVE_DOMAINS: Domain[] = [
  {
    id: 'cognitive-psychology',
    number: '03',
    pillar: 'cognitive-architecture',
    title: { en: 'Cognitive Psychology', hi: 'संज्ञानात्मक मनोविज्ञान (Cognitive Psychology)' },
    subtitle: {
      en: 'Mental representations, executive control, cognitive architectures, and chronometric inference.',
      hi: 'मानसिक निरूपण, कार्यकारी नियंत्रण, संज्ञानात्मक संरचना और प्रतिक्रिया-काल विश्लेषण।',
    },
    overview: {
      en: 'Cognitive psychology models the mind as a biological information-processing system using reaction-time chronometry, dual-task interference, priming, and computational modeling to infer internal representations and control processes.',
      hi: 'संज्ञानात्मक मनोविज्ञान प्रतिक्रिया समय, द्वैध-कार्य हस्तक्षेप और संगणनात्मक मॉडलों के माध्यम से मानसिक निरूपण और कार्यकारी नियंत्रण का अध्ययन करता है।',
    },
    epistemicNote: {
      en: 'Core phenomena (Stroop interference, priming, mental rotation, dual-task bottlenecks) are among the most replicated effects in psychology.',
      hi: 'स्ट्रूप हस्तक्षेप, प्राइमिंग और मानसिक घूर्णन जैसे प्रभाव प्रायोगिक मनोविज्ञान के सर्वाधिक प्रमाणित निष्कर्ष हैं।',
    },
    featuredLab: 'psychology-lab',
    books: [
      {
        title: 'Cognitive Psychology (Ulric Neisser, 1967) & Cognitive Psychology: A Student’s Handbook (Eysenck & Keane)',
        authors: 'Ulric Neisser; Michael W. Eysenck & Mark T. Keane',
        year: 2020,
        publisher: 'Psychology Press',
        note: {
          en: 'From the founding manifesto of cognitive science to contemporary cognitive neuropsychology.',
          hi: 'संज्ञानात्मक विज्ञान की आधारशिला से लेकर आधुनिक संज्ञानात्मक तंत्रिका-मनोविज्ञान तक।',
        },
      },
    ],
    papers: [
      {
        title: 'Studies of interference in serial verbal reactions',
        authors: 'John Ridley Stroop',
        journal: 'Journal of Experimental Psychology',
        year: 1935,
        identifier: 'doi:10.1037/h0054651',
        summary: {
          en: 'Demonstrated automatic reading interference when naming ink colors of incongruent color words.',
          hi: 'असंगत रंग शब्दों के स्याही का रंग बताने में स्वचालित पठन हस्तक्षेप का ऐतिहासिक प्रमाण।',
        },
      },
    ],
    caseStudies: [
      {
        id: 'cs-korsakoff',
        title: { en: 'Executive Dyscontrol & Confabulation in Frontal Injury', hi: 'ललाट क्षति में कार्यकारी असंतुलन' },
        subjectCode: 'Shallice & Burgess (1991)',
        yearOrPeriod: '1991',
        anatomicalFocus: { en: 'Rostral prefrontal cortex (BA 10)', hi: 'अग्र-ललाट वल्कुट (BA 10)' },
        clinicalObservation: {
          en: 'Patients with intact IQ failed open-ended real-world multitasking (Six Elements Test) due to strategy-application deficits.',
          hi: 'सामान्य IQ के बावजूद बहु-चरण वास्तविक कार्यों में योजना और अनुक्रमण विफल रहा।',
        },
        scientificSignificance: {
          en: 'Separated general intelligence from Supervisory Attentional System executive control.',
          hi: 'सामान्य बुद्धि को पर्यवेक्षी कार्यकारी नियंत्रण प्रणाली से पृथक सिद्ध किया।',
        },
      },
    ],
    discoveries: [
      {
        year: '1868',
        investigator: 'Franciscus Donders',
        title: { en: 'Mental Chronometry (Subtraction Method)', hi: 'मानसिक कालमापन (Mental Chronometry)' },
        significance: {
          en: 'Proved that internal cognitive operations take measurable milliseconds by comparing simple vs. choice reaction times.',
          hi: 'सरल और चयन प्रतिक्रिया समय की तुलना कर मानसिक प्रक्रियाओं की अवधि मापने की विधि विकसित की।',
        },
      },
    ],
    theories: [
      {
        name: { en: 'Supervisory Attentional System (SAS)', hi: 'पर्यवेक्षी अवधान प्रणाली (SAS)' },
        proponents: 'Donald Norman & Tim Shallice',
        year: '1986',
        status: 'established',
        summary: {
          en: 'Distinguishes automatic contention scheduling of routine schemas from prefrontal supervisory modulation required in novel or conflict situations.',
          hi: 'नियमित स्वचालित क्रियाओं को नवीन या द्वंद्व स्थितियों में आवश्यक अग्र-ललाट पर्यवेक्षी नियंत्रण से अलग करता है।',
        },
        evidenceAndCritique: {
          en: 'Extensively supported by Stroop neuroimaging and frontal lesion studies.',
          hi: 'स्ट्रूप न्यूरोइमेजिंग और ललाट क्षति अध्ययनों द्वारा समर्थित।',
        },
      },
    ],
    experiments: [
      {
        title: { en: 'Stroop Color-Word Interference Paradigm', hi: 'स्ट्रूप रंग-शब्द हस्तक्षेप प्रयोग' },
        paradigm: { en: 'Congruent vs. Incongruent color naming reaction-time task', hi: 'संगत बनाम असंगत रंग पहचान कार्य' },
        finding: {
          en: 'Incongruent trials produce robust ~80–150 ms slowing and anterior cingulate conflict monitoring.',
          hi: 'असंगत परीक्षणों में प्रतिक्रिया समय 80–150 मिलीसेकंड बढ़ जाता है और ACC सक्रिय होता है।',
        },
        linkedLab: 'psychology-lab',
      },
    ],
    topics: [
      {
        id: 'executive-control',
        levelLabel: { en: 'Level 1 · Core Architecture', hi: 'स्तर 1 · मुख्य संरचना' },
        title: { en: 'Executive Functions: Inhibition, Updating & Shifting', hi: 'कार्यकारी कार्य: अवरोधन, अद्यतन एवं परिवर्तन' },
        summary: {
          en: 'Miyake & Friedman’s unity-and-diversity latent variable model of cognitive control.',
          hi: 'संज्ञानात्मक नियंत्रण का एकता-और-विविधता त्रि-घटक मॉडल।',
        },
        status: 'established',
        readingMinutes: 6,
        linkedLab: 'psychology-lab',
        sections: [
          {
            heading: { en: 'Three Core Executive Operations', hi: 'तीन प्रमुख कार्यकारी क्रियाएँ' },
            body: {
              en: 'Factor-analytic studies identify three correlated yet separable executive components: response inhibition (overriding prepotent habits), working-memory updating (replacing outdated representations), and cognitive set-shifting (switching task rules). A common executive factor accounts for shared variance across all three.',
              hi: 'सांख्यिकीय विश्लेषण तीन मुख्य घटक दर्शाता है: प्रतिक्रिया अवरोधन, कार्यशील स्मृति अद्यतन और संज्ञानात्मक नियम-परिवर्तन।',
            },
          },
        ],
      },
    ],
  },

  {
    id: 'memory-learning',
    number: '05',
    pillar: 'cognitive-architecture',
    title: { en: 'Memory & Learning', hi: 'स्मृति एवं अधिगम (Memory & Learning)' },
    subtitle: {
      en: 'From sensory buffers and working memory to hippocampal engrams, LTP, and molecular consolidation.',
      hi: 'संवेदी बफ़र और कार्यशील स्मृति से लेकर हिप्पोकैम्पल एनग्राम, LTP और आणविक समेकन तक।',
    },
    overview: {
      en: 'Memory is not a monolithic archive; it comprises dissociable neurocognitive systems operating across timescales from milliseconds (iconic/echoic persistence) to decades (neocortical semantic and procedural traces).',
      hi: 'स्मृति एक एकल भंडार नहीं है; यह मिलीसेकंड (संवेदी स्मृति) से लेकर दशकों (नववल्कुटीय दीर्घकालिक स्मृति) तक कार्य करने वाली पृथक तंत्रिका प्रणालियों का समूह है।',
    },
    epistemicNote: {
      en: 'Taxonomy of declarative/non-declarative memory and cellular LTP are established; systems consolidation permanence (Standard vs. Multiple Trace Theory) and engram specificity remain active frontiers.',
      hi: 'घोषणात्मक/अघोषणात्मक स्मृति वर्गीकरण और LTP स्थापित हैं; दीर्घकालिक समेकन के सिद्धांतों पर सक्रिय शोध जारी है।',
    },
    featuredLab: 'memory-lab',
    brainRegionFocus: 'hippocampus',
    books: [
      {
        title: 'Working Memory, Thought, and Action',
        authors: 'Alan Baddeley',
        year: 2007,
        publisher: 'Oxford University Press',
        note: {
          en: 'Definitive monograph on the multicomponent working memory model (phonological loop, visuospatial sketchpad, episodic buffer, central executive).',
          hi: 'बहु-घटक कार्यशील स्मृति मॉडल पर एलन बैडले का मानक ग्रंथ।',
        },
      },
      {
        title: 'Memory and Brain (Squire) & In Search of Memory (Kandel)',
        authors: 'Larry R. Squire; Eric R. Kandel',
        year: 2006,
        publisher: 'W. W. Norton / Oxford',
        note: {
          en: 'Bridges cognitive neuropsychology of medial temporal amnesia with Aplysia & mammalian molecular cascades.',
          hi: 'मानव स्मृति लोप को आणविक और अंतर्ग्रथनी प्रक्रियाओं से जोड़ने वाले प्रमुख ग्रंथ।',
        },
      },
    ],
    papers: [
      {
        title: 'Loss of recent memory after bilateral hippocampal lesions',
        authors: 'William Beecher Scoville & Brenda Milner',
        journal: 'Journal of Neurology, Neurosurgery & Psychiatry',
        year: 1957,
        identifier: 'doi:10.1136/jnnp.20.1.11',
        summary: {
          en: 'Landmark study of Patient H.M. proving the medial temporal lobe is required for forming new declarative memories.',
          hi: 'रोगी H.M. के अध्ययन द्वारा सिद्ध किया कि नई घोषणात्मक स्मृतियों के निर्माण के लिए हिप्पोकैम्पस अनिवार्य है।',
        },
      },
      {
        title: 'The magical number seven, plus or minus two: some limits on our capacity for processing information',
        authors: 'George A. Miller',
        journal: 'Psychological Review',
        year: 1956,
        identifier: 'doi:10.1037/h0043158',
        summary: {
          en: 'Quantified immediate span limits (~7 chunks) and demonstrated how recoding ("chunking") expands effective capacity.',
          hi: 'तात्कालिक स्मृति सीमा (~7 चंक) और "चंकिंग" द्वारा क्षमता विस्तार को स्पष्ट किया।',
        },
      },
    ],
    caseStudies: [
      {
        id: 'cs-hm',
        title: { en: 'Henry Molaison ("Patient H.M.")', hi: 'हेनरी मोलाइज़न ("रोगी H.M.")' },
        subjectCode: 'H.M.',
        yearOrPeriod: '1953–2008',
        anatomicalFocus: { en: 'Bilateral anterior hippocampus, parahippocampal gyrus & amygdala', hi: 'द्विपक्षीय हिप्पोकैम्पस एवं मध्य-शंख पालि' },
        clinicalObservation: {
          en: 'Severe anterograde amnesia for new events/facts after 1953 surgery, yet normal digit span (working memory) and steady improvement on mirror-drawing motor skill tasks.',
          hi: '1953 की शल्यचिकित्सा के बाद नई घटनाएँ याद रखने में असमर्थता, परंतु कार्यशील स्मृति और दर्पण-चित्रण कौशल अधिगम पूर्णतः सुरक्षित।',
        },
        scientificSignificance: {
          en: 'Established the biological dissociation between working memory, hippocampal episodic consolidation, and basal-ganglia/cerebellar procedural memory.',
          hi: 'कार्यशील स्मृति, प्रासंगिक समेकन और कार्यविधि-गत स्मृति के बीच जैविक पृथक्करण स्थापित किया।',
        },
      },
      {
        id: 'cs-clive',
        title: { en: 'Clive Wearing (Viral Encephalitis Amnesia)', hi: 'क्लाइव वेयरिंग (वायरल एन्सेफलाइटिस स्मृतिलोप)' },
        subjectCode: 'Wilson et al.',
        yearOrPeriod: '1985–Present',
        anatomicalFocus: { en: 'Bilateral hippocampus & frontal-temporal damage', hi: 'द्विपक्षीय हिप्पोकैम्पस एवं ललाट-शंख क्षेत्र' },
        clinicalObservation: {
          en: 'Conscious span restricted to ~20–30 seconds of present experience, yet intact musical sight-reading, piano performance, and emotional recognition of his spouse.',
          hi: 'सचेत वर्तमान स्मृति कुछ सेकंड तक सीमित, फिर भी पियानो वादन और पत्नी के प्रति भावनात्मक पहचान सुरक्षित।',
        },
        scientificSignificance: {
          en: 'Underscored preservation of procedural musical memory and semantic/affective traces despite catastrophic episodic loss.',
          hi: 'गंभीर प्रासंगिक स्मृति हानि के बावजूद संगीत कौशल स्मृति के संरक्षण को दर्शाया।',
        },
      },
    ],
    discoveries: [
      {
        year: '1885',
        investigator: 'Hermann Ebbinghaus',
        title: { en: 'The Forgetting Curve & Spacing Effect', hi: 'विस्मरण वक्र एवं अंतराल प्रभाव' },
        significance: {
          en: 'First quantitative measurement of memory retention decay over time using nonsense syllables.',
          hi: 'समय के साथ स्मृति क्षय (forgetting curve) और दोहराव अंतराल का पहला मात्रात्मक मापन।',
        },
      },
      {
        year: '1973',
        investigator: 'Tim Bliss & Terje Lømo',
        title: { en: 'Long-Term Potentiation (LTP)', hi: 'दीर्घकालिक अंतर्ग्रथनी प्रबलन (LTP)' },
        significance: {
          en: 'Identified persistent activity-dependent strengthening of hippocampal synapses.',
          hi: 'हिप्पोकैम्पल अंतर्ग्रथनों में गतिविधि-आधारित दीर्घकालिक प्रबलन की खोज।',
        },
      },
    ],
    theories: [
      {
        name: { en: 'Standard Systems Consolidation vs. Multiple Trace Theory', hi: 'मानक समेकन सिद्धांत बनाम बहु-अनुरेख सिद्धांत' },
        proponents: 'Squire & Alvarez (1995) vs. Nadel & Moscovitch (1997)',
        year: '1995–Present',
        status: 'debated',
        summary: {
          en: 'Standard Theory posits memories eventually become completely hippocampus-independent in neocortex; Multiple Trace Theory argues rich autobiographical episodic details always require hippocampal re-indexing.',
          hi: 'मानक सिद्धांत कहता है कि पुरानी स्मृतियाँ हिप्पोकैम्पस से स्वतंत्र हो जाती हैं; बहु-अनुरेख सिद्धांत के अनुसार जीवंत प्रासंगिक विवरणों के लिए हिप्पोकैम्पस सदैव आवश्यक रहता है।',
        },
        evidenceAndCritique: {
          en: 'Semanticized facts clearly survive hippocampal damage, whereas vivid episodic recollection often correlates with lingering hippocampal activity.',
          hi: 'तथ्यात्मक ज्ञान सुरक्षित रहता है, पर सजीव आत्मकथात्मक स्मरण में हिप्पोकैम्पस सक्रिय पाया जाता है।',
        },
      },
    ],
    experiments: [
      {
        title: { en: 'Working Memory Span & Chunking Assessment', hi: 'कार्यशील स्मृति विस्तार एवं चंकिंग परीक्षण' },
        paradigm: { en: 'Adaptive sequence recall comparing random items vs. structured semantic chunks', hi: 'यादृच्छिक बनाम संरचित अनुक्रम स्मरण परीक्षण' },
        finding: {
          en: 'Pure unchunked focus holds ~4±1 items (Cowan); structured chunking multiplies effective recall without expanding neural slot count.',
          hi: 'शुद्ध क्षमता ~4±1 इकाइयाँ होती है; सार्थक समूह (चंकिंग) प्रभावी स्मरण बढ़ाता है।',
        },
        linkedLab: 'memory-lab',
      },
    ],
    topics: [
      {
        id: 'intro-memory',
        levelLabel: { en: 'Level 1 · Introduction to Memory', hi: 'स्तर 1 · स्मृति परिचय' },
        title: { en: 'Introduction to Memory: Encoding, Storage & Retrieval', hi: 'स्मृति परिचय: कूटलेखन, भंडारण एवं पुनःप्राप्ति' },
        summary: {
          en: 'Foundational architecture of how transient neural activity becomes enduring adaptive behavior.',
          hi: 'क्षणिक तंत्रिका गतिविधि किस प्रकार स्थायी अनुकूली स्मृति में रूपांतरित होती है।',
        },
        status: 'established',
        readingMinutes: 5,
        linkedLab: 'memory-lab',
        sections: [
          {
            heading: { en: 'Three Core Operations', hi: 'तीन आधारभूत प्रक्रियाएँ' },
            body: {
              en: 'Memory science partitions retention into three mechanistic stages: encoding (transforming sensory patterns into neural activity), consolidation and storage (stabilizing synaptic and systems-level traces), and retrieval (reconstructing a stored representation from partial cues).',
              hi: 'स्मृति विज्ञान तीन चरणों पर केंद्रित है: कूटलेखन (संवेदी पैटर्न को तंत्रिका संकेत में बदलना), समेकन/भंडारण (अंतर्ग्रथनी अनुरेख को स्थिर करना), और पुनःप्राप्ति (आंशिक संकेतों से स्मृति का पुनर्निर्माण)।',
            },
          },
        ],
        children: [
          {
            id: 'declarative-vs-nondeclarative',
            levelLabel: { en: 'Level 2 · Taxonomy of Memory', hi: 'स्तर 2 · स्मृति के प्रकार' },
            title: { en: 'Types of Memory: Sensory, Short-Term, Working & Long-Term', hi: 'स्मृति के प्रकार: संवेदी, अल्पकालिक, कार्यशील एवं दीर्घकालिक' },
            summary: {
              en: 'Structural taxonomy separating brief sensory persistence, active working memory, and declarative vs. non-declarative long-term systems.',
              hi: 'संवेदी स्मृति, सक्रिय कार्यशील स्मृति और घोषणात्मक बनाम अघोषणात्मक दीर्घकालिक तंत्रों का वर्गीकरण।',
            },
            status: 'established',
            readingMinutes: 6,
            sections: [
              {
                heading: { en: 'Dissociable Memory Systems', hi: 'पृथक स्मृति प्रणालियाँ' },
                body: {
                  en: 'Sensory memory (iconic ~250 ms; echoic ~2–4 s) preserves high-capacity raw input. Short-term and working memory maintain ~4 active chunks across seconds. Long-term memory splits into declarative (episodic events, semantic facts—medial temporal dependent) and non-declarative (procedural skills in basal ganglia/cerebellum, priming, classical conditioning).',
                  hi: 'संवेदी स्मृति मिलीसेकंड से सेकंड तक कच्ची सूचना रखती है। कार्यशील स्मृति कुछ सेकंड के लिए ~4 चंक सक्रिय रखती है। दीर्घकालिक स्मृति घोषणात्मक (प्रासंगिक व तथ्यात्मक) और अघोषणात्मक (कौशल, प्राइमिंग, अनुकूलन) में विभाजित होती है।',
                },
              },
            ],
            children: [
              {
                id: 'sensory-memory',
                levelLabel: { en: 'Level 3 · Sensory Memory', hi: 'स्तर 3 · संवेदी स्मृति' },
                title: { en: 'Sensory Memory: Iconic & Echoic Buffers', hi: 'संवेदी स्मृति: दृश्य (Iconic) एवं श्रव्य (Echoic) बफ़र' },
                summary: {
                  en: 'Sperling partial-report paradigm and neural persistence in early sensory cortices.',
                  hi: 'स्पर्लिंग आंशिक-प्रतिवेदन प्रयोग और प्राथमिक संवेदी वल्कुट में क्षणिक निरंतरता।',
                },
                status: 'established',
                readingMinutes: 5,
                sections: [
                  {
                    heading: { en: 'Sperling (1960) Partial-Report Proof', hi: 'स्पर्लिंग का आंशिक-प्रतिवेदन प्रमाण' },
                    body: {
                      en: 'George Sperling flashed 3×4 letter matrices for 50 ms. Whole-report accuracy was ~4.5 letters, but cueing a single row immediately after offset yielded ~75–80% accuracy for that row—proving ~9–10 items exist in a rapidly decaying iconic trace (~250–500 ms).',
                      hi: 'स्पर्लिंग ने 50 ms के लिए 12 अक्षरों की तालिका दिखाई। तुरंत किसी एक पंक्ति का संकेत देने पर प्रतिभागी ~80% सही बता सके, जिससे ~250–500 ms के विशाल दृश्य बफ़र का प्रमाण मिला।',
                    },
                  },
                ],
                children: [
                  {
                    id: 'working-memory-baddeley',
                    levelLabel: { en: 'Level 4 · Short-Term & Working Memory', hi: 'स्तर 4 · कार्यशील स्मृति' },
                    title: { en: 'Working Memory: Baddeley’s Model & Prefrontal Persistent Activity', hi: 'कार्यशील स्मृति: बैडले मॉडल एवं अग्र-ललाट सक्रियता' },
                    summary: {
                      en: 'Active maintenance and manipulation of information via frontoparietal loops and synaptic calcium dynamics.',
                      hi: 'फ्रंटोपैरिएटल परिपथों द्वारा सूचना का सक्रिय रखरखाव और संज्ञानात्मक प्रसंस्करण।',
                    },
                    status: 'established',
                    readingMinutes: 7,
                    diagram: 'working-memory',
                    linkedLab: 'memory-lab',
                    sections: [
                      {
                        heading: { en: 'Multi-Component & State-Based Views', hi: 'बहु-घटक और अवस्था-आधारित दृष्टिकोण' },
                        body: {
                          en: 'Baddeley & Hitch (1974; 2000) separated the Central Executive, Phonological Loop, Visuospatial Sketchpad, and Episodic Buffer. Neurophysiologically, Goldman-Rakic showed sustained delay-period firing in dorsolateral PFC, complemented by "activity-silent" short-term synaptic facilitation (Stokes, 2015).',
                          hi: 'बैडले ने केंद्रीय कार्यकारी, ध्वन्यात्मक पाश, दृश्य-स्थानिक स्केचपैड और प्रासंगिक बफ़र का वर्णन किया। तंत्रिका स्तर पर dlPFC में निरंतर फायरिंग और अंतर्ग्रथनी कैल्शियम सुगमता इसे बनाए रखती है।',
                        },
                      },
                    ],
                    children: [
                      {
                        id: 'long-term-consolidation',
                        levelLabel: { en: 'Level 5 · Long-Term Memory & Formation', hi: 'स्तर 5 · दीर्घकालिक स्मृति निर्माण' },
                        title: { en: 'Memory Formation & Systems Consolidation', hi: 'स्मृति निर्माण एवं प्रणालीगत समेकन' },
                        summary: {
                          en: 'Hippocampal-neocortical dialogue during slow-wave sleep ripples and wakeful replay.',
                          hi: 'गहन निद्रा के शार्प-वेव रिपल्स के दौरान हिप्पोकैम्पल-नववल्कुटीय संवाद।',
                        },
                        status: 'established',
                        readingMinutes: 7,
                        sections: [
                          {
                            heading: { en: 'Two-Stage Consolidation', hi: 'द्वि-चरणीय समेकन' },
                            body: {
                              en: 'Buzsáki’s two-stage model describes rapid hippocampal encoding during active theta exploration followed by offline reactivation during NREM slow-wave sleep. Coupled slow oscillations (<1 Hz), thalamocortical spindles (11–16 Hz), and hippocampal sharp-wave ripples (150–250 Hz) synchronize neocortical trace integration.',
                              hi: 'बुज़साकी के मॉडल के अनुसार सक्रिय अन्वेषण के दौरान थीटा लय में तीव्र कूटलेखन होता है, और गहन निद्रा में शार्प-वेव रिपल्स व निद्रा स्पिंडल के समन्वय से नववल्कुट में स्मृति स्थिर होती है।',
                            },
                          },
                        ],
                        children: [
                          {
                            id: 'neural-encoding-engrams',
                            levelLabel: { en: 'Level 6 · Neural Encoding', hi: 'स्तर 6 · तंत्रिका कूटलेखन' },
                            title: { en: 'Neural Encoding, Pattern Separation & Engram Cells', hi: 'तंत्रिका कूटलेखन, पैटर्न पृथक्करण एवं एनग्राम कोशिकाएँ' },
                            summary: {
                              en: 'How sparse dentate gyrus coding prevents interference and optogenetic engram tagging proves sufficiency.',
                              hi: 'डेंटेट गाइरस द्वारा स्मृति मिश्रण से बचाव और एनग्राम कोशिकाओं की ऑप्टोजेनेटिक पहचान।',
                            },
                            status: 'established',
                            readingMinutes: 8,
                            sections: [
                              {
                                heading: { en: 'Dentate Pattern Separation & CA3 Completion', hi: 'पैटर्न पृथक्करण एवं पूर्णता' },
                                body: {
                                  en: 'Similar experiences generate overlapping entorhinal inputs. Sparse firing in ~2–5% of dentate gyrus granule cells orthogonalizes overlapping patterns (pattern separation), while dense recurrent collaterals in CA3 enable full-memory retrieval from partial cues (pattern completion).',
                                  hi: 'समान अनुभवों को अलग रखने के लिए डेंटेट गाइरस में विरल कूटलेखन (pattern separation) होता है, जबकि CA3 के आवर्ती परिपथ आंशिक संकेत से पूर्ण स्मृति पुनःनिर्मित करते हैं।',
                                },
                              },
                            ],
                            children: [
                              {
                                id: 'molecular-mechanisms-ltp',
                                levelLabel: { en: 'Level 7 · Molecular Mechanisms', hi: 'स्तर 7 · आणविक तंत्र' },
                                title: { en: 'Molecular Mechanisms: NMDA, CaMKII, CREB & Synaptic Tagging', hi: 'आणविक क्रियाविधि: NMDA, CaMKII, CREB एवं सिनैप्टिक टैगिंग' },
                                summary: {
                                  en: 'Biochemical signaling cascades converting transient calcium influx into structural dendritic spine enlargement.',
                                  hi: 'क्षणिक कैल्शियम प्रवेश को स्थायी द्रुमाश्म काँटे की वृद्धि में बदलने वाले जैव-रासायनिक मार्ग।',
                                },
                                status: 'established',
                                readingMinutes: 9,
                                diagram: 'ltp-synapse',
                                linkedLab: 'memory-lab',
                                sections: [
                                  {
                                    heading: { en: 'From Calcium Influx to Actin Remodeling', hi: 'कैल्शियम से एक्टिन पुनर्गठन तक' },
                                    body: {
                                      en: 'NMDA receptor opening admits Ca²⁺, activating calmodulin and autophosphorylating CaMKII (Thr286). CaMKII phosphorylates GluA1 AMPA subunits and promotes insertion of new AMPA receptors via PSD-95 anchoring, while Rho-GTPases (Cdc42/Rac1) polymerize F-actin to enlarge the spine head. Frey & Morris’s Synaptic Tagging and Capture hypothesis explains how activated synapses capture nuclear CREB-driven plasticity proteins.',
                                      hi: 'NMDA खुलने पर Ca²⁺ कैलमोडुलिन और CaMKII को सक्रिय करता है, जिससे नए AMPA रिसेप्टर्स झिल्ली में जुड़ते हैं। एक्टिन बहुलकीकरण से द्रुमाश्म काँटा बड़ा होता है और सिनैप्टिक टैगिंग द्वारा नाभिकीय प्रोटीन केवल सक्रिय अंतर्ग्रथनों पर स्थिर होते हैं।',
                                    },
                                  },
                                ],
                                appendices: [
                                  {
                                    title: { en: 'Current Research Frontier: Engram Allocation & Epigenetic Chromatin Remodeling', hi: 'आधुनिक शोध सीमा: एनग्राम आवंटन एवं एपिजेनेटिक क्रोमैटिन' },
                                    level: { en: 'Level 8 · Current Research', hi: 'स्तर 8 · आधुनिक शोध' },
                                    content: {
                                      en: 'Recent studies (Josselyn & Tonegawa) show neurons with elevated intrinsic excitability (high CREB) just prior to learning win competition for engram allocation. Epigenetic histone acetylation and DNA methylation dynamics further modulate memory persistence, while silent engrams in early Alzheimer’s models can be reactivated optogenetically—an active translational frontier.',
                                      hi: 'जोसेलिन व टोनेगावा के शोध दर्शाते हैं कि अधिगम से ठीक पहले उच्च CREB उत्तेजनीयता वाले न्यूरॉन्स एनग्राम निर्माण की प्रतिस्पर्धा जीतते हैं। एपिजेनेटिक हिस्टोन एसिटिलीकरण और मूक एनग्राम का पुनःसक्रियण वर्तमान शोध के प्रमुख केंद्र हैं।',
                                    },
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'intelligence',
    number: '08',
    pillar: 'cognitive-architecture',
    title: { en: 'Intelligence', hi: 'बुद्धि एवं संज्ञानात्मक क्षमता (Intelligence)' },
    subtitle: {
      en: 'Psychometric g-factor, fluid vs. crystallized reasoning, frontoparietal integration, and biological constraints.',
      hi: 'मनोमितीय g-कारक, तरल बनाम क्रिस्टलीय तर्क, फ्रंटोपैरिएटल एकीकरण और जैविक सीमाएँ।',
    },
    overview: {
      en: 'Human intelligence research bridges psychometrics (Spearman’s positive manifold), cognitive process decomposition (working memory & relational reasoning), and neuroimaging models such as the Parieto-Frontal Integration Theory (P-FIT).',
      hi: 'बुद्धि अनुसंधान मनोमिति (स्पीयरमैन का g-कारक), कार्यशील स्मृति और फ्रंटो-पैरिएटल एकीकरण सिद्धांत (P-FIT) के माध्यम से जटिल समस्या-समाधान को समझता है।',
    },
    epistemicNote: {
      en: 'Positive manifold correlations across cognitive tasks and working-memory links are established; causal neurobiological mechanisms differentiating general intelligence remain actively researched.',
      hi: 'संज्ञानात्मक कार्यों के बीच धनात्मक सहसंबंध स्थापित है; इसके पूर्ण तंत्रिका-जैविक कारणों पर शोध जारी है।',
    },
    books: [
      {
        title: 'Human Cognitive Abilities: A Survey of Factor-Analytic Studies',
        authors: 'John B. Carroll',
        year: 1993,
        publisher: 'Cambridge University Press',
        note: {
          en: 'Synthesized 460+ datasets into the three-stratum CHC taxonomy of human cognitive abilities.',
          hi: '460 से अधिक डेटासेट का विश्लेषण कर तीन-स्तरीय CHC बुद्धि वर्गीकरण प्रस्तुत किया।',
        },
      },
    ],
    papers: [
      {
        title: 'The Parieto-Frontal Integration Theory (P-FIT) of intelligence: Converging neuroimaging evidence',
        authors: 'Rex E. Jung & Richard J. Haier',
        journal: 'Behavioral and Brain Sciences',
        year: 2007,
        identifier: 'doi:10.1017/S0140525X07001185',
        summary: {
          en: 'Reviewed 37 neuroimaging studies implicating distributed dorsolateral prefrontal, parietal, and white-matter tract efficiency.',
          hi: '37 न्यूरोइमेजिंग अध्ययनों की समीक्षा कर फ्रंटो-पैरिएटल नेटवर्क दक्षता को बुद्धि से जोड़ा।',
        },
      },
    ],
    caseStudies: [
      {
        id: 'cs-savant',
        title: { en: 'Neurocognitive Dissociation in Savant Syndrome', hi: 'सैवंत सिंड्रोम में संज्ञानात्मक पृथक्करण' },
        subjectCode: 'Treffert (2009)',
        yearOrPeriod: '2009',
        anatomicalFocus: { en: 'Domain-specific procedural/perceptual circuits vs. generalized executive networks', hi: 'विशिष्ट अवधारणात्मक परिपथ बनाम सामान्य कार्यकारी तंत्र' },
        clinicalObservation: {
          en: 'Extraordinary calendrical, musical, or visual-memory fidelity coexisting with severe broader cognitive or social deficits.',
          hi: 'व्यापक संज्ञानात्मक सीमाओं के साथ असाधारण संगीतमय, गणितीय या दृश्य स्मृति दक्षता।',
        },
        scientificSignificance: {
          en: 'Illustrates how specialized modular computation can operate independently of domain-general fluid reasoning.',
          hi: 'दर्शाता है कि विशिष्ट मॉड्यूलर संगणना सामान्य तरल तर्क से स्वतंत्र रूप से कार्य कर सकती है।',
        },
      },
    ],
    discoveries: [
      {
        year: '1904',
        investigator: 'Charles Spearman',
        title: { en: 'The General Intelligence Factor (g)', hi: 'सामान्य बुद्धि कारक (g-Factor)' },
        significance: {
          en: 'Observed that performance across diverse cognitive tests correlates positively, extracting a common latent factor g.',
          hi: 'विभिन्न मानसिक परीक्षणों के प्रदर्शन में धनात्मक सहसंबंध खोजकर सामान्य कारक g की पहचान की।',
        },
      },
    ],
    theories: [
      {
        name: { en: 'Process Overlap Theory & P-FIT', hi: 'प्रक्रिया अतिव्यापन सिद्धांत एवं P-FIT' },
        proponents: 'Kristof Kovacs & Andrew Conway; Jung & Haier',
        year: '2007–2016',
        status: 'hypothesis',
        summary: {
          en: 'Proposes g emerges not from a single brain module but from overlapping executive attentional demands and efficient frontoparietal white-matter communication.',
          hi: 'g किसी एक मस्तिष्क केंद्र से नहीं बल्कि अतिव्यापी कार्यकारी अवधान और फ्रंटोपैरिएटल संचार दक्षता से उत्पन्न होता है।',
        },
        evidenceAndCritique: {
          en: 'Reconciles psychometric g with modular brain networks; exact neural efficiency metrics vary across studies.',
          hi: 'मॉड्यूलर तंत्रिका विज्ञान और मनोमिति के बीच सेतु बनाता है।',
        },
      },
    ],
    experiments: [
      {
        title: { en: 'Raven’s Progressive Matrices & Relational Complexity', hi: 'रेवेन प्रोग्रेसिव मैट्रिसेस एवं संबंधपरक जटिलता' },
        paradigm: { en: 'Non-verbal abstract matrix rule induction', hi: 'अशाब्दिक अमूर्त पैटर्न नियम पहचान' },
        finding: {
          en: 'Increasing number of simultaneous relational rules selectively recruits rostro-lateral PFC and intraparietal sulcus.',
          hi: 'नियमों की जटिलता बढ़ने पर अग्र-पार्श्व ललाट और अंतःपार्श्विका क्षेत्र सक्रिय होते हैं।',
        },
      },
    ],
    topics: [
      {
        id: 'fluid-crystallized',
        levelLabel: { en: 'Level 1 · Psychometric & Neural Foundations', hi: 'स्तर 1 · मनोमितीय एवं तंत्रिका आधार' },
        title: { en: 'Fluid (Gf) vs. Crystallized (Gc) Intelligence & Network Efficiency', hi: 'तरल (Gf) बनाम क्रिस्टलीय (Gc) बुद्धि एवं नेटवर्क दक्षता' },
        summary: {
          en: 'Novel relational problem-solving (Gf) contrasted with accumulated semantic knowledge (Gc) across the lifespan.',
          hi: 'नवीन अमूर्त तर्क (Gf) और संचित ज्ञान (Gc) के बीच अंतर और जीवनपर्यंत विकासात्मक पथ।',
        },
        status: 'established',
        readingMinutes: 6,
        sections: [
          {
            heading: { en: 'Divergent Lifespan Trajectories', hi: 'जीवनपर्यंत भिन्न प्रक्षेपवक्र' },
            body: {
              en: 'Raymond Cattell and John Horn distinguished fluid reasoning (Gf—novel pattern abstraction peaking in early adulthood and tightly coupled to working memory) from crystallized intelligence (Gc—accumulated vocabulary, conceptual schemas, and domain expertise that continues rising across midlife).',
              hi: 'कैटेल और हॉर्न ने तरल बुद्धि (Gf—नवीन समस्या समाधान जो कार्यशील स्मृति से जुड़ी है) को क्रिस्टलीय बुद्धि (Gc—संचित शब्दज्ञान व अनुभव जो अधेड़ आयु तक बढ़ती है) से अलग किया।',
            },
          },
        ],
      },
    ],
  },

  {
    id: 'neural-networks',
    number: '13',
    pillar: 'cognitive-architecture',
    title: { en: 'Neural Networks', hi: 'तंत्रिका नेटवर्क (Neural Networks)' },
    subtitle: {
      en: 'Biological recurrent circuits, Hopfield attractors, backpropagation vs. local biological plasticity.',
      hi: 'जैविक आवर्ती परिपथ, हॉपफील्ड अट्रैक्टर, बैकप्रोपेगेशन बनाम स्थानीय जैविक सुघट्यता।',
    },
    overview: {
      en: 'Computational neuroscience and NeuroAI examine how networks of nonlinear units represent manifolds, store associative memories as attractor basins, and approximate Bayesian inference or predictive coding.',
      hi: 'संगणनात्मक तंत्रिका विज्ञान यह जाँचता है कि परस्पर जुड़े न्यूरॉन्स अट्रैक्टर अवस्थाओं में स्मृति कैसे संग्रहीत करते हैं और जैविक व कृत्रिम शिक्षण नियमों में क्या अंतर है।',
    },
    epistemicNote: {
      en: 'Attractor dynamics and artificial deep networks as engineering tools are established; whether mammalian cortex implements an equivalent of backpropagation ("credit assignment") remains an open theoretical debate.',
      hi: 'अट्रैक्टर गतिकी स्थापित है; स्तनधारी वल्कुट जैविक रूप से बैकप्रोपेगेशन जैसा क्रेडिट असाइनमेंट कैसे करता है—यह एक खुला शोध प्रश्न है।',
    },
    books: [
      {
        title: 'Parallel Distributed Processing (Vol. 1 & 2)',
        authors: 'David E. Rumelhart, James L. McClelland & PDP Research Group',
        year: 1986,
        publisher: 'MIT Press',
        note: {
          en: 'Foundational connectionist framework linking distributed representations to cognitive psychology.',
          hi: 'वितरित समानांतर प्रसंस्करण और कनेक्शनिस्ट संज्ञानात्मक विज्ञान का आधारभूत ग्रंथ।',
        },
      },
    ],
    papers: [
      {
        title: 'Neural networks and physical systems with emergent collective computational abilities',
        authors: 'John J. Hopfield',
        journal: 'PNAS',
        year: 1982,
        identifier: 'doi:10.1073/pnas.79.8.2554',
        summary: {
          en: 'Introduced symmetric recurrent energy-based associative memory networks (Hopfield attractors).',
          hi: 'ऊर्जा-आधारित आवर्ती साहचर्य स्मृति नेटवर्क (हॉपफील्ड अट्रैक्टर) का गणितीय सिद्धांत प्रस्तुत किया।',
        },
      },
    ],
    caseStudies: [
      {
        id: 'cs-vgg-ventral',
        title: { en: 'Deep Convolutional Hierarchies vs. Primate Ventral Stream', hi: 'डीप कन्वोल्यूशनल नेटवर्क बनाम प्राइमेट दृश्य पथ' },
        subjectCode: 'Yamins & DiCarlo (2014)',
        yearOrPeriod: '2014–2016',
        anatomicalFocus: { en: 'V1 → V2 → V4 → Inferior Temporal (IT) cortex', hi: 'V1 से अधो-शंख (IT) वल्कुट पथ' },
        clinicalObservation: {
          en: 'Task-optimized deep convolutional layers predict macaque V4 and IT neural population responses better than hand-crafted Gabor models.',
          hi: 'कार्य-अनुकूलित गहन नेटवर्क परतें प्राइमेट IT वल्कुट की तंत्रिका प्रतिक्रियाओं की उच्च सटीकता से भविष्यवाणी करती हैं।',
        },
        scientificSignificance: {
          en: 'Demonstrated convergent hierarchical representational geometry—though biological cortex adds dense recurrence and local plasticity absent in standard CNNs.',
          hi: 'पदानुक्रमित निरूपण समानता दिखाई, यद्यपि जैविक मस्तिष्क में आवर्ती परिपथ और स्थानीय सीखने के नियम अधिक जटिल हैं।',
        },
      },
    ],
    discoveries: [
      {
        year: '1943',
        investigator: 'Warren McCulloch & Walter Pitts',
        title: { en: 'A Logical Calculus of Neural Ideas', hi: 'तंत्रिका विचारों की तार्किक गणना' },
        significance: {
          en: 'Formalized the first mathematical threshold-logic neuron, uniting neurobiology with computation theory.',
          hi: 'पहला गणितीय थ्रेशोल्ड न्यूरॉन मॉडल प्रस्तुत कर तंत्रिका विज्ञान को संगणना सिद्धांत से जोड़ा।',
        },
      },
    ],
    theories: [
      {
        name: { en: 'Biologically Plausible Credit Assignment (Dendritic & Equilibrium Propagation)', hi: 'जैविक रूप से संभावित क्रेडिट असाइनमेंट' },
        proponents: 'Lillicrap, Bengio, Richards, Sacramento',
        year: '2016–2023',
        status: 'debated',
        summary: {
          en: 'Models how apical vs. basal dendritic compartments in pyramidal neurons could approximate gradient error signals locally without biologically implausible weight transport.',
          hi: 'मॉडल करता है कि पिरामिडल न्यूरॉन्स के शीर्ष और आधार द्रुमाश्म खंड स्थानीय रूप से त्रुटि संकेत कैसे संचरित कर सकते हैं।',
        },
        evidenceAndCritique: {
          en: 'Mathematically elegant and partially consistent with Layer V apical tuft physiology; direct in vivo proof of exact gradient estimation remains open.',
          hi: 'गणितीय रूप से सुसंगत; जीवित मस्तिष्क में प्रत्यक्ष प्रमाण की खोज जारी है।',
        },
      },
    ],
    experiments: [
      {
        title: { en: 'Continuous Attractor Dynamics in Head-Direction Cells', hi: 'हेड-डायरेक्शन कोशिकाओं में सतत अट्रैक्टर गतिकी' },
        paradigm: { en: 'Drosophila ellipsoid body & rodent postsubiculum ring attractors', hi: 'रिंग अट्रैक्टर तंत्रिका रिकॉर्डिंग' },
        finding: {
          en: 'Observed localized activity bumps rotating along anatomical neural rings matching theoretical continuous attractor networks.',
          hi: 'जैविक तंत्रिका छल्लों में सैद्धांतिक रिंग अट्रैक्टर मॉडल के अनुरूप घूमती सक्रियता देखी गई।',
        },
      },
    ],
    topics: [
      {
        id: 'attractors-backprop',
        levelLabel: { en: 'Level 1 · Computational Models', hi: 'स्तर 1 · संगणनात्मक मॉडल' },
        title: { en: 'Attractor Networks, Predictive Coding & Biological vs. Artificial Learning', hi: 'अट्रैक्टर नेटवर्क, पूर्वानुमानित कूटलेखन एवं जैविक बनाम कृत्रिम अधिगम' },
        summary: {
          en: 'Why brains operate with ~20 watts using sparse spikes, local plasticity, and rich recurrence.',
          hi: 'मस्तिष्क मात्र ~20 वाट ऊर्जा में विरल स्पाइक्स और आवर्ती परिपथों से कैसे संगणना करता है।',
        },
        status: 'hypothesis',
        readingMinutes: 7,
        sections: [
          {
            heading: { en: 'Key Differences Between Cortex and Silicon AI', hi: 'वल्कुट और सिलिकॉन AI के मुख्य अंतर' },
            body: {
              en: 'Artificial transformers rely on synchronous dense matrix multiplication and global backpropagation across separated forward/backward passes. Biological brains compute asynchronously via event-driven spikes (~1–5 Hz average), Dale’s Law (excitatory/inhibitory segregation), neuromodulatory gating, and continuous online adaptation.',
              hi: 'कृत्रिम नेटवर्क वैश्विक बैकप्रोपेगेशन पर निर्भर हैं, जबकि जैविक मस्तिष्क घटना-आधारित विरल स्पाइक्स, डेल के नियम (उत्तेजक/अवरोधक पृथक्करण) और सतत ऑनलाइन अनुकूलन पर ~20 वाट में कार्य करता है।',
            },
          },
        ],
      },
    ],
  },

  {
    id: 'mental-processing',
    number: '14',
    pillar: 'cognitive-architecture',
    title: { en: 'Mental Processing', hi: 'मानसिक प्रसंस्करण (Mental Processing)' },
    subtitle: {
      en: 'Serial vs. parallel architecture, cognitive load, information bottleneck, and mental imagery.',
      hi: 'क्रमिक बनाम समानांतर प्रसंस्करण, संज्ञानात्मक भार, सूचना अवरोध और मानसिक चित्रण।',
    },
    overview: {
      en: 'Investigates the speed, bandwidth, and structural bottlenecks of human information processing—from pre-attentive parallel sensory extraction to the serial Psychological Refractory Period (PRP) at central response selection.',
      hi: 'मानसिक प्रसंस्करण संवेदी सूचना के समानांतर निष्कर्षण से लेकर केंद्रीय प्रतिक्रिया चयन के क्रमिक अवरोध (PRP) तक की गति और क्षमता का विश्लेषण करता है।',
    },
    epistemicNote: {
      en: 'Dual-task PRP bottlenecks and mental-rotation linear time scaling are established empirical findings.',
      hi: 'द्वैध-कार्य PRP अवरोध और मानसिक घूर्णन समय अनुपात स्थापित प्रयोगात्मक निष्कर्ष हैं।',
    },
    featuredLab: 'psychology-lab',
    books: [
      {
        title: 'Attention and Performance (Series) / The Psychology of Human Thought',
        authors: 'Harold Pashler',
        year: 1998,
        publisher: 'MIT Press',
        note: {
          en: 'Comprehensive analysis of dual-task interference and central processing bottlenecks.',
          hi: 'द्वैध-कार्य हस्तक्षेप और केंद्रीय प्रसंस्करण अवरोध का विस्तृत विश्लेषण।',
        },
      },
    ],
    papers: [
      {
        title: 'Mental rotation of three-dimensional objects',
        authors: 'Roger N. Shepard & Jacqueline Metzler',
        journal: 'Science',
        year: 1971,
        identifier: 'doi:10.1126/science.171.3972.701',
        summary: {
          en: 'Demonstrated that reaction time to judge whether two rotated 3D shapes match increases linearly with angular disparity.',
          hi: 'सिद्ध किया कि दो घूर्णित 3D आकृतियों की तुलना करने का समय कोणीय अंतर के साथ रैखिक रूप से बढ़ता है।',
        },
      },
    ],
    caseStudies: [
      {
        id: 'cs-aphantasia',
        title: { en: 'Congenital Aphantasia (Absent Voluntary Visual Imagery)', hi: 'जन्मजात एफ़ैंटेसिया (मानसिक दृश्य चित्रण का अभाव)' },
        subjectCode: 'Zeman et al. (2015)',
        yearOrPeriod: '2015',
        anatomicalFocus: { en: 'Frontoparietal-to-occipitotemporal top-down feedback pathways', hi: 'अग्र-ललाट से दृश्य वल्कुट प्रतिपुष्टि पथ' },
        clinicalObservation: {
          en: 'Individuals solve spatial and memory problems accurately without experiencing conscious visual mental images ("blind mind’s eye").',
          hi: 'सचेत मानसिक दृश्य छवि के बिना भी स्थानिक और स्मृति समस्याओं का सटीक समाधान।',
        },
        scientificSignificance: {
          en: 'Revealed that propositional/spatial computation can proceed without phenomenal visual imagery.',
          hi: 'दर्शाया कि संज्ञानात्मक प्रसंस्करण आनुभविक दृश्य कल्पना के बिना भी संपन्न हो सकता है।',
        },
      },
    ],
    discoveries: [
      {
        year: '1952',
        investigator: 'W. E. Hick & Ray Hyman',
        title: { en: 'Hick–Hyman Law of Choice Reaction Time', hi: 'हिक-हाइमन चयन प्रतिक्रिया नियम' },
        significance: {
          en: 'Showed choice reaction time scales logarithmically with the number of equiprobable alternatives (bits of entropy).',
          hi: 'चयन प्रतिक्रिया समय विकल्पों की सूचना एन्ट्रॉपी (log₂ n) के अनुपात में बढ़ता है।',
        },
      },
    ],
    theories: [
      {
        name: { en: 'Central Bottleneck (PRP) Theory', hi: 'केंद्रीय अवरोध (PRP) सिद्धांत' },
        proponents: 'Alan Welford; Harold Pashler',
        year: '1952 / 1994',
        status: 'established',
        summary: {
          en: 'Early sensory stages run in parallel, but central response-selection operates serially, delaying a second task when stimulus onset asynchrony is brief.',
          hi: 'प्रारंभिक संवेदी प्रसंस्करण समानांतर चलता है, किंतु केंद्रीय निर्णय-चयन क्रमिक रूप से होता है जिससे दूसरे कार्य में विलंब होता है।',
        },
        evidenceAndCritique: {
          en: 'Validated across hundreds of dual-task experiments; intensive practice can partially compress bottleneck duration.',
          hi: 'सैकड़ों द्वैध-कार्य प्रयोगों से प्रमाणित।',
        },
      },
    ],
    experiments: [
      {
        title: { en: 'Feature vs. Conjunction Visual Search', hi: 'लक्षण बनाम संयोजन दृश्य खोज प्रयोग' },
        paradigm: { en: 'Treisman & Gelade (1980) pop-out vs. serial display search', hi: 'ट्राइसमैन पॉप-आउट बनाम क्रमिक खोज प्रतिमान' },
        finding: {
          en: 'Single-feature targets pop out in parallel (~0 ms/item slope), whereas conjunction targets require serial attentional binding (~20–40 ms/item).',
          hi: 'एकल-लक्षण लक्ष्य समानांतर रूप से तुरंत दिखते हैं, जबकि संयुक्त लक्षणों के लिए क्रमिक अवधान आवश्यक होता है।',
        },
        linkedLab: 'psychology-lab',
      },
    ],
    topics: [
      {
        id: 'serial-parallel-processing',
        levelLabel: { en: 'Level 1 · Processing Dynamics', hi: 'स्तर 1 · प्रसंस्करण गतिकी' },
        title: { en: 'Parallel Extraction, Serial Binding & Drift-Diffusion Accumulation', hi: 'समानांतर निष्कर्षण, क्रमिक बंधन एवं ड्रिफ्ट-डिफ्यूजन संचयन' },
        summary: {
          en: 'Mathematical drift-diffusion models (DDM) explaining speed-accuracy tradeoffs in human reaction times.',
          hi: 'मानव प्रतिक्रिया समय में गति-सटीकता संतुलन को समझाने वाला ड्रिफ्ट-डिफ्यूजन मॉडल।',
        },
        status: 'established',
        readingMinutes: 6,
        linkedLab: 'psychology-lab',
        sections: [
          {
            heading: { en: 'Evidence Accumulation to Bound', hi: 'निर्णय सीमा तक प्रमाण संचयन' },
            body: {
              en: 'Ratcliff’s Drift-Diffusion Model formalizes rapid two-choice processing as noisy sensory evidence integrating over time toward an upper or lower decision boundary. Raising the boundary yields higher accuracy at the cost of slower response times.',
              hi: 'रैटक्लिफ का ड्रिफ्ट-डिफ्यूजन मॉडल त्वरित चयन को समय के साथ एकत्रित होते संवेदी प्रमाण के रूप में व्यक्त करता है जो किसी निर्णय सीमा तक पहुँचने पर प्रतिक्रिया उत्पन्न करता है।',
            },
          },
        ],
      },
    ],
  },

  {
    id: 'language-communication',
    number: '15',
    pillar: 'cognitive-architecture',
    title: { en: 'Language & Communication', hi: 'भाषा एवं संचार (Language & Communication)' },
    subtitle: {
      en: 'Dual-stream speech architecture, syntax, semantic networks, and left-lateralized perisylvian hubs.',
      hi: 'द्वि-पथ वाक् वास्तुकला, वाक्य-विन्यास, शब्दार्थ तंत्र और बाएँ गोलार्ध के पेरीसिल्वियन केंद्र।',
    },
    overview: {
      en: 'Human language integrates rapid acoustic-phonemic decoding, combinatorial syntax, distributed cortical semantic maps, and articulatory motor sequencing via dorsal (arcuate fasciculus) and ventral pathways.',
      hi: 'मानव भाषा ध्वनि-विश्लेषण, व्याकरणिक संयोजन, शब्दार्थ मानचित्र और उच्चारण गति को पृष्ठीय (आर्कुएट फ़ैसिकुलस) और उदर पथों के माध्यम से एकीकृत करती है।',
    },
    epistemicNote: {
      en: 'Dual-stream dorsal/ventral speech pathways and semantic distribution are well-supported; the degree of domain-specific innate Universal Grammar vs. domain-general statistical/predictive learning remains actively debated.',
      hi: 'द्वि-पथ भाषा मॉडल स्थापित है; जन्मजात सार्वभौमिक व्याकरण बनाम सामान्य सांख्यिकीय अधिगम पर वैज्ञानिक बहस जारी है।',
    },
    brainRegionFocus: 'temporal',
    books: [
      {
        title: 'Foundations of Language',
        authors: 'Ray Jackendoff',
        year: 2002,
        publisher: 'Oxford University Press',
        note: {
          en: 'Integrates generative phonology, syntax, and conceptual semantics with cognitive neuroscience.',
          hi: 'ध्वनिविज्ञान, वाक्य-विन्यास और अर्थविज्ञान को संज्ञानात्मक तंत्रिका विज्ञान से जोड़ता है।',
        },
      },
    ],
    papers: [
      {
        title: 'The cortical organization of speech processing',
        authors: 'Gregory Hickok & David Poeppel',
        journal: 'Nature Reviews Neuroscience',
        year: 2007,
        identifier: 'doi:10.1038/nrn2113',
        summary: {
          en: 'Formulated the Dual-Stream Model: bilateral ventral lexical-semantic stream and left-dominant dorsal sensorimotor stream.',
          hi: 'भाषा का द्वि-पथ मॉडल प्रस्तुत किया: उदर अर्थ-पथ और पृष्ठीय संवेदी-प्रेरक पथ।',
        },
      },
    ],
    caseStudies: [
      {
        id: 'cs-conduction-aphasia',
        title: { en: 'Conduction Aphasia (Arcuate Fasciculus Disconnection)', hi: 'चालन वाचाघात (आर्कुएट फ़ैसिकुलस विच्छेदन)' },
        subjectCode: 'Wernicke / Geschwind',
        yearOrPeriod: '1874 / 1965',
        anatomicalFocus: { en: 'Left arcuate fasciculus / Area Spt', hi: 'बायाँ आर्कुएट फ़ैसिकुलस श्वेत-द्रव्य पथ' },
        clinicalObservation: {
          en: 'Intact auditory comprehension and fluent spontaneous speech paired with severe impairment in verbatim repetition of words.',
          hi: 'भाषा समझने और बोलने की क्षमता सुरक्षित, परंतु सुने हुए शब्दों को ठीक-ठीक दोहराने में असमर्थता।',
        },
        scientificSignificance: {
          en: 'Confirmed that white-matter disconnection between posterior temporal and inferior frontal hubs produces selective cognitive syndromes.',
          hi: 'सिद्ध किया कि श्वेत-द्रव्य पथ का विच्छेदन विशिष्ट भाषायी सिंड्रोम उत्पन्न करता है।',
        },
      },
    ],
    discoveries: [
      {
        year: '1874',
        investigator: 'Carl Wernicke',
        title: { en: 'Sensory Aphasia & Connectionist Language Model', hi: 'संवेदी वाचाघात एवं संयोजनवादी भाषा मॉडल' },
        significance: {
          en: 'Linked left posterior superior temporal damage to receptive language deficits and predicted disconnection syndromes.',
          hi: 'पश्च ऊर्ध्व शंख क्षेत्र की क्षति को भाषा-बोध हानि से जोड़ा।',
        },
      },
    ],
    theories: [
      {
        name: { en: 'Predictive Language Processing & Dual-Stream Architecture', hi: 'पूर्वानुमानित भाषा प्रसंस्करण एवं द्वि-पथ वास्तुकला' },
        proponents: 'Hickok & Poeppel; Evelina Fedorenko; Kutas & Federmeier',
        year: '2007–Present',
        status: 'established',
        summary: {
          en: 'Comprehension continuously predicts upcoming words/structures (indexed by the N400 ERP component), mapped across specialized left perisylvian language regions distinct from general executive demand.',
          hi: 'मस्तिष्क आगामी शब्दों का निरंतर पूर्वानुमान करता है (N400 तरंग द्वारा मापित) और सामान्य कार्यकारी नेटवर्क से पृथक बाएँ भाषा परिपथ का उपयोग करता है।',
        },
        evidenceAndCritique: {
          en: 'Strongly supported by fMRI functional localizers and intracranial recordings.',
          hi: 'fMRI और अंतःकपाल रिकॉर्डिंग द्वारा दृढ़ता से समर्थित।',
        },
      },
    ],
    experiments: [
      {
        title: { en: 'N400 Semantic Anomaly Event-Related Potential', hi: 'N400 शब्दार्थ असंगति ERP प्रयोग' },
        paradigm: { en: 'EEG recording during semantically congruent vs. incongruent sentence endings (Kutas & Hillyard, 1980)', hi: 'वाक्य शब्दार्थ असंगति के दौरान EEG मापन' },
        finding: {
          en: 'Unexpected words elicit a negative cortical potential peaking ~400 ms post-onset proportional to semantic surprise.',
          hi: 'अप्रत्याशित शब्द पर ~400 ms पर एक नकारात्मक विभव उत्पन्न होता है जो शब्दार्थ आश्चर्य के अनुपात में होता है।',
        },
      },
    ],
    topics: [
      {
        id: 'dual-stream-language',
        levelLabel: { en: 'Level 1 · Neurolinguistics', hi: 'स्तर 1 · तंत्रिका-भाषाविज्ञान' },
        title: { en: 'Broca, Wernicke & Modern Dual-Stream Language Networks', hi: 'ब्रॉका, वेर्निके एवं आधुनिक द्वि-पथ भाषा नेटवर्क' },
        summary: {
          en: 'Moving beyond textbook two-box diagrams to large-scale bilateral semantic and dorsal articulatory circuits.',
          hi: 'पारंपरिक दो-केंद्र मॉडल से आगे बढ़कर व्यापक द्विपक्षीय शब्दार्थ और पृष्ठीय उच्चारण परिपथ।',
        },
        status: 'established',
        readingMinutes: 6,
        sections: [
          {
            heading: { en: 'Dorsal vs. Ventral Pathways', hi: 'पृष्ठीय बनाम उदर पथ' },
            body: {
              en: 'The ventral stream (superior/middle temporal gyri) maps acoustic speech representations onto distributed conceptual meaning across both hemispheres. The left-lateralized dorsal stream (posterior planum temporale Spt → arcuate fasciculus → inferior frontal/premotor cortex) maps auditory speech onto articulatory motor plans.',
              hi: 'उदर पथ ध्वनि को द्विपक्षीय अर्थ-तंत्र से जोड़ता है, जबकि बाएँ गोलार्ध का पृष्ठीय पथ श्रवण संकेतों को उच्चारण-प्रेरक योजनाओं में रूपांतरित करता है।',
            },
          },
        ],
      },
    ],
  },

  {
    id: 'decision-making',
    number: '16',
    pillar: 'cognitive-architecture',
    title: { en: 'Decision Making', hi: 'निर्णय निर्माण (Decision Making)' },
    subtitle: {
      en: 'Neuroeconomics, reward prediction errors, Prospect Theory, and dual-system valuation.',
      hi: 'तंत्रिका-अर्थशास्त्र, पुरस्कार पूर्वानुमान त्रुटि, प्रॉस्पेक्ट थ्योरी और मूल्यांकन परिपथ।',
    },
    overview: {
      en: 'Neuroeconomics and behavioural decision science investigate how midbrain dopamine prediction errors, ventromedial prefrontal value signals, and cognitive heuristics shape human choice under risk and uncertainty.',
      hi: 'निर्णय विज्ञान यह अध्ययन करता है कि मध्य-मस्तिष्क डोपामीन त्रुटि संकेत, vmPFC मूल्य गणना और संज्ञानात्मक अनुमान अनिश्चितता में मानव चयन को कैसे निर्देशित करते हैं।',
    },
    epistemicNote: {
      en: 'Dopaminergic reward prediction error (RPE) signaling and framing effects are robustly replicated; exact neural decomposition of "System 1 vs. System 2" remains a heuristic framework rather than two strictly separate anatomical organs.',
      hi: 'डोपामीन पुरस्कार त्रुटि संकेत और फ्रेमिंग प्रभाव स्थापित हैं; "सिस्टम 1 बनाम सिस्टम 2" एक उपयोगी कार्यात्मक मॉडल है, दो अलग अंग नहीं।',
    },
    featuredLab: 'psychology-lab',
    brainRegionFocus: 'prefrontal',
    books: [
      {
        title: 'Thinking, Fast and Slow',
        authors: 'Daniel Kahneman',
        year: 2011,
        publisher: 'Farrar, Straus and Giroux',
        note: {
          en: 'Synthesis of heuristics, Prospect Theory, loss aversion, and dual-process judgment research.',
          hi: 'अनुमानी निर्णय, प्रॉस्पेक्ट थ्योरी और हानि-विमुखता का प्रसिद्ध वैज्ञानिक संकलन।',
        },
      },
    ],
    papers: [
      {
        title: 'Prospect Theory: An Analysis of Decision under Risk',
        authors: 'Daniel Kahneman & Amos Tversky',
        journal: 'Econometrica',
        year: 1979,
        identifier: 'doi:10.2307/1914185',
        summary: {
          en: 'Demonstrated reference-dependent utility, loss aversion (~2× impact of losses vs. equivalent gains), and nonlinear probability weighting.',
          hi: 'सिद्ध किया कि मनुष्य समान लाभ की तुलना में हानि से लगभग दोगुना प्रभावित होते हैं (हानि-विमुखता)।',
        },
      },
      {
        title: 'A neural substrate of prediction and reward',
        authors: 'Wolfram Schultz, Peter Dayan & P. Read Montague',
        journal: 'Science',
        year: 1997,
        identifier: 'doi:10.1126/science.275.5306.1593',
        summary: {
          en: 'Showed midbrain VTA dopamine neurons encode temporal-difference reward prediction errors (actual minus expected reward).',
          hi: 'दर्शाया कि VTA डोपामीन न्यूरॉन्स वास्तविक और अपेक्षित पुरस्कार के अंतर (RPE) को कूटबद्ध करते हैं।',
        },
      },
    ],
    caseStudies: [
      {
        id: 'cs-evr',
        title: { en: 'Patient E.V.R. (Ventromedial Prefrontal Decision Impairment)', hi: 'रोगी E.V.R. (अग्र-मध्य ललाट निर्णय क्षति)' },
        subjectCode: 'Eslinger & Damasio (1985)',
        yearOrPeriod: '1985',
        anatomicalFocus: { en: 'Ventromedial prefrontal cortex (vmPFC)', hi: 'वेंट्रोमेडियल प्रीफ्रंटल वल्कुट (vmPFC)' },
        clinicalObservation: {
          en: 'Preserved superior IQ and abstract moral reasoning, yet devastating real-world personal/financial decisions and flat autonomic skin-conductance responses to risky options.',
          hi: 'उच्च IQ के बावजूद वास्तविक जीवन के निर्णयों में गंभीर विफलता और जोखिम के प्रति स्वायत्त शारीरिक संकेत का अभाव।',
        },
        scientificSignificance: {
          en: 'Prompted Antonio Damasio’s Somatic Marker Hypothesis integrating emotion into rational choice.',
          hi: 'एंटोनियो दमासियो की सोमैटिक मार्कर परिकल्पना को जन्म दिया।',
        },
      },
    ],
    discoveries: [
      {
        year: '1997',
        investigator: 'Schultz, Dayan & Montague',
        title: { en: 'Dopamine Reward Prediction Error (RPE)', hi: 'डोपामीन पुरस्कार पूर्वानुमान त्रुटि (RPE)' },
        significance: {
          en: 'Unified reinforcement learning algorithms from computer science directly with mammalian midbrain physiology.',
          hi: 'कंप्यूटर विज्ञान के रीइन्फोर्समेंट लर्निंग समीकरण को सीधे स्तनधारी मस्तिष्क की डोपामीन गतिकी से जोड़ा।',
        },
      },
    ],
    theories: [
      {
        name: { en: 'Model-Free vs. Model-Based Reinforcement Learning', hi: 'मॉडल-मुक्त बनाम मॉडल-आधारित प्रबलन अधिगम' },
        proponents: 'Nathaniel Daw, Peter Dayan, Yael Niv',
        year: '2005–Present',
        status: 'established',
        summary: {
          en: 'Habitual dorsolateral striatal circuits cache past values (model-free), whereas prefrontal-hippocampal circuits simulate prospective transition trees (model-based).',
          hi: 'आदत परिपथ पिछले मूल्य संचित करते हैं (मॉडल-मुक्त), जबकि अग्र-ललाट और हिप्पोकैम्पल परिपथ संभावित परिणामों का अनुकरण करते हैं (मॉडल-आधारित)।',
        },
        evidenceAndCritique: {
          en: 'Supported by two-step Markov decision tasks, fMRI, and striatal/prefrontal perturbation studies.',
          hi: 'द्वि-चरणीय निर्णय कार्यों और न्यूरोइमेजिंग से प्रमाणित।',
        },
      },
    ],
    experiments: [
      {
        title: { en: 'Asian Disease Framing & Base-Rate Calibration Probe', hi: 'फ्रेमिंग प्रभाव एवं बेस-रेट निर्णय प्रयोग' },
        paradigm: { en: 'Gain-framed vs. loss-framed identical statistical outcomes (Tversky & Kahneman, 1981)', hi: 'समान सांख्यिकीय परिणामों का लाभ बनाम हानि प्रस्तुतिकरण' },
        finding: {
          en: 'Identical probabilities elicit risk aversion under gain framing and risk seeking under loss framing.',
          hi: 'समान संभावना होने पर भी "बचाव" के रूप में प्रस्तुत करने पर जोखिम से बचाव और "हानि" के रूप में प्रस्तुत करने पर जोखिम की प्रवृत्ति दिखती है।',
        },
        linkedLab: 'psychology-lab',
      },
    ],
    topics: [
      {
        id: 'value-rpe-heuristics',
        levelLabel: { en: 'Level 1 · Neuroeconomics & Heuristics', hi: 'स्तर 1 · तंत्रिका-अर्थशास्त्र' },
        title: { en: 'Expected Utility, Prospect Theory & Ventromedial Valuation', hi: 'अपेक्षित उपयोगिता, प्रॉस्पेक्ट थ्योरी एवं vmPFC मूल्यांकन' },
        summary: {
          en: 'How subjective value curves diverge from linear expected value and how vmPFC/striatum compute common currency.',
          hi: 'आत्मनिष्ठ मूल्य वक्र रैखिक अपेक्षित मूल्य से कैसे भिन्न होता है और vmPFC निर्णय-तुलना कैसे करता है।',
        },
        status: 'established',
        readingMinutes: 6,
        linkedLab: 'psychology-lab',
        sections: [
          {
            heading: { en: 'Common Neural Currency', hi: 'साझा तंत्रिका मूल्य मुद्रा' },
            body: {
              en: 'To choose between heterogeneous goods (water, money, social approval, time), ventromedial prefrontal cortex and ventral striatum convert options onto a common subjective-value scale, while lateral PFC modulates self-control when immediate rewards conflict with long-term goals.',
              hi: 'विभिन्न विकल्पों की तुलना करने के लिए vmPFC और वेंट्रल स्ट्रायटम उन्हें एक साझा मूल्य पैमाने पर परिवर्तित करते हैं, जबकि पार्श्व ललाट वल्कुट दीर्घकालिक लक्ष्यों के लिए आत्म-नियंत्रण लागू करता है।',
            },
          },
        ],
      },
    ],
  },
];
