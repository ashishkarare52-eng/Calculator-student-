
export interface CalculationHistory {
  expression: string;
  result: string;
  timestamp: number;
}

export interface AiExplanation {
  explanation: string;
  steps: string[];
}
