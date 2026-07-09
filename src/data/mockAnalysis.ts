import { SwingAnalysisResult, SwingPhase } from '../types/analysis';

export const mockAnalysisResult: SwingAnalysisResult = {
  summary:
    'Solid overall tempo. Your main opportunity is hip rotation through impact and maintaining spine angle in the downswing.',
  phases: [
    {
      phase: SwingPhase.Address,
      label: 'Address',
      note: 'Balanced setup with good posture and ball position.',
      rating: 'good',
    },
    {
      phase: SwingPhase.Backswing,
      label: 'Backswing',
      note: 'Slight over-rotation of the shoulders relative to the hips, opening the clubface.',
      rating: 'needsWork',
    },
    {
      phase: SwingPhase.Top,
      label: 'Top of Swing',
      note: 'Good width maintained; wrist hinge is well timed.',
      rating: 'good',
    },
    {
      phase: SwingPhase.Downswing,
      label: 'Downswing',
      note: 'Spine angle rises early, pulling you out of posture before impact.',
      rating: 'needsWork',
    },
    {
      phase: SwingPhase.Impact,
      label: 'Impact',
      note: 'Hips are under-rotated, leaving the clubface open at contact.',
      rating: 'needsWork',
    },
    {
      phase: SwingPhase.FollowThrough,
      label: 'Follow-Through',
      note: 'Full finish with good balance held on the front foot.',
      rating: 'good',
    },
  ],
};
