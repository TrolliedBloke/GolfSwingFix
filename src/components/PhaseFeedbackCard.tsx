import { StyleSheet, Text, View } from 'react-native';
import { PhaseFeedback } from '../types/analysis';

interface PhaseFeedbackCardProps {
  feedback: PhaseFeedback;
}

export function PhaseFeedbackCard({ feedback }: PhaseFeedbackCardProps) {
  const isGood = feedback.rating === 'good';

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.label}>{feedback.label}</Text>
        <View style={[styles.badge, isGood ? styles.badgeGood : styles.badgeNeedsWork]}>
          <Text style={styles.badgeText}>{isGood ? 'Good' : 'Needs Work'}</Text>
        </View>
      </View>
      <Text style={styles.note}>{feedback.note}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  badge: {
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  badgeGood: {
    backgroundColor: '#DCEFDC',
  },
  badgeNeedsWork: {
    backgroundColor: '#FCE4E4',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  note: {
    fontSize: 14,
    color: '#444',
    lineHeight: 20,
  },
});
