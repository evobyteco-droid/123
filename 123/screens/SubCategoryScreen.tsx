import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  FadeIn,
  FadeInUp,
  FadeInRight,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Ionicons, FontAwesome5, MaterialIcons, Feather } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { categories } from '../data/categories';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';
import type { RouteProp } from '@react-navigation/native';

const { width } = Dimensions.get('window');
const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface SubCategoryScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamList, 'SubCategory'>;
  route: RouteProp<RootStackParamList, 'SubCategory'>;
}

// Mock data for sub-category items
const generateItems = (subCategoryId: string, categoryId: string) => {
  const prefixes: Record<string, string> = {
    'moc-2024': 'MOC Test',
    'moc-2023': 'MOC Archive',
    'moc-2022': 'MOC Classic',
    'speed-tests': 'Speed Test',
    'legal': 'Legal Sectional',
    'english': 'English Sectional',
    'gk': 'GK Sectional',
    'logical': 'Logical Sectional',
    'quant': 'Quant Sectional',
    'mag-2024': 'Magazine',
    'mag-2023': 'Archive Magazine',
    'mag-2022': 'Classic Magazine',
    'special-editions': 'Special Edition',
    'constitution': 'Constitution Test',
    'contracts': 'Contracts Test',
    'torts': 'Torts Test',
    'criminal': 'Criminal Law Test',
    'vocabulary': 'Vocabulary Test',
    'pyqs': 'PYQ Paper',
    'legal-glossary': 'Glossary',
    'gk-compendium': 'GK Compendium',
    'formula-sheets': 'Formula Sheet',
    'live-recordings': 'Live Class',
    'concept-videos': 'Concept Video',
    'marathons': 'Marathon Session',
    'doubt-sessions': 'Doubt Session',
  };

  const prefix = prefixes[subCategoryId] || 'Item';
  
  return Array.from({ length: 12 }, (_, i) => ({
    id: `${subCategoryId}-${i}`,
    title: `${prefix} ${i + 1}`,
    subtitle: i % 3 === 0 ? 'Featured' : i % 2 === 0 ? 'Popular' : 'New',
    duration: `${15 + (i % 5) * 5} min`,
    questions: 20 + (i % 4) * 10,
    completed: i < 3,
    bookmarked: i % 4 === 0,
  }));
};

export default function SubCategoryScreen({ navigation, route }: SubCategoryScreenProps) {
  const { categoryId, subCategoryId, subCategoryName, categoryName } = route.params;
  const { isDark, colors } = useTheme();

  const category = categories.find(c => c.id === categoryId);
  const subCategory = category?.subCategories.find(s => s.id === subCategoryId);
  const items = generateItems(subCategoryId, categoryId);

  const getCategoryIcon = (iconName: string, size: number = 24) => {
    const iconColor = isDark ? colors.primary : colors.accent;
    
    switch (iconName) {
      case 'clipboard-list':
        return <FontAwesome5 name="clipboard-list" size={size} color={iconColor} />;
      case 'layers':
        return <Ionicons name="layers" size={size} color={iconColor} />;
      case 'book-open':
        return <Feather name="book-open" size={size} color={iconColor} />;
      case 'target':
        return <Feather name="target" size={size} color={iconColor} />;
      case 'folder-open':
        return <FontAwesome5 name="folder-open" size={size} color={iconColor} />;
      case 'video':
        return <FontAwesome5 name="video" size={size} color={iconColor} />;
      default:
        return <Ionicons name="document-text" size={size} color={iconColor} />;
    }
  };

  const renderItem = (item: typeof items[0], index: number) => {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    const getBadgeColor = () => {
      switch (item.subtitle) {
        case 'Featured': return '#ef4444';
        case 'Popular': return '#f59e0b';
        case 'New': return '#10b981';
        default: return colors.primary;
      }
    };

    return (
      <AnimatedTouchable
        key={item.id}
        entering={FadeInUp.delay(index * 60).duration(400)}
        style={[
          styles.itemCard,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            shadowColor: colors.shadow,
          },
          animatedStyle,
        ]}
        onPressIn={() => { scale.value = withSpring(0.97, { damping: 15 }); }}
        onPressOut={() => { scale.value = withSpring(1, { damping: 15 }); }}
      >
        <View style={styles.itemHeader}>
          <View style={[styles.badge, { backgroundColor: getBadgeColor() }]}>
            <Text style={styles.badgeText}>{item.subtitle}</Text>
          </View>
          <View style={styles.actions}>
            {item.completed && (
              <View style={[styles.completedBadge, { backgroundColor: '#10b981' }]}>
                <Ionicons name="checkmark" size={12} color="#fff" />
              </View>
            )}
            <TouchableOpacity style={styles.bookmarkButton}>
              <Ionicons
                name={item.bookmarked ? 'bookmark' : 'bookmark-outline'}
                size={20}
                color={item.bookmarked ? colors.primary : colors.textSecondary}
              />
            </TouchableOpacity>
          </View>
        </View>

        <Text style={[styles.itemTitle, { color: colors.text }]}>{item.title}</Text>

        <View style={styles.itemMeta}>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={16} color={colors.textSecondary} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>{item.duration}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="help-circle-outline" size={16} color={colors.textSecondary} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>{item.questions} Qs</Text>
          </View>
        </View>

        <TouchableOpacity style={[styles.startButton, { backgroundColor: isDark ? 'rgba(251, 191, 36, 0.15)' : 'rgba(245, 158, 11, 0.1)' }]}>
          <Text style={[styles.startButtonText, { color: colors.primary }]}>
            {item.completed ? 'Retake' : 'Start'}
          </Text>
          <Ionicons name="play-circle" size={18} color={colors.primary} />
        </TouchableOpacity>
      </AnimatedTouchable>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <Animated.View entering={FadeIn.duration(400)} style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={[styles.backButton, { backgroundColor: colors.surface }]}
        >
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: colors.text }]} numberOfLines={1}>
            {subCategoryName}
          </Text>
          <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
            {categoryName}
          </Text>
        </View>
        <TouchableOpacity style={[styles.moreButton, { backgroundColor: colors.surface }]}>
          <Ionicons name="ellipsis-horizontal" size={24} color={colors.text} />
        </TouchableOpacity>
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Info Card */}
        <Animated.View
          entering={FadeInUp.duration(500)}
          style={[styles.infoCard, { backgroundColor: colors.surface }]
        }>
          <View style={styles.infoHeader}>
            <View style={[styles.infoIconContainer, { backgroundColor: isDark ? 'rgba(251, 191, 36, 0.15)' : 'rgba(245, 158, 11, 0.1)' }]}>
              {getCategoryIcon(category?.icon || 'document-text', 28)}
            </View>
            <View style={styles.infoContent}>
              <Text style={[styles.infoTitle, { color: colors.text }]}>{subCategoryName}</Text>
              <Text style={[styles.infoDescription, { color: colors.textSecondary }]}>
                {subCategory?.description}
              </Text>
            </View>
          </View>
          <View style={[styles.infoDivider, { backgroundColor: colors.border }]} />
          <View style={styles.infoStats}>
            <View style={styles.infoStat}>
              <Text style={[styles.infoStatValue, { color: colors.primary }]}>{subCategory?.itemCount}</Text>
              <Text style={[styles.infoStatLabel, { color: colors.textSecondary }]}>Total Items</Text>
            </View>
            <View style={[styles.infoStatDivider, { backgroundColor: colors.border }]} />
            <View style={styles.infoStat}>
              <Text style={[styles.infoStatValue, { color: colors.primary }]}>3</Text>
              <Text style={[styles.infoStatLabel, { color: colors.textSecondary }]}>Completed</Text>
            </View>
            <View style={[styles.infoStatDivider, { backgroundColor: colors.border }]} />
            <View style={styles.infoStat}>
              <Text style={[styles.infoStatValue, { color: colors.primary }]}>25%</Text>
              <Text style={[styles.infoStatLabel, { color: colors.textSecondary }]}>Progress</Text>
            </View>
          </View>
        </Animated.View>

        {/* Progress Bar */}
        <Animated.View entering={FadeInUp.delay(100).duration(500)} style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <Text style={[styles.progressTitle, { color: colors.text }]}>Your Progress</Text>
            <Text style={[styles.progressValue, { color: colors.primary }]}>3/12 Completed</Text>
          </View>
          <View style={[styles.progressBar, { backgroundColor: colors.surface }]}>
            <View style={[styles.progressFill, { width: '25%', backgroundColor: colors.primary }]} />
          </View>
        </Animated.View>

        {/* Items Grid */}
        <View style={styles.itemsSection}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Available Items</Text>
            <TouchableOpacity style={styles.sortButton}>
              <Ionicons name="funnel-outline" size={18} color={colors.textSecondary} />
              <Text style={[styles.sortText, { color: colors.textSecondary }]}>Filter</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.itemsGrid}>
            {items.map((item, index) => (
              <View key={item.id} style={styles.itemWrapper}>
                {renderItem(item, index)}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  moreButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'Inter-Bold',
  },
  headerSubtitle: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    marginTop: 2,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  infoCard: {
    marginHorizontal: 20,
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  infoIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
    marginBottom: 6,
  },
  infoDescription: {
    fontSize: 13,
    fontFamily: 'Inter-Regular',
    lineHeight: 20,
  },
  infoDivider: {
    height: 1,
    marginVertical: 16,
  },
  infoStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  infoStat: {
    alignItems: 'center',
  },
  infoStatValue: {
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
  },
  infoStatLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    marginTop: 2,
  },
  infoStatDivider: {
    width: 1,
    height: 30,
  },
  progressSection: {
    marginHorizontal: 20,
    marginTop: 24,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  progressTitle: {
    fontSize: 15,
    fontWeight: '600',
    fontFamily: 'Inter-SemiBold',
  },
  progressValue: {
    fontSize: 13,
    fontWeight: '600',
    fontFamily: 'Inter-SemiBold',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  itemsSection: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'Inter-Bold',
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sortText: {
    fontSize: 13,
    fontFamily: 'Inter-Medium',
  },
  itemsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  itemWrapper: {
    width: (width - 52) / 2,
  },
  itemCard: {
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  completedBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookmarkButton: {
    padding: 2,
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '700',
    fontFamily: 'Inter-Bold',
    marginBottom: 8,
  },
  itemMeta: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 11,
    fontFamily: 'Inter-Regular',
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 12,
    gap: 6,
  },
  startButtonText: {
    fontSize: 13,
    fontWeight: '600',
    fontFamily: 'Inter-SemiBold',
  },
});