export enum SwingPhase {
  Address = 'address',
  Backswing = 'backswing',
  Top = 'top',
  Downswing = 'downswing',
  Impact = 'impact',
  FollowThrough = 'followThrough',
}

export interface PhaseFeedback {
  phase: SwingPhase;
  label: string;
  note: string;
  rating: 'good' | 'needsWork';
}

export interface SwingAnalysisResult {
  summary: string;
  phases: PhaseFeedback[];
}
