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
import { formatAge, isSlaBreached } from '../data/format';
import type { PendingCategoryView } from '../data/transforms';
import { usePendingActions } from '../hooks/usePendingActions';
import { colors, fonts } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'AdminPending'>;

type CategoryTheme = {
  border: string;
  headerBg: string;
  headerBorder: string;
  iconBg: string;
  idColor: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
};

const categoryThemes: Record<string, CategoryTheme> = {
  cash: {
    border: colors.emerald200,
    headerBg: colors.emerald50,
    headerBorder: colors.emerald100,
    iconBg: colors.emerald100,
    idColor: colors.emerald600,
    icon: 'cash',
  },
  mi_empty: {
    border: colors.amber200,
    headerBg: colors.amber50,
    headerBorder: colors.amber100,
    iconBg: colors.amber100,
    idColor: colors.amber600,
    icon: 'package-variant-closed',
  },
  unassigned: {
    border: colors.violet200,
    headerBg: colors.violet50,
    headerBorder: colors.violet100,
    iconBg: colors.violet100,
    idColor: colors.violet600,
    icon: 'account-plus-outline',
  },
  prior_delivery: {
    border: colors.sky200,
    headerBg: colors.sky50,
    headerBorder: colors.sky100,
    iconBg: colors.sky100,
    idColor: colors.sky600,
    icon: 'truck-delivery-outline',
  },
  kyc: {
    border: colors.rose200,
    headerBg: colors.rose50,
    headerBorder: colors.rose100,
    iconBg: colors.rose100,
    idColor: colors.rose600,
    icon: 'card-account-details-outline',
  },
};

function CategoryCard({ category }: { category: PendingCategoryView }) {
  const theme = categoryThemes[category.key] ?? categoryThemes.cash;

  return (
    <View style={[styles.categoryCard, { borderColor: theme.border }]}>
      <View
        style={[
          styles.categoryHeader,
          {
            backgroundColor: theme.headerBg,
            borderBottomColor: theme.headerBorder,
          },
        ]}
      >
        <View style={[styles.categoryIconBox, { backgroundColor: theme.iconBg }]}>
          <MaterialCommunityIcons
            name={theme.icon}
            size={16}
            color={theme.idColor}
          />
        </View>
        <View style={styles.categoryHeaderText}>
          <Text style={styles.categoryTitle}>{category.title}</Text>
          <Text style={styles.categorySubtitle}>
            {category.slaLabel} · {category.pendingLabel}
          </Text>
        </View>
      </View>

      {category.items.map((item, index) => {
        const breached = isSlaBreached(item.ageMinutes, item.slaMinutes);
        const ageLabel = formatAge(item.ageMinutes);
        const isAssign = item.action === 'assign';

        return (
          <View
            key={item.id}
            style={[
              styles.itemRow,
              index < category.items.length - 1 && styles.itemRowBorder,
            ]}
          >
            <View style={styles.itemBody}>
              <Text style={[styles.itemId, { color: theme.idColor }]}>
                {item.id}
              </Text>
              <Text style={styles.itemSummary} numberOfLines={1}>
                {item.summary}
              </Text>
              <View style={styles.ageRow}>
                {breached && (
                  <Ionicons
                    name="warning"
                    size={11}
                    color={colors.rose600}
                    style={styles.warningIcon}
                  />
                )}
                <Text
                  style={[
                    styles.itemAge,
                    breached && styles.itemAgeBreached,
                  ]}
                >
                  {ageLabel}
                  {breached ? ' ⚠' : ''}
                </Text>
              </View>
            </View>

            {isAssign ? (
              <Pressable style={styles.assignButton}>
                <Text style={styles.assignButtonText}>Assign →</Text>
              </Pressable>
            ) : (
              <Pressable style={styles.approveButton}>
                <Ionicons name="checkmark" size={12} color={colors.white} />
                <Text style={styles.approveButtonText}>Approve</Text>
              </Pressable>
            )}
          </View>
        );
      })}
    </View>
  );
}

export function AdminPendingScreen({ navigation }: Props) {
  const { categories, meta, loading } = usePendingActions();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <LinearGradient
          colors={[colors.brand, colors.brandGradientEnd]}
          style={styles.header}
        >
          <View style={styles.headerTop}>
            <Pressable onPress={() => navigation.goBack()} hitSlop={8}>
              <Ionicons name="arrow-back" size={20} color={colors.white} />
            </Pressable>
            <View style={styles.headerTitleRow}>
              <Ionicons name="flash" size={16} color="#FCD34D" />
              <Text style={styles.headerTitle}>Pending Actions</Text>
            </View>
            <Ionicons name="filter" size={20} color={colors.white} />
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryCount}>{meta?.totalItems ?? 0}</Text>
            <Text style={styles.summaryLabel}>
              items across {meta?.categoryCount ?? 0} categories
            </Text>
          </View>
          <Text style={styles.summarySub}>
            Sorted by SLA-breach risk · {meta?.hub ?? ''}
          </Text>
        </LinearGradient>

        {loading ? (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color={colors.brand} />
          </View>
        ) : (
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {categories?.map((category) => (
              <CategoryCard key={category?.key} category={category} />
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
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 20,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerTitleRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  headerTitle: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  summaryCount: {
    color: colors.white,
    fontSize: 30,
    fontWeight: '700',
    lineHeight: 34,
  },
  summaryLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    marginBottom: 4,
  },
  summarySub: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 11,
    marginTop: 2,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
    gap: 12,
  },
  categoryCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    borderBottomWidth: 1,
  },
  categoryIconBox: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryHeaderText: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.slate900,
  },
  categorySubtitle: {
    fontSize: 10,
    color: colors.slate500,
    marginTop: 1,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 12,
  },
  itemRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.slate100,
  },
  itemBody: {
    flex: 1,
    minWidth: 0,
  },
  itemId: {
    fontFamily: fonts.mono,
    fontSize: 12,
    fontWeight: '700',
  },
  itemSummary: {
    fontSize: 12,
    color: colors.slate700,
    marginTop: 1,
  },
  ageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  warningIcon: {
    marginRight: 2,
  },
  itemAge: {
    fontSize: 10,
    color: colors.slate400,
  },
  itemAgeBreached: {
    color: colors.rose600,
    fontWeight: '700',
  },
  approveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.brand,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  approveButtonText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '700',
  },
  assignButton: {
    backgroundColor: colors.violet100,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  assignButtonText: {
    color: colors.violet700,
    fontSize: 10,
    fontWeight: '700',
  },
});
