import { ArrowLeft, Compass, Languages, Search } from 'lucide-react';
import { getDomainById } from '../data/knowledgeIndex';
import { LABS_CATALOG } from '../data/metadata';
import { t, UI_STRINGS } from '../i18n/uiStrings';
import { useAppStore } from '../state/useAppStore';

export function TopObservatoryBar() {
  const {
    route,
    canGoBack,
    goBack,
    navigate,
    lang,
    toggleLang,
    setDrawerOpen,
    setSearchOpen,
  } = useAppStore();

  let contextLabel = '';
  if (route.view === 'domain') {
    const dom = getDomainById(route.domainId);
    if (dom) contextLabel = `${dom.number} · ${dom.title[lang]}`;
  } else if (route.view === 'topic') {
    const dom = getDomainById(route.domainId);
    if (dom) contextLabel = `${dom.title[lang]}`;
  } else if (route.view === 'lab') {
    const lab = LABS_CATALOG.find((l) => l.id === route.labId);
    if (lab) contextLabel = lab.title[lang];
  }

  return (
    <header className="observatory-bar">
      <div className="observatory-bar-inner">
        <div className="bar-left">
          {canGoBack ? (
            <>
              <button
                type="button"
                className="bar-btn bar-back-btn touch-target"
                onClick={goBack}
                aria-label={t(UI_STRINGS.back, lang)}
              >
                <ArrowLeft size={16} />
                <span>{t(UI_STRINGS.back, lang)}</span>
              </button>
              {contextLabel && <span className="bar-context-crumb">{contextLabel}</span>}
            </>
          ) : (
            <button
              type="button"
              className="brand-mark"
              onClick={() => navigate({ view: 'home' })}
              aria-label="MINDVERSE Home"
            >
              <span className="brand-pulse" aria-hidden="true" />
              <span>MINDVERSE</span>
            </button>
          )}
        </div>

        <nav className="bar-right" aria-label="Observatory Controls">
          <button
            type="button"
            className="bar-btn touch-target"
            onClick={() => setSearchOpen(true)}
            aria-label={t(UI_STRINGS.searchLabel, lang)}
          >
            <Search size={15} />
            <span className="hide-mobile">{t(UI_STRINGS.searchLabel, lang)}</span>
          </button>

          <button
            type="button"
            className="bar-btn touch-target"
            onClick={toggleLang}
            aria-label={lang === 'en' ? 'Switch language to Hindi' : 'भाषा अंग्रेजी में बदलें'}
          >
            <Languages size={15} />
            <span className="mono-metric">{lang === 'en' ? 'हिं / EN' : 'EN / हिं'}</span>
          </button>

          <button
            type="button"
            className="bar-btn touch-target"
            onClick={() => setDrawerOpen(true)}
            aria-label={t(UI_STRINGS.indexDrawerTitle, lang)}
          >
            <Compass size={15} />
            <span>{lang === 'hi' ? 'सूची' : 'Index'}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
