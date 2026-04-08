// Research orchestrator — question decomposition and iterative search loop
// Implemented in STA-5

export interface ResearchPlan {
  question: string;
  subQuestions: string[];
  maxIterations: number;
}

export interface ResearchResult {
  question: string;
  sources: Array<{ url: string; title: string; snippet: string }>;
  iterations: number;
}

export async function orchestrate(_plan: ResearchPlan): Promise<ResearchResult> {
  throw new Error('Not implemented — see STA-5');
}
