import type { EpistemicStatus, Language, LocalizedText } from '../types/knowledge';

export const UI_STRINGS = {
  brandTitle: {
    en: 'MINDVERSE',
    hi: 'माइंडवर्स · MINDVERSE',
  },
  brandTagline: {
    en: 'Atlas & Laboratory of the Human Mind',
    hi: 'मानव मस्तिष्क एवं चेतना की वैज्ञानिक प्रयोगशाला',
  },
  heroLead: {
    en: 'An interactive scientific environment dedicated to human neuroanatomy, cognitive architecture, consciousness, and empirical behavioural research.',
    hi: 'मानव तंत्रिका-शरीररचना, संज्ञानात्मक संरचना, चेतना और व्यवहार विज्ञान के गहन वैज्ञानिक अन्वेषण का एक संवादात्मक मंच।',
  },
  enterBrainExplorer: {
    en: 'Enter 3D Brain Explorer',
    hi: '3D मस्तिष्क अन्वेषक खोलें',
  },
  browseDomains: {
    en: 'Explore 20 Domains',
    hi: '20 ज्ञान क्षेत्र देखें',
  },
  continueExploration: {
    en: 'Continue Exploration',
    hi: 'अन्वेषण जारी रखें',
  },
  laboratoriesHeading: {
    en: 'Interactive Laboratories',
    hi: 'संवादात्मक वैज्ञानिक प्रयोगशालाएँ',
  },
  laboratoriesSub: {
    en: 'Experimental environments grounded in neurobiology, psychophysics, and computational models.',
    hi: 'तंत्रिका-जीवविज्ञान, मनोभौतिकी और संगणनात्मक मॉडलों पर आधारित वैज्ञानिक प्रयोगशालाएँ।',
  },
  featuredDiscoveriesHeading: {
    en: 'Landmark Scientific Discoveries',
    hi: 'प्रमुख ऐतिहासिक वैज्ञानिक खोजें',
  },
  domainsHeading: {
    en: 'Knowledge Architecture — 20 Domains',
    hi: 'ज्ञान संरचना — 20 स्वतंत्र क्षेत्र',
  },
  domainsSub: {
    en: 'Each domain expands progressively from foundational principles to synaptic, molecular, and current research levels.',
    hi: 'प्रत्येक क्षेत्र मूलभूत सिद्धांतों से लेकर अंतर्ग्रथनी, आणविक और आधुनिक शोध स्तर तक क्रमशः विस्तृत होता है।',
  },
  searchLabel: {
    en: 'Search',
    hi: 'खोजें',
  },
  searchPlaceholder: {
    en: 'Search domains, neurons, theories, researchers, or terms…',
    hi: 'ज्ञान क्षेत्र, न्यूरॉन, सिद्धांत, वैज्ञानिक या पारिभाषिक शब्द खोजें…',
  },
  indexDrawerTitle: {
    en: 'Observatory Index',
    hi: 'वेधशाला सूची',
  },
  back: {
    en: 'Back',
    hi: 'वापस',
  },
  home: {
    en: 'Observatory',
    hi: 'मुख्य वेधशाला',
  },
  close: {
    en: 'Close',
    hi: 'बंद करें',
  },
  bookmarks: {
    en: 'Saved Discoveries',
    hi: 'सहेजे गए विषय',
  },
  recentHistory: {
    en: 'Recently Explored',
    hi: 'हाल ही में देखे गए',
  },
  noBookmarks: {
    en: 'No saved discoveries yet. Bookmark any domain, monograph, or laboratory while exploring.',
    hi: 'अभी कोई विषय सहेजा नहीं गया है। अध्ययन के दौरान किसी भी क्षेत्र, लेख या प्रयोगशाला को बुकमार्क करें।',
  },
  noRecent: {
    en: 'Your exploration trail will appear here as you inspect domains and laboratories.',
    hi: 'जैसे-जैसे आप विषयों और प्रयोगशालाओं का अन्वेषण करेंगे, आपका क्रम यहाँ दिखाई देगा।',
  },
  saveBookmark: {
    en: 'Save',
    hi: 'सहेजें',
  },
  savedBookmark: {
    en: 'Saved',
    hi: 'सहेजा गया',
  },
  renderingQuality: {
    en: '3D Rendering Profile',
    hi: '3D रेंडरिंग गुणवत्ता',
  },
  qualityAuto: {
    en: 'Adaptive (Auto)',
    hi: 'स्वचालित (अनुकूली)',
  },
  qualityHigh: {
    en: 'High Precision',
    hi: 'उच्च गुणवत्ता',
  },
  qualityBalanced: {
    en: 'Balanced',
    hi: 'संतुलित',
  },
  qualityLow: {
    en: 'Battery / Fallback',
    hi: 'बैटरी / न्यूनतम',
  },
  depthTreeHeading: {
    en: 'Progressive Knowledge Depth',
    hi: 'प्रगतिशील ज्ञान गहराई श्रृंखला',
  },
  depthTreeHint: {
    en: 'Select any node to open its full monograph, or expand deeper branches down to cellular and research levels.',
    hi: 'पूर्ण वैज्ञानिक लेख पढ़ने के लिए किसी भी स्तर को चुनें, अथवा आणविक व शोध स्तर तक शाखाएँ विस्तृत करें।',
  },
  expandBranch: {
    en: 'Expand deeper branches',
    hi: 'गहरी शाखाएँ खोलें',
  },
  collapseBranch: {
    en: 'Collapse branches',
    hi: 'शाखाएँ समेटें',
  },
  openMonograph: {
    en: 'Read Monograph',
    hi: 'पूर्ण लेख पढ़ें',
  },
  booksHeading: {
    en: 'Canonical Books',
    hi: 'मानक संदर्भ पुस्तकें',
  },
  papersHeading: {
    en: 'Research Papers & Articles',
    hi: 'शोध पत्र एवं वैज्ञानिक लेख',
  },
  caseStudiesHeading: {
    en: 'Clinical & Historical Case Studies',
    hi: 'नैदानिक एवं ऐतिहासिक प्रकरण अध्ययन',
  },
  theoriesHeading: {
    en: 'Scientific Theories & Epistemic Status',
    hi: 'वैज्ञानिक सिद्धांत एवं प्रमाण स्थिति',
  },
  experimentsHeading: {
    en: 'Key Experiments & Paradigms',
    hi: 'प्रमुख प्रयोग एवं कार्यप्रणाली',
  },
  discoveriesHeading: {
    en: 'Historical Milestones',
    hi: 'ऐतिहासिक वैज्ञानिक उपलब्धियाँ',
  },
  readingProgress: {
    en: 'Reading Progress',
    hi: 'पठन प्रगति',
  },
  textSize: {
    en: 'Text Size',
    hi: 'अक्षर आकार',
  },
  terminology: {
    en: 'Technical Terminology',
    hi: 'पारिभाषिक शब्दावली',
  },
  doctoralAppendix: {
    en: 'Advanced & Research Appendix',
    hi: 'उच्चस्तरीय एवं शोध परिशिष्ट',
  },
  relatedConcepts: {
    en: 'Cross-Domain Connections',
    hi: 'अंतर-विषयक संबंध',
  },
  minRead: {
    en: 'min monograph',
    hi: 'मिनट पठन',
  },
  expandingNotice: {
    en: 'Corpus Notice: This sub-branch is marked as an expanding research outline without fabricated findings. Primary verified monographs are linked above.',
    hi: 'स्रोत सूचना: यह उप-शाखा बिना किसी काल्पनिक निष्कर्ष के एक विस्तारशील शोध रूपरेखा के रूप में चिह्नित है। प्रमाणित मुख्य लेख ऊपर उपलब्ध हैं।',
  },
  launchLab: {
    en: 'Launch Interactive Laboratory',
    hi: 'संवादात्मक प्रयोगशाला खोलें',
  },
  epistemicLabels: {
    established: {
      en: 'Established Consensus',
      hi: 'स्थापित वैज्ञानिक सहमति',
    },
    hypothesis: {
      en: 'Supported Hypothesis',
      hi: 'समर्थित परिकल्पना',
    },
    debated: {
      en: 'Actively Debated Theory',
      hi: 'सक्रिय रूप से विवादास्पद सिद्धांत',
    },
    expanding: {
      en: 'Expanding Research Outline',
      hi: 'विस्तारशील शोध रूपरेखा',
    },
  } satisfies Record<EpistemicStatus, LocalizedText>,
} as const;

export function t(text: LocalizedText, lang: Language): string {
  return text[lang] || text.en;
}
