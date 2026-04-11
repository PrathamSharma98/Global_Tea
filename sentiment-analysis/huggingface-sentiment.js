/**
 * huggingface-sentiment.js
 * Calls the Hugging Face Inference API to score geopolitical text sentiment.
 * Model: cardiffnlp/twitter-roberta-base-sentiment-latest
 */

const HF_API_URL = 'https://api-inference.huggingface.co/models/cardiffnlp/twitter-roberta-base-sentiment-latest';
const HF_API_KEY = import.meta.env?.VITE_HF_API_KEY || process.env?.HF_API_KEY || '';

/**
 * Score a single piece of text.
 * @param {string} text — headline or article snippet
 * @returns {Promise<{label: string, score: number}>}
 */
export async function scoreSentiment(text) {
  const response = await fetch(HF_API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${HF_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ inputs: text }),
  });

  if (!response.ok) throw new Error(`HF API error: ${response.status}`);

  const result = await response.json();
  const scores = result[0];
  const best = scores.reduce((a, b) => a.score > b.score ? a : b);

  return {
    label: best.label,         // LABEL_0 = negative, LABEL_1 = neutral, LABEL_2 = positive
    score: best.score,
    all: scores,
    human: best.label === 'LABEL_2' ? 'positive' : best.label === 'LABEL_0' ? 'negative' : 'neutral',
  };
}

/**
 * Batch score an array of events.
 */
export async function batchScoreEvents(events, field = 'headline') {
  return Promise.all(
    events.map(async (ev) => {
      try {
        const sentiment = await scoreSentiment(ev[field]);
        return { ...ev, sentiment };
      } catch {
        return { ...ev, sentiment: { human: 'unknown', score: 0 } };
      }
    })
  );
}
