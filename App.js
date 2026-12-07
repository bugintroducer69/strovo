import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NavigationContainer } from '@react-navigation/native'
import HomeScreen from './HomeScreen'
import TripScreen from './TripScreen'
import GoScreen from './GoScreen'

export default function App() {
  const Stack = createNativeStackNavigator();

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Home'>
        <Stack.Screen name='Home' component={HomeScreen} />
        <Stack.Screen name='Trip' component={TripScreen} />
        <Stack.Screen name='Move' component={GoScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
