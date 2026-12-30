import { describe, expect, it } from 'vitest';
import {
  ALL_DOMAINS,
  countTopicNodes,
  findTopicById,
  getTopicTrail,
  searchCorpus,
} from '../data/knowledgeIndex';
import { LABS_CATALOG } from '../data/metadata';
import type { TopicNode } from '../types/knowledge';

describe('MINDVERSE Knowledge Architecture', () => {
  it('contains all 20 independent domains numbered 01 to 20', () => {
    expect(ALL_DOMAINS).toHaveLength(20);
    const numbers = ALL_DOMAINS.map((d) => d.number);
    for (let i = 1; i <= 20; i++) {
      expect(numbers).toContain(String(i).padStart(2, '0'));
    }
  });

  it('has complete English and Hindi bilingual text and scholarly citations for every domain', () => {
    const walkTopic = (node: TopicNode) => {
      expect(node.title.en.trim().length).toBeGreaterThan(2);
      expect(node.title.hi.trim().length).toBeGreaterThan(2);
      expect(node.summary.en.trim().length).toBeGreaterThan(5);
      expect(node.summary.hi.trim().length).toBeGreaterThan(5);
      expect(node.sections.length).toBeGreaterThan(0);
      node.children?.forEach(walkTopic);
    };

    for (const domain of ALL_DOMAINS) {
      expect(domain.title.en.trim().length).toBeGreaterThan(2);
      expect(domain.title.hi.trim().length).toBeGreaterThan(2);
      expect(domain.overview.en.trim().length).toBeGreaterThan(20);
      expect(domain.overview.hi.trim().length).toBeGreaterThan(20);
      expect(domain.books.length).toBeGreaterThan(0);
      expect(domain.papers.length).toBeGreaterThan(0);
      expect(domain.caseStudies.length).toBeGreaterThan(0);
      expect(domain.discoveries.length).toBeGreaterThan(0);
      expect(domain.theories.length).toBeGreaterThan(0);
      expect(domain.experiments.length).toBeGreaterThan(0);
      expect(domain.topics.length).toBeGreaterThan(0);
      domain.topics.forEach(walkTopic);
    }
  });

  it('supports deep recursive expansion in Memory & Learning down to Level 7+', () => {
    const memory = ALL_DOMAINS.find((d) => d.id === 'memory-learning');
    expect(memory).toBeDefined();
    expect(countTopicNodes(memory!.topics)).toBeGreaterThanOrEqual(7);

    const deep = findTopicById('memory-learning', 'molecular-mechanisms-ltp');
    expect(deep).toBeDefined();
    const trail = getTopicTrail(memory!.topics, 'molecular-mechanisms-ltp');
    expect(trail.length).toBe(7);
  });

  it('includes all 5 interactive laboratories', () => {
    expect(LABS_CATALOG).toHaveLength(5);
  });

  it('searches across English and Hindi corpus accurately', () => {
    const enHits = searchCorpus('Hippocampus', 'en');
    expect(enHits.length).toBeGreaterThan(0);

    const hiHits = searchCorpus('चेतना', 'hi');
    expect(hiHits.length).toBeGreaterThan(0);
  });
});
