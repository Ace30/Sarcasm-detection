
export interface SarcasmResponse {
  is_sarcastic: boolean;
  explanation: string;
  confidence_score: number;
  sentiment: 'positive' | 'negative' | 'neutral';
}