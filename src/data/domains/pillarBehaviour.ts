import type { Domain } from '../../types/knowledge';

export const PILLAR_BEHAVIOUR_DOMAINS: Domain[] = [
  {
    id: 'human-behaviour',
    number: '11',
    pillar: 'behaviour-evolution',
    title: { en: 'Human Behaviour', hi: 'मानव व्यवहार विज्ञान (Human Behaviour)' },
    subtitle: {
      en: 'Social neuroscience, theory of mind, habit formation, cooperation, and ecological context.',
      hi: 'सामाजिक तंत्रिका विज्ञान, मन का सिद्धांत (Theory of Mind), आदत निर्माण और सहयोग।',
    },
    overview: {
      en: 'Human behaviour emerges from the continuous interplay between neural valuation/habit systems, social mentalizing networks (mPFC, TPJ, precuneus), cultural norms, and immediate environmental affordances.',
      hi: 'मानव व्यवहार तंत्रिका मूल्यांकन व आदत प्रणालियों, सामाजिक मानसिकीकरण नेटवर्क (mPFC, TPJ) और पर्यावरणीय व सांस्कृतिक संदर्भों की अंतःक्रिया से उत्पन्न होता है।',
    },
    epistemicNote: {
      en: 'Mentalizing (Theory of Mind) network localization and habit-vs-goal striatal shifts are well-supported; broad social priming claims require high-powered replication caution.',
      hi: 'मानसिकीकरण नेटवर्क और आदत-लक्ष्य बदलाव स्थापित हैं; कुछ जटिल सामाजिक प्राइमिंग दावों पर पुनरावृत्ति सावधानी आवश्यक है।',
    },
    books: [
      {
        title: 'Behave: The Biology of Humans at Our Best and Worst',
        authors: 'Robert M. Sapolsky',
        year: 2017,
        publisher: 'Penguin Press',
        note: {
          en: 'Multi-timescale synthesis tracing a single behaviour from milliseconds (neural firing) to hormones, development, culture, and evolution.',
          hi: 'किसी व्यवहार को मिलीसेकंड की तंत्रिका क्रिया से लेकर हार्मोन, संस्कृति और उद्विकास तक जोड़ने वाला व्यापक विश्लेषण।',
        },
      },
    ],
    papers: [
      {
        title: 'The role of the temporoparietal junction in Theory of Mind',
        authors: 'Rebecca Saxe & Nancy Kanwisher',
        journal: 'NeuroImage',
        year: 2003,
        identifier: 'doi:10.1016/S1053-8119(03)00230-1',
        summary: {
          en: 'Identified selective bilateral TPJ recruitment when reasoning about another person’s false beliefs rather than physical false photographs.',
          hi: 'दूसरे व्यक्ति के विश्वासों और इरादों को समझने (Theory of Mind) के समय TPJ की विशिष्ट सक्रियता की पहचान की।',
        },
      },
    ],
    caseStudies: [
      {
        id: 'cs-gage',
        title: { en: 'Phineas Gage (Frontal Lobe Trauma & Social Conduct)', hi: 'फिनीस गेज (ललाट आघात एवं सामाजिक व्यवहार परिवर्तन)' },
        subjectCode: 'Harlow (1848 / 1868)',
        yearOrPeriod: '1848',
        anatomicalFocus: { en: 'Left & bilateral ventromedial / orbitofrontal cortex & white matter', hi: 'अग्र-ललाट वेंट्रोमेडियल वल्कुट एवं श्वेत द्रव्य' },
        clinicalObservation: {
          en: 'Survived a tamping iron passing through his skull with intact motor speech and memory, yet exhibited profound changes in social restraint, planning, and interpersonal temperament.',
          hi: 'मस्तिष्क से लोहे की छड़ आर-पार होने के बाद भी जीवित रहे; वाक् व स्मृति सुरक्षित रही पर सामाजिक संयम व योजना-व्यवहार में गहरा परिवर्तन आया।',
        },
        scientificSignificance: {
          en: 'Historic catalyst linking prefrontal networks to personality, moral restraint, and social regulation.',
          hi: 'अग्र-ललाट परिपथों को व्यक्तित्व, सामाजिक संयम और व्यवहार नियमन से जोड़ने वाला ऐतिहासिक प्रकरण।',
        },
      },
    ],
    discoveries: [
      {
        year: '1996',
        investigator: 'Giacomo Rizzolatti et al.',
        title: { en: 'Mirror Neurons in Macaque Ventral Premotor F5', hi: 'प्राइमेट में मिरर न्यूरॉन्स की खोज' },
        significance: {
          en: 'Observed neurons firing both when executing a goal-directed grasp and when observing another individual perform the same action.',
          hi: 'ऐसे न्यूरॉन्स देखे जो स्वयं क्रिया करने और दूसरे को वही क्रिया करते देखने—दोनों समय सक्रिय होते हैं।',
        },
      },
    ],
    theories: [
      {
        name: { en: 'Mentalizing Network & Dual-System Social Cognition', hi: 'मानसिकीकरण नेटवर्क एवं सामाजिक संज्ञान' },
        proponents: 'Chris Frith, Uta Frith, Rebecca Saxe',
        year: '1999–Present',
        status: 'established',
        summary: {
          en: 'Inferring others’ beliefs, desires, and intentions relies on a dedicated cortical network (mPFC, bilateral TPJ, STS, precuneus) distinct from physical-causal reasoning.',
          hi: 'दूसरों के विश्वासों और इरादों का अनुमान लगाने के लिए mPFC, TPJ और प्रीक्यूनियस का विशिष्ट सामाजिक नेटवर्क कार्य करता है।',
        },
        evidenceAndCritique: {
          en: 'Replicated across false-belief fMRI tasks and developmental milestones; exact cross-cultural universality of onset age is nuanced.',
          hi: 'fMRI कार्यों में व्यापक रूप से प्रमाणित।',
        },
      },
    ],
    experiments: [
      {
        title: { en: 'False-Belief Attribution & Ultimatum Game Fairness', hi: 'मिथ्या-विश्वास एवं अल्टीमेटम खेल निष्पक्षता प्रयोग' },
        paradigm: { en: 'Behavioral economics & neuroimaging of social norm enforcement', hi: 'सामाजिक मानदंड और निष्पक्षता का तंत्रिका-आर्थिक परीक्षण' },
        finding: {
          en: 'Unfair offers trigger anterior insula aversion; humans routinely sacrifice monetary payoff to punish norm violations.',
          hi: 'अन्यायपूर्ण प्रस्ताव पर एंटीरियर इंसुला सक्रिय होता है और मनुष्य मानदंड तोड़ने वालों को दंडित करने हेतु आर्थिक हानि भी स्वीकार करते हैं।',
        },
      },
    ],
    topics: [
      {
        id: 'social-neural-behaviour',
        levelLabel: { en: 'Level 1 · Social & Behavioural Systems', hi: 'स्तर 1 · सामाजिक एवं व्यवहार तंत्र' },
        title: { en: 'Theory of Mind, Habit Loops & Social Norm Enforcement', hi: 'मन का सिद्धांत, आदत चक्र एवं सामाजिक मानदंड' },
        summary: {
          en: 'How individual reinforcement circuits scale into prosocial cooperation and cultural transmission.',
          hi: 'व्यक्तिगत प्रबलन परिपथ किस प्रकार सामाजिक सहयोग और सांस्कृतिक संचरण का निर्माण करते हैं।',
        },
        status: 'established',
        readingMinutes: 6,
        sections: [
          {
            heading: { en: 'Goal-Directed vs. Habitual Behaviour', hi: 'लक्ष्य-निर्देशित बनाम आदतन व्यवहार' },
            body: {
              en: 'Early in learning, actions are governed by dorsomedial striatum and prefrontal outcome representations (sensitive to reward devaluation). With extensive repetition, control shifts to dorsolateral sensorimotor striatum, generating stimulus-response habits resistant to immediate outcome changes.',
              hi: 'प्रारंभ में क्रियाएँ लक्ष्य-परिणाम मूल्य से नियंत्रित होती हैं; बार-बार दोहराने पर नियंत्रण डॉर्सोलेटरल स्ट्रायटम में चला जाता है जिससे स्वचालित आदतें बनती हैं।',
            },
          },
        ],
      },
    ],
  },

  {
    id: 'developmental-psychology',
    number: '19',
    pillar: 'behaviour-evolution',
    title: { en: 'Developmental Psychology', hi: 'विकासात्मक मनोविज्ञान (Developmental Psychology)' },
    subtitle: {
      en: 'Prenatal neurogenesis, synaptic pruning, executive maturation, and cognitive stage transitions.',
      hi: 'प्रसवपूर्व न्यूरोजेनेसिस, अंतर्ग्रथनी छँटाई (pruning), कार्यकारी परिपक्वता और संज्ञानात्मक चरण।',
    },
    overview: {
      en: 'Human brain development unfolds over ~25 years: rapid prenatal neurogenesis, early postnatal synaptogenesis overproduction, activity-dependent synaptic pruning, and protracted prefrontal myelination continuing into the third decade.',
      hi: 'मानव मस्तिष्क का विकास ~25 वर्षों तक चलता है—जन्मपूर्व न्यूरॉन निर्माण, शैशवावस्था में अत्यधिक अंतर्ग्रथन निर्माण, अनुभवजन्य छँटाई और युवावस्था तक जारी अग्र-ललाट मायेलिनेशन।',
    },
    epistemicNote: {
      en: 'Synaptic overproduction-pruning timelines and hierarchical sensorimotor-before-prefrontal myelination are established; strict universal Piagetian stage ages are now viewed as continuous, domain-sensitive trajectories.',
      hi: 'अंतर्ग्रथनी छँटाई और क्रमिक मायेलिनेशन स्थापित हैं; पियाजे के कठोर चरणों को अब सतत और संदर्भ-संवेदनशील माना जाता है।',
    },
    books: [
      {
        title: 'Developmental Cognitive Neuroscience: An Introduction (4th ed.)',
        authors: 'Mark H. Johnson & Michelle de Haan',
        year: 2015,
        publisher: 'Wiley-Blackwell',
        note: {
          en: 'Interactive specialization framework replacing static maturational views of infant brain development.',
          hi: 'शिशु मस्तिष्क विकास के संवादात्मक विशिष्टीकरण ढाँचे का मानक परिचय।',
        },
      },
    ],
    papers: [
      {
        title: 'Synaptic density in human frontal cortex — developmental changes and effects of aging',
        authors: 'Peter R. Huttenlocher',
        journal: 'Brain Research',
        year: 1979,
        identifier: 'doi:10.1016/0006-8993(79)90349-4',
        summary: {
          en: 'Quantified early postnatal synaptic proliferation peaking in childhood followed by protracted adolescent pruning.',
          hi: 'बाल्यावस्था में अंतर्ग्रथन घनत्व के शिखर और किशोरावस्था में होने वाली क्रमिक छँटाई का पहला प्रमाण दिया।',
        },
      },
    ],
    caseStudies: [
      {
        id: 'cs-bucharest',
        title: { en: 'Bucharest Early Intervention Project (Sensitive Periods)', hi: 'बुखारेस्ट प्रारंभिक हस्तक्षेप परियोजना (संवेदनशील काल)' },
        subjectCode: 'Nelson, Zeanah & Fox',
        yearOrPeriod: '2000–Present',
        anatomicalFocus: { en: 'Cortical gray/white-matter volume, EEG alpha power & stress HPA axis', hi: 'वल्कुटीय आयतन एवं तनाव HPA अक्ष' },
        clinicalObservation: {
          en: 'Randomized transition from severe institutional deprivation to foster care before age 2 produced dramatic recovery in IQ, language, and EEG brain activity compared to later placement.',
          hi: '2 वर्ष की आयु से पहले सुरक्षित पारिवारिक देखभाल मिलने पर बच्चों के संज्ञानात्मक और मस्तिष्क विकास में उल्लेखनीय सुधार देखा गया।',
        },
        scientificSignificance: {
          en: 'Provided causal human evidence for early sensitive periods in socio-emotional and cognitive neurodevelopment.',
          hi: 'मानव तंत्रिका-विकास में प्रारंभिक संवेदनशील काल का प्रत्यक्ष प्रमाण दिया।',
        },
      },
    ],
    discoveries: [
      {
        year: '1952',
        investigator: 'Jean Piaget',
        title: { en: 'Constructivist Cognitive Development', hi: 'रचनावादी संज्ञानात्मक विकास सिद्धांत' },
        significance: {
          en: 'Demonstrated that infants and children actively construct mental schemas via assimilation and accommodation rather than thinking as miniature adults.',
          hi: 'सिद्ध किया कि बच्चे छोटे वयस्क नहीं होते, बल्कि वे सक्रिय रूप से मानसिक संरचनाएँ (schemas) निर्मित करते हैं।',
        },
      },
    ],
    theories: [
      {
        name: { en: 'Interactive Specialization & Dual-Systems Adolescent Maturation', hi: 'संवादात्मक विशिष्टीकरण एवं किशोरावस्था द्वि-प्रणाली परिपक्वता' },
        proponents: 'Mark H. Johnson; Laurence Steinberg; B. J. Casey',
        year: '2001–2016',
        status: 'hypothesis',
        summary: {
          en: 'Earlier maturation of subcortical socio-emotional/reward circuits relative to slower prefrontal regulatory myelination helps explain heightened adolescent exploration and peer sensitivity.',
          hi: 'किशोरावस्था में पुरस्कार-संवेदी परिपथ पहले परिपक्व होते हैं जबकि अग्र-ललाट नियंत्रण धीरे-धीरे विकसित होता है—जो जोखिम और सामाजिक संवेदनशीलता की व्याख्या करता है।',
        },
        evidenceAndCritique: {
          en: 'Supported by longitudinal structural MRI (ABCD/IMAGEN); cross-cultural context strongly modulates behavioural expression.',
          hi: 'दीर्घकालिक MRI अध्ययनों द्वारा समर्थित, यद्यपि सामाजिक-सांस्कृतिक संदर्भ व्यवहार को गहराई से प्रभावित करता है।',
        },
      },
    ],
    experiments: [
      {
        title: { en: 'Violation-of-Expectation Infant Looking-Time Paradigm', hi: 'अपेक्षा-उल्लंघन शिशु दृष्टि-समय प्रयोग' },
        paradigm: { en: 'Baillargeon object-permanence visual habituation in 3–5 month infants', hi: 'शिशुओं में वस्तु स्थायित्व परीक्षण' },
        finding: {
          en: 'Preverbal infants look significantly longer at physically impossible occlusion events, demonstrating early core physical expectations.',
          hi: 'बोलने से पूर्व के शिशु भी भौतिक रूप से असंभव घटनाओं को अधिक देर तक देखते हैं, जो प्रारंभिक वस्तु-स्थायित्व बोध दर्शाता है।',
        },
      },
    ],
    topics: [
      {
        id: 'lifespan-neurodevelopment',
        levelLabel: { en: 'Level 1 · Ontogenetic Trajectory', hi: 'स्तर 1 · विकासात्मक पथ' },
        title: { en: 'Synaptogenesis, Pruning, Sensitive Periods & Executive Maturation', hi: 'अंतर्ग्रथन निर्माण, छँटाई, संवेदनशील काल एवं कार्यकारी परिपक्वता' },
        summary: {
          en: 'How genetic scaffolding and environmental experience co-sculpt cortical circuitry across infancy, adolescence, and aging.',
          hi: 'आनुवंशिक खाका और पर्यावरणीय अनुभव मिलकर जीवनपर्यंत वल्कुटीय परिपथों को कैसे तराशते हैं।',
        },
        status: 'established',
        readingMinutes: 6,
        sections: [
          {
            heading: { en: 'Use-It-or-Lose-It Circuit Refinement', hi: 'उपयोग-आधारित परिपथ परिशोधन' },
            body: {
              en: 'Infant cortex builds far more synapses than the adult brain retains. Microglia and complement-cascade tagging (C1q/C3) selectively eliminate under-utilized synapses while strengthening active pathways—optimizing metabolic efficiency and specialization.',
              hi: 'शैशव वल्कुट वयस्क की तुलना में कहीं अधिक अंतर्ग्रथन बनाता है। माइक्रोग्लिया कम प्रयुक्त अंतर्ग्रथनों की छँटाई कर सक्रिय मार्गों की दक्षता बढ़ाते हैं।',
            },
          },
        ],
      },
    ],
  },

  {
    id: 'evolutionary-psychology',
    number: '20',
    pillar: 'behaviour-evolution',
    title: { en: 'Evolutionary Psychology', hi: 'उद्विकासीय मनोविज्ञान (Evolutionary Psychology)' },
    subtitle: {
      en: 'Encephalization, social brain hypothesis, gene-culture coevolution, and comparative primate cognition.',
      hi: 'मस्तिष्क विस्तार, सामाजिक मस्तिष्क परिकल्पना, जीन-संस्कृति सह-उद्विकास और तुलनात्मक प्राइमेट संज्ञान।',
    },
    overview: {
      en: 'Examines how natural and sexual selection, metabolic trade-offs (the ~20% glucose budget of a 2% body-mass organ), cooperative foraging, and cumulative culture shaped human neuroanatomy and cognition.',
      hi: 'यह अध्ययन करता है कि प्राकृतिक चयन, उच्च चयापचयी ऊर्जा बजट (~20% ऊर्जा केवल 2% द्रव्यमान के मस्तिष्क के लिए), सहयोग और संचयी संस्कृति ने मानव मस्तिष्क को कैसे आकार दिया।',
    },
    epistemicNote: {
      en: 'Hominin encephalization fossil trajectories and primate comparative neuroanatomy are established; specific evolutionary "just-so" adaptive stories for modern social traits require strict phylogenetic and cross-cultural testing.',
      hi: 'जीवाश्म मस्तिष्क विस्तार और तुलनात्मक प्राइमेट शरीररचना स्थापित हैं; आधुनिक सामाजिक प्रवृत्तियों के विशिष्ट उद्विकासीय कारणों पर कठोर परीक्षण आवश्यक है।',
    },
    books: [
      {
        title: 'The Secret of Our Success: How Culture Is Driving Human Evolution',
        authors: 'Joseph Henrich',
        year: 2015,
        publisher: 'Princeton University Press',
        note: {
          en: 'Rigorous account of cumulative cultural evolution and gene-culture coevolution.',
          hi: 'संचयी सांस्कृतिक उद्विकास और जीन-संस्कृति सह-विकास का विस्तृत विश्लेषण।',
        },
      },
    ],
    papers: [
      {
        title: 'The social brain hypothesis',
        authors: 'Robin I. M. Dunbar',
        journal: 'Evolutionary Anthropology',
        year: 1998,
        identifier: 'doi:10.1002/(SICI)1520-6505(1998)6:5<178::AID-EVAN5>3.0.CO;2-8',
        summary: {
          en: 'Correlated primate neocortex ratio with typical social group size and alliance complexity.',
          hi: 'प्राइमेट नववल्कुट अनुपात और सामाजिक समूह जटिलता के बीच सहसंबंध प्रस्तुत किया।',
        },
      },
    ],
    caseStudies: [
      {
        id: 'cs-foxp2',
        title: { en: 'KE Family & Human-Accelerated HAR1 / FOXP2 Variants', hi: 'KE परिवार एवं मानव-विशिष्ट FOXP2 जीन अध्ययन' },
        subjectCode: 'Lai et al. (2001); Enard et al. (2002)',
        yearOrPeriod: '2001–2002',
        anatomicalFocus: { en: 'Corticostriatal speech motor circuits (basal ganglia & Broca region)', hi: 'कॉर्टिकोस्ट्रायटल वाक्-प्रेरक परिपथ' },
        clinicalObservation: {
          en: 'Point mutation in FOXP2 in the KE family impaired fine orofacial sequential articulation and grammatical morphology.',
          hi: 'FOXP2 जीन उत्परिवर्तन से सूक्ष्म वाक्-पेशी अनुक्रमण और व्याकरणिक उत्पादन बाधित हुआ।',
        },
        scientificSignificance: {
          en: 'Illuminated how conserved developmental transcription factors were co-opted into corticostriatal motor control supporting vocal learning.',
          hi: 'दर्शाया कि कैसे विकासवादी जीन वाक्-अधिगम को सहारा देने वाले तंत्रिका परिपथों में शामिल हुए।',
        },
      },
    ],
    discoveries: [
      {
        year: '1872',
        investigator: 'Charles Darwin',
        title: { en: 'Comparative Continuity of Expression & Emotion', hi: 'संवेग और अभिव्यक्ति की उद्विकासीय निरंतरता' },
        significance: {
          en: 'Established that mammalian affective expressions share conserved evolutionary homologs rather than arising de novo in humans.',
          hi: 'स्थापित किया कि मानव संवेगात्मक अभिव्यक्तियाँ स्तनधारी उद्विकास की निरंतरता का हिस्सा हैं।',
        },
      },
    ],
    theories: [
      {
        name: { en: 'Social Brain vs. Cultural Intelligence Hypothesis', hi: 'सामाजिक मस्तिष्क बनाम सांस्कृतिक बुद्धि परिकल्पना' },
        proponents: 'Robin Dunbar; Esther Herrmann & Michael Tomasello',
        year: '1998–2007',
        status: 'debated',
        summary: {
          en: 'Debates whether primate brain expansion was primarily driven by Machiavellian group politics, ecological foraging demands, or cumulative shared-intentionality culture.',
          hi: 'इस बात पर विमर्श करता है कि प्राइमेट मस्तिष्क विस्तार का मुख्य चालक सामाजिक समूह राजनीति थी, आहार खोज, या संचयी सांस्कृतिक सहयोग।',
        },
        evidenceAndCritique: {
          en: 'Comparative tests show human toddlers outperform great apes specifically in social-cooperative cognition while matching them in physical-spatial tasks.',
          hi: 'तुलनात्मक परीक्षणों में मानव शिशु भौतिक कार्यों में वानरों के समान किंतु सामाजिक-सहयोगी संज्ञान में बहुत आगे दिखते हैं।',
        },
      },
    ],
    experiments: [
      {
        title: { en: 'Primate Cognition Test Battery (PCTB)', hi: 'प्राइमेट संज्ञान परीक्षण बैटरी (PCTB)' },
        paradigm: { en: 'Direct comparison of human children, chimpanzees, and orangutans across physical vs. social domains (Herrmann et al., 2007)', hi: 'मानव शिशुओं और चिंपांज़ी की भौतिक व सामाजिक संज्ञान तुलना' },
        finding: {
          en: 'Shared physical-causal intelligence alongside uniquely human social-learning and communicative intention.',
          hi: 'भौतिक कारण-बुद्धि समान पाई गई, जबकि सामाजिक अधिगम और साझा इरादा मानवों में विशिष्ट रूप से उन्नत दिखा।',
        },
      },
    ],
    topics: [
      {
        id: 'encephalization-coevolution',
        levelLabel: { en: 'Level 1 · Evolutionary Foundations', hi: 'स्तर 1 · उद्विकासीय आधार' },
        title: { en: 'Encephalization, Metabolic Trade-offs & Gene–Culture Coevolution', hi: 'मस्तिष्क विस्तार, ऊर्जा संतुलन एवं जीन-संस्कृति सह-उद्विकास' },
        summary: {
          en: 'How cooking/dietary shifts, prolonged childhood dependency, and cumulative social learning enabled a 3× hominin brain expansion.',
          hi: 'आहार ऊर्जा, दीर्घ बाल्यावस्था और संचयी सामाजिक अधिगम ने होमोनिंस में 3 गुना मस्तिष्क विस्तार को कैसे संभव बनाया।',
        },
        status: 'hypothesis',
        readingMinutes: 6,
        sections: [
          {
            heading: { en: 'Expensive Tissue & Shared Care', hi: 'ऊर्जावान ऊतक एवं सामूहिक देखभाल' },
            body: {
              en: 'At ~2% of body mass yet consuming ~20% of resting metabolic energy (even ~50% in infancy), the human brain imposes severe energetic costs. Thermal processing of food (Wrangham), cooperative alloparenting (Hrdy), and expanded associative prefrontal/parietal cortex co-evolved over 2 million years.',
              hi: 'शरीर के 2% भार के बावजूद मस्तिष्क ~20% ऊर्जा खर्च करता है। भोजन पकाने, सामूहिक बाल-देखभाल और विस्तारित वल्कुट ने लाखों वर्षों में सह-विकास किया।',
            },
          },
        ],
      },
    ],
  },
];
