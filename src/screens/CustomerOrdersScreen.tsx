import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import {
  filterChips,
  type FilterChip,
  type OrderView,
} from '../data/transforms';
import { useOrders } from '../hooks/useOrders';
import { colors } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'CustomerOrders'>;

function statusColor(status: OrderView['status']): string {
  if (
    status === 'out_for_delivery' ||
    status === 'placed' ||
    status === 'assigned'
  ) {
    return colors.emerald600;
  }
  if (status === 'cancelled') {
    return colors.rose600;
  }
  return colors.slate600;
}

function OrderCard({ order }: { order: OrderView }) {
  return (
    <View style={styles.orderCard}>
      <LinearGradient
        colors={[colors.orange100, colors.red100]}
        style={styles.cylinderBox}
      >
        <MaterialCommunityIcons
          name="gas-cylinder"
          size={24}
          color={colors.orange600}
        />
      </LinearGradient>

      <View style={styles.orderBody}>
        <Text style={styles.orderId}>{order.id}</Text>
        <Text style={styles.productName}>{order.productName}</Text>
        <Text
          style={[
            styles.statusLabel,
            { color: statusColor(order.status) },
          ]}
        >
          {order.statusLabel}
        </Text>
      </View>

      <Text style={styles.dateLabel}>{order.dateLabel}</Text>
    </View>
  );
}

export function CustomerOrdersScreen(_props: Props) {
  const [filter, setFilter] = useState<FilterChip>('all');
  const { orders, loading } = useOrders();

  const filteredOrders = useMemo(() => {
    if (filter === 'all') {
      return orders;
    }
    return orders?.filter((o) => o?.filter === filter) ?? [];
  }, [filter, orders]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Orders</Text>
          <Ionicons name="search" size={20} color={colors.slate700} />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chipsScroll}
          contentContainerStyle={styles.chipsRow}
        >
          {filterChips.map((chip) => {
            const selected = filter === chip.key;
            return (
              <Pressable
                key={chip.key}
                onPress={() => setFilter(chip.key)}
                style={[styles.chip, selected && styles.chipSelected]}
              >
                <Text
                  style={[
                    styles.chipText,
                    selected && styles.chipTextSelected,
                  ]}
                >
                  {chip.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {loading ? (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color={colors.brand} />
          </View>
        ) : (
          <ScrollView
            style={styles.list}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          >
            {filteredOrders?.map((order) => (
              <OrderCard key={order?.id} order={order} />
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
    borderBottomWidth: 1,
    borderBottomColor: colors.slate100,
  },
  headerTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: colors.slate900,
  },
  chipsScroll: {
    backgroundColor: colors.white,
    maxHeight: 52,
  },
  chipsRow: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 8,
    flexDirection: 'row',
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: colors.slate100,
  },
  chipSelected: {
    backgroundColor: colors.brand,
  },
  chipText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.slate600,
  },
  chipTextSelected: {
    color: colors.white,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: 16,
    gap: 12,
    paddingBottom: 32,
  },
  orderCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    gap: 12,
  },
  cylinderBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderBody: {
    flex: 1,
  },
  orderId: {
    fontSize: 12,
    color: colors.slate500,
  },
  productName: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.slate900,
    marginTop: 2,
  },
  statusLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  dateLabel: {
    fontSize: 12,
    color: colors.slate400,
  },
});
