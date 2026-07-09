import * as ImagePicker from 'expo-image-picker';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  async function handleChooseFromLibrary() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['videos'],
      allowsEditing: false,
    });

    if (result.canceled || result.assets.length === 0) {
      return;
    }

    navigation.navigate('Review', { videoUri: result.assets[0].uri, source: 'library' });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>GolfSwingFix</Text>
      <Text style={styles.subtitle}>
        Record your swing or choose one from your camera roll to get feedback on what to fix.
      </Text>

      <View style={styles.actions}>
        <PrimaryButton label="Record New Swing" onPress={() => navigation.navigate('Record')} />
        <PrimaryButton label="Choose from Camera Roll" variant="secondary" onPress={handleChooseFromLibrary} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    lineHeight: 22,
    marginBottom: 40,
  },
  actions: {
    gap: 12,
  },
});
