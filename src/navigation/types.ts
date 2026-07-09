import { SwingAnalysisResult } from '../types/analysis';

export type VideoSource = 'camera' | 'library';

export type RootStackParamList = {
  Home: undefined;
  Record: undefined;
  Review: { videoUri: string; source: VideoSource };
  Analyzing: { videoUri: string };
  Results: { result: SwingAnalysisResult };
};
