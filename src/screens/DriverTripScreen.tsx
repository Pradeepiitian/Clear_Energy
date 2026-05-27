import { useEffect, useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Path } from 'react-native-svg';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import type { TripStopView } from '../data/transforms';
import { useTrips } from '../hooks/useTrips';
import { colors, fonts } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'DriverTrip'>;

function PulseDot() {
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(scale, {
            toValue: 1.3,
            duration: 750,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0.6,
            duration: 750,
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(scale, {
            toValue: 1,
            duration: 750,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 1,
            duration: 750,
            useNativeDriver: true,
          }),
        ]),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [opacity, scale]);

  return (
    <Animated.View
      style={[
        styles.pulseDot,
        { transform: [{ scale }], opacity },
      ]}
    />
  );
}

function RouteMap({ etaMinutes }: { etaMinutes: number }) {
  return (
    <View style={styles.mapWrap}>
      <LinearGradient
        colors={[colors.emerald50, colors.sky50, '#FFFBEB']}
        style={StyleSheet.absoluteFill}
      />
      <Svg width="100%" height="100%" viewBox="0 0 390 256" preserveAspectRatio="xMidYMid slice">
        <Path
          d="M40 200 Q 130 180 180 140 T 280 90 T 350 50"
          stroke={colors.brand}
          strokeWidth={3}
          fill="none"
          strokeDasharray="6 4"
        />
        <Circle cx={40} cy={200} r={8} fill={colors.greenPulse} stroke={colors.white} strokeWidth={3} />
        <Circle cx={180} cy={140} r={6} fill={colors.brand} />
        <Circle cx={280} cy={90} r={6} fill={colors.brand} />
        <Circle cx={350} cy={50} r={8} fill={colors.brand} stroke={colors.white} strokeWidth={3} />
      </Svg>

      <View style={styles.truckMarker}>
        <View style={styles.truckBubble}>
          <MaterialCommunityIcons name="truck" size={20} color={colors.white} />
        </View>
      </View>

      <View style={styles.etaBadge}>
        <PulseDot />
        <Text style={styles.etaText}>
          ETA next stop ·{' '}
          <Text style={styles.etaHighlight}>{etaMinutes} min</Text>
        </Text>
      </View>

      <Pressable style={styles.navButton}>
        <Ionicons name="navigate" size={20} color={colors.brand} />
      </Pressable>
    </View>
  );
}

function StopCard({ stop }: { stop: TripStopView }) {
  const isDone = stop.status === 'done';
  const isActive = stop.status === 'active';

  return (
    <Pressable
      style={[styles.stopCard, isActive && styles.stopCardActive]}
    >
      {isDone ? (
        <View style={[styles.stopBadge, styles.stopBadgeDone]}>
          <Ionicons name="checkmark" size={16} color={colors.brandDark} />
        </View>
      ) : (
        <View
          style={[
            styles.stopBadge,
            isActive ? styles.stopBadgeActive : styles.stopBadgePending,
          ]}
        >
          <Text
            style={[
              styles.stopNumber,
              isActive && styles.stopNumberActive,
            ]}
          >
            {stop.seq}
          </Text>
        </View>
      )}

      <View style={styles.stopBody}>
        <Text
          style={[
            styles.stopOrderId,
            isActive && styles.stopOrderIdActive,
          ]}
        >
          {stop.orderId}
        </Text>
        <Text style={styles.stopCustomer}>
          {stop.customerName} · {stop.sku}
        </Text>
        <Text style={styles.stopAddress}>{stop.address}</Text>
      </View>

      {isActive && (
        <View style={styles.openButton}>
          <Text style={styles.openButtonText}>Open</Text>
        </View>
      )}
    </Pressable>
  );
}

export function DriverTripScreen({ navigation }: Props) {
  const { stops, meta, loading } = useTrips();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={8}>
            <Ionicons name="arrow-back" size={24} color={colors.slate700} />
          </Pressable>
          <Text style={styles.headerTitle}>Today&apos;s route</Text>
          <View style={styles.stopsChip}>
            <Text style={styles.stopsChipText}>
              {meta?.stopCount ?? 0} stops
            </Text>
          </View>
        </View>

        <RouteMap etaMinutes={meta?.etaMinutes ?? 8} />

        {loading ? (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color={colors.brand} />
          </View>
        ) : (
          <ScrollView
            style={styles.stopsList}
            contentContainerStyle={styles.stopsContent}
            showsVerticalScrollIndicator={false}
          >
            {stops?.map((stop) => (
              <StopCard key={stop?.orderId} stop={stop} />
            ))}
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.slate50,
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
    gap: 12,
  },
  headerTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: colors.slate900,
  },
  stopsChip: {
    backgroundColor: colors.emerald100,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  stopsChipText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.brandDark,
  },
  mapWrap: {
    height: 256,
    position: 'relative',
    overflow: 'hidden',
  },
  truckMarker: {
    position: 'absolute',
    left: '40%',
    top: '35%',
  },
  truckBubble: {
    backgroundColor: colors.brand,
    borderRadius: 999,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  etaBadge: {
    position: 'absolute',
    top: 12,
    alignSelf: 'center',
    left: '15%',
    right: '15%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.white,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.greenPulse,
  },
  etaText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.slate900,
  },
  etaHighlight: {
    color: colors.brand,
  },
  navButton: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stopsList: {
    flex: 1,
  },
  stopsContent: {
    padding: 16,
    gap: 8,
    paddingBottom: 32,
  },
  stopCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 12,
    gap: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  stopCardActive: {
    borderColor: colors.brand,
  },
  stopBadge: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stopBadgeDone: {
    backgroundColor: colors.emerald100,
  },
  stopBadgeActive: {
    backgroundColor: colors.brand,
  },
  stopBadgePending: {
    backgroundColor: colors.slate100,
  },
  stopNumber: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.slate700,
  },
  stopNumberActive: {
    color: colors.white,
  },
  stopBody: {
    flex: 1,
  },
  stopOrderId: {
    fontFamily: fonts.mono,
    fontSize: 12,
    fontWeight: '700',
    color: colors.slate500,
  },
  stopOrderIdActive: {
    color: colors.brand,
  },
  stopCustomer: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.slate900,
    marginTop: 1,
  },
  stopAddress: {
    fontSize: 11,
    color: colors.slate500,
    marginTop: 1,
  },
  openButton: {
    backgroundColor: colors.brand,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  openButtonText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
});
