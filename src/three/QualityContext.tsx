import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useAppStore } from '../state/useAppStore';
import type { QualityTier } from '../types/knowledge';

export interface ResolvedQuality {
  tier: Exclude<QualityTier, 'auto'>;
  dpr: [number, number];
  segments: number;
  particles: number;
  enableEnvMap: boolean;
  reducedMotion: boolean;
  webglSupported: boolean;
}

export function detectWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function useResolvedQuality(): ResolvedQuality {
  const { qualityTier } = useAppStore();
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const webglSupported = useMemo(() => detectWebGLSupport(), []);

  return useMemo(() => {
    let resolved: Exclude<QualityTier, 'auto'> = 'balanced';
    if (qualityTier === 'auto') {
      const cores = navigator.hardwareConcurrency || 4;
      const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 4;
      const isMobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
      if (!webglSupported) {
        resolved = 'low';
      } else if (!isMobile && cores >= 6 && mem >= 6) {
        resolved = 'high';
      } else if (cores <= 2 || mem <= 2) {
        resolved = 'low';
      } else {
        resolved = 'balanced';
      }
    } else {
      resolved = qualityTier;
    }

    if (resolved === 'high') {
      return {
        tier: 'high',
        dpr: [1, 2],
        segments: 56,
        particles: 160,
        enableEnvMap: true,
        reducedMotion,
        webglSupported,
      };
    }
    if (resolved === 'balanced') {
      return {
        tier: 'balanced',
        dpr: [1, 1.5],
        segments: 40,
        particles: 90,
        enableEnvMap: true,
        reducedMotion,
        webglSupported,
      };
    }
    return {
      tier: 'low',
      dpr: [1, 1],
      segments: 28,
      particles: 40,
      enableEnvMap: false,
      reducedMotion,
      webglSupported,
    };
  }, [qualityTier, reducedMotion, webglSupported]);
}

export function useViewportActive(ref: React.RefObject<HTMLElement | null>): boolean {
  const [visible, setVisible] = useState(true);
  const [docVisible, setDocVisible] = useState(() =>
    typeof document !== 'undefined' ? document.visibilityState === 'visible' : true
  );

  useEffect(() => {
    const onVis = () => setDocVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);

  return visible && docVisible;
}

class ThreeErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function Safe3DContainer({
  fallback,
  children,
  className = '',
  style,
}: {
  fallback: React.ReactNode;
  children: (active: boolean, quality: ResolvedQuality) => React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const active = useViewportActive(hostRef);
  const quality = useResolvedQuality();

  return (
    <div ref={hostRef} className={className} style={{ width: '100%', height: '100%', ...style }}>
      {!quality.webglSupported ? (
        fallback
      ) : (
        <ThreeErrorBoundary fallback={fallback}>
          {children(active, quality)}
        </ThreeErrorBoundary>
      )}
    </div>
  );
}
