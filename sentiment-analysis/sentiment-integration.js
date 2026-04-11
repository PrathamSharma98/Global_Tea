/**
 * sentiment-integration.js
 * Integrates Hugging Face sentiment scores with the Global_Tea mock event data.
 * Run this to enrich mockData.js with sentiment labels in dev.
 */

import { scoreSentiment, batchScoreEvents } from './huggingface-sentiment.js';
import { mockEvents } from '../src/data/mockData.js';

/**
 * Categorise a sentiment label into a dashboard-friendly UI tag.
 */
export function sentimentToUiTag(label) {
  const map = {
    positive: { text: 'STABILISING', color: '#00ff41' },
    neutral:  { text: 'DEVELOPING',  color: '#ffb800' },
    negative: { text: 'ESCALATING',  color: '#ff0040' },
    unknown:  { text: 'UNKNOWN',     color: '#415560' },
  };
  return map[label] || map.unknown;
}

/**
 * Run full sentiment enrichment on all mock events (for dev use).
 */
export async function enrichMockEvents() {
  console.log('[GT Sentiment] Enriching', mockEvents.length, 'events...');
  const enriched = await batchScoreEvents(mockEvents, 'headline');
  enriched.forEach(ev => {
    const tag = sentimentToUiTag(ev.sentiment?.human);
    console.log(`  [${tag.text}] ${ev.headline} (score: ${ev.sentiment?.score?.toFixed(3)})`);
  });
  return enriched;
}

// Auto-run in Node context
if (typeof process !== 'undefined' && process.argv[1]?.includes('sentiment-integration')) {
  enrichMockEvents().catch(console.error);
}
