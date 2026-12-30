import { lazy, Suspense, useEffect } from 'react';
import { ObservatoryDrawer } from './components/ObservatoryDrawer';
import { SearchModal } from './components/SearchModal';
import { TopObservatoryBar } from './components/TopObservatoryBar';
import { getDomainById } from './data/knowledgeIndex';
import { LABS_CATALOG } from './data/metadata';
import { AppProvider, useAppStore } from './state/useAppStore';
import { DomainView } from './views/DomainView';
import { HomeView } from './views/HomeView';
import { TopicView } from './views/TopicView';

const BrainExplorerView = lazy(() =>
  import('./views/labs/BrainExplorerView').then((m) => ({ default: m.BrainExplorerView }))
);
const NeuronExplorerView = lazy(() =>
  import('./views/labs/NeuronExplorerView').then((m) => ({ default: m.NeuronExplorerView }))
);
const MemoryLabView = lazy(() =>
  import('./views/labs/MemoryLabView').then((m) => ({ default: m.MemoryLabView }))
);
const ConsciousnessExplorerView = lazy(() =>
  import('./views/labs/ConsciousnessExplorerView').then((m) => ({
    default: m.ConsciousnessExplorerView,
  }))
);
const PsychologyLabView = lazy(() =>
  import('./views/labs/PsychologyLabView').then((m) => ({ default: m.PsychologyLabView }))
);

function LabLoadingFallback() {
  return (
    <main className="lab-shell" style={{ paddingTop: 48 }}>
      <div className="eyebrow">Initializing Laboratory Environment…</div>
    </main>
  );
}

function MindverseShell() {
  const { route, lang, textScale } = useAppStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-text-scale', textScale);
  }, [textScale]);

  useEffect(() => {
    let title = 'MINDVERSE — Human Mind & Neuroscience Atlas';
    if (route.view === 'domain') {
      const dom = getDomainById(route.domainId);
      if (dom) title = `${dom.title[lang]} | MINDVERSE`;
    } else if (route.view === 'topic') {
      const dom = getDomainById(route.domainId);
      if (dom) title = `${dom.title[lang]} | MINDVERSE`;
    } else if (route.view === 'lab') {
      const lab = LABS_CATALOG.find((l) => l.id === route.labId);
      if (lab) title = `${lab.title[lang]} | MINDVERSE`;
    }
    document.title = title;
  }, [lang, route]);

  useEffect(() => {
    import('@capacitor/status-bar')
      .then(({ StatusBar, Style }) => {
        StatusBar.setStyle({ style: Style.Dark }).catch(() => {});
        StatusBar.setBackgroundColor({ color: '#04060B' }).catch(() => {});
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        {lang === 'hi' ? 'मुख्य सामग्री पर जाएँ' : 'Skip to main content'}
      </a>

      <TopObservatoryBar />

      <div id="main-content" tabIndex={-1}>
        {route.view === 'home' && <HomeView />}
        {route.view === 'domain' && <DomainView domainId={route.domainId} />}
        {route.view === 'topic' && (
          <TopicView domainId={route.domainId} topicId={route.topicId} />
        )}
        {route.view === 'lab' && (
          <Suspense fallback={<LabLoadingFallback />}>
            {route.labId === 'brain-explorer' && <BrainExplorerView />}
            {route.labId === 'neuron-explorer' && <NeuronExplorerView />}
            {route.labId === 'memory-lab' && <MemoryLabView />}
            {route.labId === 'consciousness-explorer' && <ConsciousnessExplorerView />}
            {route.labId === 'psychology-lab' && <PsychologyLabView />}
          </Suspense>
        )}
      </div>

      <ObservatoryDrawer />
      <SearchModal />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MindverseShell />
    </AppProvider>
  );
}
