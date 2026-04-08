// LLM synthesis and report generation
// Implemented in STA-6

import type { ResearchResult } from '../orchestrator/index.js';

export interface Report {
  title: string;
  summary: string;
  sections: Array<{ heading: string; body: string }>;
  citations: Array<{ index: number; url: string; title: string }>;
}

export async function synthesize(_results: ResearchResult[]): Promise<Report> {
  throw new Error('Not implemented — see STA-6');
}
