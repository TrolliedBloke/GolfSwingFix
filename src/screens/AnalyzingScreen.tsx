import { useEffect } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { analyzeSwing } from '../services/analysisService';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Analyzing'>;

export function AnalyzingScreen({ route, navigation }: Props) {
  const { videoUri } = route.params;

  useEffect(() => {
    let cancelled = false;

    analyzeSwing(videoUri).then((result) => {
      if (!cancelled) {
        navigation.replace('Results', { result });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [videoUri, navigation]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#1B5E20" />
      <Text style={styles.text}>Analyzing your swing...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  text: {
    fontSize: 16,
    color: '#555',
  },
});
