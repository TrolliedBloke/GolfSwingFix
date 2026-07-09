import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { PhaseFeedbackCard } from '../components/PhaseFeedbackCard';
import { PrimaryButton } from '../components/PrimaryButton';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Results'>;

export function ResultsScreen({ route, navigation }: Props) {
  const { result } = route.params;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Your Swing Breakdown</Text>
        <Text style={styles.summary}>{result.summary}</Text>

        {result.phases.map((feedback) => (
          <PhaseFeedbackCard key={feedback.phase} feedback={feedback} />
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton label="Analyze Another Swing" onPress={() => navigation.popToTop()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  summary: {
    fontSize: 15,
    color: '#555',
    lineHeight: 21,
    marginBottom: 24,
  },
  footer: {
    padding: 20,
    paddingBottom: 32,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#e0e0e0',
  },
});
