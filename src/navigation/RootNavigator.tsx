import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AnalyzingScreen } from '../screens/AnalyzingScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { RecordScreen } from '../screens/RecordScreen';
import { ResultsScreen } from '../screens/ResultsScreen';
import { ReviewScreen } from '../screens/ReviewScreen';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'GolfSwingFix' }} />
      <Stack.Screen name="Record" component={RecordScreen} options={{ title: 'Record Swing' }} />
      <Stack.Screen name="Review" component={ReviewScreen} options={{ title: 'Review Swing' }} />
      <Stack.Screen
        name="Analyzing"
        component={AnalyzingScreen}
        options={{ title: 'Analyzing', headerBackVisible: false, gestureEnabled: false }}
      />
      <Stack.Screen
        name="Results"
        component={ResultsScreen}
        options={{ title: 'Results', headerBackVisible: false, gestureEnabled: false }}
      />
    </Stack.Navigator>
  );
}
