import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type {
  AppRoute,
  BookmarkItem,
  LabId,
  Language,
  LocalizedText,
  QualityTier,
  RecentItem,
  TextScale,
} from '../types/knowledge';

interface PersistedState {
  lang: Language;
  textScale: TextScale;
  qualityTier: QualityTier;
  bookmarks: BookmarkItem[];
  recent: RecentItem[];
  progress: Record<string, number>; // key: `domain:${id}` or `topic:${domainId}:${topicId}`
}

const STORAGE_KEY = 'mindverse.state.v1';

const DEFAULT_STATE: PersistedState = {
  lang: 'en',
  textScale: 'md',
  qualityTier: 'auto',
  bookmarks: [],
  recent: [],
  progress: {},
};

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      lang: parsed.lang === 'hi' ? 'hi' : 'en',
      textScale:
        parsed.textScale === 'sm' ||
        parsed.textScale === 'md' ||
        parsed.textScale === 'lg' ||
        parsed.textScale === 'xl'
          ? parsed.textScale
          : 'md',
      qualityTier:
        parsed.qualityTier === 'auto' ||
        parsed.qualityTier === 'high' ||
        parsed.qualityTier === 'balanced' ||
        parsed.qualityTier === 'low'
          ? parsed.qualityTier
          : 'auto',
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      recent: Array.isArray(parsed.recent) ? parsed.recent : [],
      progress: parsed.progress && typeof parsed.progress === 'object' ? parsed.progress : {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function routeToHash(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return '#/';
    case 'domain':
      return `#/domain/${encodeURIComponent(route.domainId)}`;
    case 'topic':
      return `#/domain/${encodeURIComponent(route.domainId)}/topic/${encodeURIComponent(route.topicId)}`;
    case 'lab':
      return `#/lab/${encodeURIComponent(route.labId)}`;
  }
}

export function parseHashToRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#\/?/, '');
  if (!cleaned) return { view: 'home' };
  const parts = cleaned.split('/').map(decodeURIComponent);
  if (parts[0] === 'domain' && parts[1]) {
    if (parts[2] === 'topic' && parts[3]) {
      return { view: 'topic', domainId: parts[1], topicId: parts[3] };
    }
    return { view: 'domain', domainId: parts[1] };
  }
  if (parts[0] === 'lab' && parts[1]) {
    const labId = parts[1] as LabId;
    if (
      labId === 'brain-explorer' ||
      labId === 'neuron-explorer' ||
      labId === 'memory-lab' ||
      labId === 'consciousness-explorer' ||
      labId === 'psychology-lab'
    ) {
      return { view: 'lab', labId };
    }
  }
  return { view: 'home' };
}

interface AppContextValue {
  route: AppRoute;
  canGoBack: boolean;
  navigate: (next: AppRoute) => void;
  goBack: () => void;
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  textScale: TextScale;
  setTextScale: (scale: TextScale) => void;
  qualityTier: QualityTier;
  setQualityTier: (tier: QualityTier) => void;
  bookmarks: BookmarkItem[];
  isBookmarked: (kind: BookmarkItem['kind'], id: string, domainId?: string) => boolean;
  toggleBookmark: (item: Omit<BookmarkItem, 'savedAt'>) => void;
  recent: RecentItem[];
  recordVisit: (item: Omit<RecentItem, 'visitedAt'>) => void;
  progress: Record<string, number>;
  updateReadingProgress: (key: string, percent: number) => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [persisted, setPersisted] = useState<PersistedState>(loadInitialState);
  const [routeStack, setRouteStack] = useState<AppRoute[]>(() => [
    parseHashToRoute(window.location.hash),
  ]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const route = routeStack[routeStack.length - 1] ?? { view: 'home' };
  const canGoBack = route.view !== 'home';

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota errors on constrained devices
    }
  }, [persisted]);

  useEffect(() => {
    document.documentElement.lang = persisted.lang;
  }, [persisted.lang]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashToRoute(window.location.hash);
      setRouteStack((prev) => {
        const current = prev[prev.length - 1];
        if (routeToHash(current) === routeToHash(next)) return prev;
        if (next.view === 'home') return [{ view: 'home' }];
        // If navigating back to previous entry in stack, pop
        if (prev.length > 1 && routeToHash(prev[prev.length - 2]) === routeToHash(next)) {
          return prev.slice(0, -1);
        }
        return [...prev, next];
      });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: AppRoute) => {
    setDrawerOpen(false);
    setSearchOpen(false);
    const nextHash = routeToHash(next);
    setRouteStack((prev) => {
      const top = prev[prev.length - 1];
      if (top && routeToHash(top) === nextHash) return prev;
      if (next.view === 'home') return [{ view: 'home' }];
      return [...prev, next];
    });
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const goBack = useCallback(() => {
    setRouteStack((prev) => {
      if (prev.length > 1) {
        const trimmed = prev.slice(0, -1);
        const target = trimmed[trimmed.length - 1];
        const targetHash = routeToHash(target);
        if (window.location.hash !== targetHash) {
          window.location.hash = targetHash;
        }
        return trimmed;
      }
      const current = prev[0];
      if (current?.view === 'topic') {
        const parent: AppRoute = { view: 'domain', domainId: current.domainId };
        window.location.hash = routeToHash(parent);
        return [parent];
      }
      window.location.hash = '#/';
      return [{ view: 'home' }];
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Capacitor Android hardware Back button integration
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    import('@capacitor/app')
      .then(({ App }) => {
        const handlePromise = App.addListener('backButton', ({ canGoBack: webCanGoBack }) => {
          if (searchOpen) {
            setSearchOpen(false);
            return;
          }
          if (drawerOpen) {
            setDrawerOpen(false);
            return;
          }
          if (canGoBack) {
            goBack();
          } else if (!webCanGoBack) {
            App.exitApp();
          }
        });
        cleanup = () => {
          handlePromise.then((h) => h.remove()).catch(() => {});
        };
      })
      .catch(() => {
        // Not running inside Capacitor native shell
      });
    return () => {
      if (cleanup) cleanup();
    };
  }, [canGoBack, drawerOpen, goBack, searchOpen]);

  const setLang = useCallback((lang: Language) => {
    setPersisted((p) => ({ ...p, lang }));
  }, []);

  const toggleLang = useCallback(() => {
    setPersisted((p) => ({ ...p, lang: p.lang === 'en' ? 'hi' : 'en' }));
  }, []);

  const setTextScale = useCallback((textScale: TextScale) => {
    setPersisted((p) => ({ ...p, textScale }));
  }, []);

  const setQualityTier = useCallback((qualityTier: QualityTier) => {
    setPersisted((p) => ({ ...p, qualityTier }));
  }, []);

  const isBookmarked = useCallback(
    (kind: BookmarkItem['kind'], id: string, domainId?: string) => {
      return persisted.bookmarks.some((b) => {
        if (b.kind !== kind) return false;
        if (kind === 'domain') return b.domainId === id;
        if (kind === 'lab') return b.labId === id;
        return b.topicId === id && (!domainId || b.domainId === domainId);
      });
    },
    [persisted.bookmarks]
  );

  const toggleBookmark = useCallback((item: Omit<BookmarkItem, 'savedAt'>) => {
    setPersisted((p) => {
      const exists = p.bookmarks.some(
        (b) =>
          b.kind === item.kind &&
          b.domainId === item.domainId &&
          b.topicId === item.topicId &&
          b.labId === item.labId
      );
      if (exists) {
        return {
          ...p,
          bookmarks: p.bookmarks.filter(
            (b) =>
              !(
                b.kind === item.kind &&
                b.domainId === item.domainId &&
                b.topicId === item.topicId &&
                b.labId === item.labId
              )
          ),
        };
      }
      return {
        ...p,
        bookmarks: [{ ...item, savedAt: Date.now() }, ...p.bookmarks].slice(0, 40),
      };
    });
  }, []);

  const recordVisit = useCallback((item: Omit<RecentItem, 'visitedAt'>) => {
    setPersisted((p) => {
      const filtered = p.recent.filter(
        (r) =>
          !(
            r.kind === item.kind &&
            r.domainId === item.domainId &&
            r.topicId === item.topicId &&
            r.labId === item.labId
          )
      );
      return {
        ...p,
        recent: [{ ...item, visitedAt: Date.now() }, ...filtered].slice(0, 14),
      };
    });
  }, []);

  const updateReadingProgress = useCallback((key: string, percent: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(percent)));
    setPersisted((p) => {
      const prevVal = p.progress[key] ?? 0;
      if (clamped <= prevVal) return p;
      return {
        ...p,
        progress: {
          ...p.progress,
          [key]: clamped,
        },
      };
    });
  }, []);

  return (
    <AppContext.Provider
      value={{
        route,
        canGoBack,
        navigate,
        goBack,
        lang: persisted.lang,
        setLang,
        toggleLang,
        textScale: persisted.textScale,
        setTextScale,
        qualityTier: persisted.qualityTier,
        setQualityTier,
        bookmarks: persisted.bookmarks,
        isBookmarked,
        toggleBookmark,
        recent: persisted.recent,
        recordVisit,
        progress: persisted.progress,
        updateReadingProgress,
        drawerOpen,
        setDrawerOpen,
        searchOpen,
        setSearchOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppStore() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppStore must be used inside AppProvider');
  return ctx;
}

export function makeBookmarkSubtitle(en: string, hi: string): LocalizedText {
  return { en, hi };
}
