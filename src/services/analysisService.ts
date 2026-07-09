import { SwingAnalysisResult } from '../types/analysis';
import { mockAnalysisResult } from '../data/mockAnalysis';

export async function analyzeSwing(videoUri: string): Promise<SwingAnalysisResult> {
  // TODO: replace with real pose estimation + reference-model comparison
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return mockAnalysisResult;
}
