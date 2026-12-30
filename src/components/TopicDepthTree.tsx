import { useState } from 'react';
import { BookOpen, ChevronDown, ChevronRight } from 'lucide-react';
import { t, UI_STRINGS } from '../i18n/uiStrings';
import { useAppStore } from '../state/useAppStore';
import type { TopicNode } from '../types/knowledge';

function DepthBranch({
  domainId,
  node,
  depth,
}: {
  domainId: string;
  node: TopicNode;
  depth: number;
}) {
  const { lang, navigate, progress } = useAppStore();
  // Auto-expand first two levels so depth is immediately discoverable without clutter
  const [expanded, setExpanded] = useState(depth < 2);
  const hasChildren = Boolean(node.children && node.children.length > 0);
  const readPct = progress[`topic:${domainId}:${node.id}`] ?? 0;

  return (
    <div className={depth > 0 ? 'depth-node' : ''}>
      <div className="depth-row">
        <div className="depth-row-head">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
            <span className="eyebrow" style={{ fontSize: '0.68rem' }}>
              {t(node.levelLabel, lang)}
            </span>
            <span className={`epistemic-badge ${node.status}`}>
              {t(UI_STRINGS.epistemicLabels[node.status], lang)}
            </span>
            {readPct > 0 && (
              <span className="mono-metric" style={{ fontSize: '0.7rem', color: 'var(--accent-emerald)' }}>
                {readPct}%
              </span>
            )}
          </div>
          <span className="mono-metric" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
            {node.readingMinutes} {t(UI_STRINGS.minRead, lang)}
          </span>
        </div>

        <button
          type="button"
          style={{ textAlign: 'left', padding: '2px 0' }}
          onClick={() => navigate({ view: 'topic', domainId, topicId: node.id })}
        >
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.16rem', color: 'var(--ink-primary)', display: 'block' }}>
            {t(node.title, lang)}
          </span>
          <span style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', display: 'block', marginTop: 3 }}>
            {t(node.summary, lang)}
          </span>
        </button>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
          <button
            type="button"
            className="hud-chip touch-target"
            onClick={() => navigate({ view: 'topic', domainId, topicId: node.id })}
          >
            <BookOpen size={13} />
            <span>{t(UI_STRINGS.openMonograph, lang)}</span>
          </button>

          {hasChildren && (
            <button
              type="button"
              className="hud-chip touch-target"
              aria-expanded={expanded}
              onClick={() => setExpanded((e) => !e)}
            >
              {expanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
              <span>
                {expanded ? t(UI_STRINGS.collapseBranch, lang) : t(UI_STRINGS.expandBranch, lang)} ({node.children!.length})
              </span>
            </button>
          )}
        </div>
      </div>

      {hasChildren && expanded && (
        <div>
          {node.children!.map((child) => (
            <DepthBranch key={child.id} domainId={domainId} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export function TopicDepthTree({ domainId, nodes }: { domainId: string; nodes: TopicNode[] }) {
  return (
    <div>
      {nodes.map((n) => (
        <DepthBranch key={n.id} domainId={domainId} node={n} depth={0} />
      ))}
    </div>
  );
}
