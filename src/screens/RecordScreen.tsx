import { useRef, useState } from 'react';
import { CameraView, useCameraPermissions, useMicrophonePermissions } from 'expo-camera';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Record'>;

const MAX_DURATION_SECONDS = 15;

export function RecordScreen({ navigation }: Props) {
  const cameraRef = useRef<CameraView>(null);
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [microphonePermission, requestMicrophonePermission] = useMicrophonePermissions();
  const [isRecording, setIsRecording] = useState(false);

  const hasPermissions = cameraPermission?.granted && microphonePermission?.granted;

  async function handleRequestPermissions() {
    await requestCameraPermission();
    await requestMicrophonePermission();
  }

  async function handleStartRecording() {
    if (!cameraRef.current || isRecording) {
      return;
    }
    setIsRecording(true);
    try {
      const video = await cameraRef.current.recordAsync({ maxDuration: MAX_DURATION_SECONDS });
      if (video) {
        navigation.navigate('Review', { videoUri: video.uri, source: 'camera' });
      }
    } finally {
      setIsRecording(false);
    }
  }

  function handleStopRecording() {
    cameraRef.current?.stopRecording();
  }

  if (!cameraPermission || !microphonePermission) {
    return <View style={styles.container} />;
  }

  if (!hasPermissions) {
    return (
      <View style={[styles.container, styles.permissionContainer]}>
        <Text style={styles.permissionText}>
          GolfSwingFix needs camera and microphone access to record your swing.
        </Text>
        <PrimaryButton label="Grant Permissions" onPress={handleRequestPermissions} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} mode="video" facing="back" />
      <View style={styles.controls}>
        <PrimaryButton
          label={isRecording ? 'Stop Recording' : 'Start Recording'}
          onPress={isRecording ? handleStopRecording : handleStartRecording}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  permissionContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  controls: {
    padding: 20,
    paddingBottom: 32,
    backgroundColor: '#000',
  },
  permissionText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    marginHorizontal: 24,
    marginBottom: 20,
  },
});
