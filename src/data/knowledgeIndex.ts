import type { Domain, LabId, Language, LocalizedText, TopicNode } from '../types/knowledge';
import { PILLAR_BEHAVIOUR_DOMAINS } from './domains/pillarBehaviour';
import { PILLAR_COGNITIVE_DOMAINS } from './domains/pillarCognitive';
import { PILLAR_CONSCIOUSNESS_DOMAINS } from './domains/pillarConsciousness';
import { PILLAR_NEURAL_DOMAINS } from './domains/pillarNeural';
import { BRAIN_REGIONS, LABS_CATALOG } from './metadata';

export const ALL_DOMAINS: Domain[] = [
  ...PILLAR_NEURAL_DOMAINS,
  ...PILLAR_COGNITIVE_DOMAINS,
  ...PILLAR_CONSCIOUSNESS_DOMAINS,
  ...PILLAR_BEHAVIOUR_DOMAINS,
].sort((a, b) => Number(a.number) - Number(b.number));

export function getDomainById(domainId: string): Domain | undefined {
  return ALL_DOMAINS.find((d) => d.id === domainId);
}

export function findTopicInNodes(nodes: TopicNode[], topicId: string): TopicNode | undefined {
  for (const node of nodes) {
    if (node.id === topicId) return node;
    if (node.children) {
      const found = findTopicInNodes(node.children, topicId);
      if (found) return found;
    }
  }
  return undefined;
}

export function findTopicById(
  domainId: string,
  topicId: string
): { domain: Domain; topic: TopicNode } | undefined {
  const domain = getDomainById(domainId);
  if (!domain) return undefined;
  const topic = findTopicInNodes(domain.topics, topicId);
  if (!topic) return undefined;
  return { domain, topic };
}

export function getTopicTrail(nodes: TopicNode[], targetId: string): TopicNode[] {
  for (const node of nodes) {
    if (node.id === targetId) return [node];
    if (node.children) {
      const subTrail = getTopicTrail(node.children, targetId);
      if (subTrail.length > 0) return [node, ...subTrail];
    }
  }
  return [];
}

export function countTopicNodes(nodes: TopicNode[]): number {
  let total = 0;
  for (const n of nodes) {
    total += 1;
    if (n.children) total += countTopicNodes(n.children);
  }
  return total;
}

export interface SearchHit {
  kind: 'domain' | 'topic' | 'lab' | 'region';
  domainId?: string;
  topicId?: string;
  labId?: LabId;
  regionId?: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  meta: string;
}

export function searchCorpus(query: string, lang: Language): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const hits: SearchHit[] = [];

  for (const lab of LABS_CATALOG) {
    const hay = `${lab.title.en} ${lab.title.hi} ${lab.subtitle.en} ${lab.subtitle.hi}`.toLowerCase();
    if (hay.includes(q)) {
      hits.push({
        kind: 'lab',
        labId: lab.id,
        title: lab.title,
        subtitle: lab.subtitle,
        meta: lang === 'hi' ? `प्रयोगशाला ${lab.number}` : `Lab ${lab.number}`,
      });
    }
  }

  for (const region of BRAIN_REGIONS) {
    const hay =
      `${region.name.en} ${region.name.hi} ${region.latinOrTechnical} ${region.brodmannAreas} ${region.summary.en} ${region.summary.hi}`.toLowerCase();
    if (hay.includes(q)) {
      hits.push({
        kind: 'region',
        labId: 'brain-explorer',
        regionId: region.id,
        title: region.name,
        subtitle: region.summary,
        meta: region.brodmannAreas,
      });
    }
  }

  for (const domain of ALL_DOMAINS) {
    const domainHay = [
      domain.title.en,
      domain.title.hi,
      domain.subtitle.en,
      domain.subtitle.hi,
      domain.overview.en,
      domain.overview.hi,
      ...domain.books.map((b) => `${b.title} ${b.authors}`),
      ...domain.papers.map((p) => `${p.title} ${p.authors}`),
      ...domain.theories.map((t) => `${t.name.en} ${t.name.hi} ${t.proponents}`),
      ...domain.discoveries.map((d) => `${d.investigator} ${d.title.en} ${d.title.hi}`),
    ]
      .join(' ')
      .toLowerCase();

    if (domainHay.includes(q)) {
      hits.push({
        kind: 'domain',
        domainId: domain.id,
        title: domain.title,
        subtitle: domain.subtitle,
        meta: `${domain.number} · ${lang === 'hi' ? 'क्षेत्र' : 'Domain'}`,
      });
    }

    const walkTopics = (nodes: TopicNode[]) => {
      for (const node of nodes) {
        const topicHay = [
          node.title.en,
          node.title.hi,
          node.summary.en,
          node.summary.hi,
          ...node.sections.map((s) => `${s.heading.en} ${s.body.en} ${s.heading.hi} ${s.body.hi}`),
        ]
          .join(' ')
          .toLowerCase();
        if (topicHay.includes(q)) {
          hits.push({
            kind: 'topic',
            domainId: domain.id,
            topicId: node.id,
            title: node.title,
            subtitle: node.summary,
            meta: `${domain.title[lang]} · ${node.levelLabel[lang]}`,
          });
        }
        if (node.children) walkTopics(node.children);
      }
    };
    walkTopics(domain.topics);
  }

  return hits.slice(0, 28);
}
