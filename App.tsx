import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import type { RootStackParamList } from './src/navigation/types';
import { HomeScreen } from './src/screens/HomeScreen';
import { AdminPendingScreen } from './src/screens/AdminPendingScreen';
import { CustomerOrdersScreen } from './src/screens/CustomerOrdersScreen';
import { DriverTripScreen } from './src/screens/DriverTripScreen';
import { colors } from './src/theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.slate50 },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="AdminPending" component={AdminPendingScreen} />
        <Stack.Screen name="CustomerOrders" component={CustomerOrdersScreen} />
        <Stack.Screen name="DriverTrip" component={DriverTripScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
