import { useVideoPlayer, VideoView } from 'expo-video';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, View } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Review'>;

export function ReviewScreen({ route, navigation }: Props) {
  const { videoUri } = route.params;
  const player = useVideoPlayer(videoUri, (player) => {
    player.loop = true;
    player.play();
  });

  return (
    <View style={styles.container}>
      <VideoView style={styles.video} player={player} contentFit="contain" />
      <View style={styles.controls}>
        <PrimaryButton label="Analyze This Swing" onPress={() => navigation.navigate('Analyzing', { videoUri })} />
        <PrimaryButton label="Choose a Different Video" variant="secondary" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  video: {
    flex: 1,
  },
  controls: {
    padding: 20,
    paddingBottom: 32,
    gap: 12,
    backgroundColor: '#000',
  },
});
