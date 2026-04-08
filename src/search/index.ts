// Search provider integrations (Brave Search, etc.)
// Implemented in STA-5

export interface SearchQuery {
  query: string;
  maxResults?: number;
}

export interface SearchResult {
  url: string;
  title: string;
  snippet: string;
  publishedDate?: string;
}

export async function search(_query: SearchQuery): Promise<SearchResult[]> {
  throw new Error('Not implemented — see STA-5');
}
