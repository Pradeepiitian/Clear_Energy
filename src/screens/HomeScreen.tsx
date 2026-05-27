import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { colors } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const screens: {
  route: keyof RootStackParamList;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
}[] = [
  {
    route: 'AdminPending',
    title: 'Admin · Pending Actions',
    subtitle: 'Approve cash, MI empty, assign orders',
    icon: 'flash',
  },
  {
    route: 'CustomerOrders',
    title: 'Customer · My Orders',
    subtitle: 'Track deliveries and history',
    icon: 'flame',
  },
  {
    route: 'DriverTrip',
    title: 'Driver · Today\'s Route',
    subtitle: '5 stops · ETA and stop list',
    icon: 'navigate',
  },
];

export function HomeScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Image
          source={require('../../assets/clear_energy_logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.heading}>Clear Energy</Text>
        <Text style={styles.subheading}>3-app take-home demo · mocked data</Text>

        <View style={styles.list}>
          {screens.map((screen) => (
            <Pressable
              key={screen.route}
              style={({ pressed }) => [
                styles.card,
                pressed && styles.cardPressed,
              ]}
              onPress={() => navigation.navigate(screen.route)}
            >
              <View style={styles.cardIcon}>
                <Ionicons name={screen.icon} size={22} color={colors.brand} />
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>{screen.title}</Text>
                <Text style={styles.cardSubtitle}>{screen.subtitle}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.slate400} />
            </Pressable>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.slate900,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  logo: {
    width: 120,
    height: 120,
    alignSelf: 'center',
  },
  heading: {
    color: colors.white,
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 12,
  },
  subheading: {
    color: colors.slate400,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 28,
  },
  list: {
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    gap: 12,
  },
  cardPressed: {
    opacity: 0.92,
  },
  cardIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.emerald100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBody: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.slate900,
  },
  cardSubtitle: {
    fontSize: 12,
    color: colors.slate500,
    marginTop: 2,
  },
});
