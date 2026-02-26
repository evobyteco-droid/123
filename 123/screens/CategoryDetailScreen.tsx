import React, { useState } from 'react';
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
  Layout,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { categories } from '../data/categories';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';
import type { RouteProp } from '@react-navigation/native';

const { width } = Dimensions.get('window');
const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface CategoryDetailScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamList, 'CategoryDetail'>;
  route: RouteProp<RootStackParamList, 'CategoryDetail'>;
}

export default function CategoryDetailScreen({ navigation, route }: CategoryDetailScreenProps) {
  const { categoryId, categoryName, categoryIcon } = route.params;
  const { isDark, colors } = useTheme();
  const [selectedFilter, setSelectedFilter] = useState('all');

  const category = categories.find(c => c.id === categoryId);
  const filters = ['all', 'new', 'popular', 'completed'];

  const getIcon = (iconName: string, size: number = 24) => {
    const iconColor = isDark ? colors.primary : colors.accent;
    
    switch (iconName) {
      case 'clipboard-list':
        return <FontAwesome5 name="clipboard-list" size={size} color={iconColor} />;
      case 'layers':
        return <Ionicons name="layers" size={size} color={iconColor} />;
      case 'book-open':
        return <Ionicons name="book-outline" size={size} color={iconColor} />;
      case 'target':
        return <Ionicons name="scan-circle-outline" size={size} color={iconColor} />;
      case 'folder-open':
        return <FontAwesome5 name="folder-open" size={size} color={iconColor} />;
      case 'video':
        return <FontAwesome5 name="video" size={size} color={iconColor} />;
      default:
        return <Ionicons name="document-text-outline" size={size} color={iconColor} />;
    }
  };

  const renderSubCategoryCard = (sub: typeof category.subCategories[0], index: number) => {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    return (
      <AnimatedTouchable
        key={sub.id}
        entering={FadeInUp.delay(index * 80).duration(500)}
        layout={Layout.springify()}
        style={[
          styles.subCategoryCard,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            shadowColor: colors.shadow,
          },
          animatedStyle,
        ]}
        onPress={() => navigation.navigate('SubCategory', {
          categoryId,
          subCategoryId: sub.id,
          subCategoryName: sub.name,
          categoryName,
        })}
        onPressIn={() => { scale.value = withSpring(0.96, { damping: 15 }); }}
        onPressOut={() => { scale.value = withSpring(1, { damping: 15 }); }}
      >
        <View style={styles.cardHeader}>
          <View style={[styles.cardIconContainer, { backgroundColor: isDark ? 'rgba(251, 191, 36, 0.15)' : 'rgba(245, 158, 11, 0.1)' }]}>
            {getIcon(categoryIcon, 22)}
          </View>
          <View style={styles.progressBadge}>
            <Text style={styles.progressText}>NEW</Text>
          </View>
        </View>

        <Text style={[styles.cardTitle, { color: colors.text }]}>{sub.name}</Text>
        <Text style={[styles.cardDescription, { color: colors.textSecondary }]}>
          {sub.description}
        </Text>

        <View style={styles.cardFooter}>
          <View style={styles.itemCount}>
            <Ionicons name="document-text" size={14} color={colors.primary} />
            <Text style={[styles.itemCountText, { color: colors.textSecondary }]}>
              {sub.itemCount} items
            </Text>
          </View>
          <View style={[styles.arrowButton, { backgroundColor: isDark ? 'rgba(251, 191, 36, 0.2)' : 'rgba(245, 158, 11, 0.15)' }]}>
            <Ionicons name="arrow-forward" size={18} color={colors.primary} />
          </View>
        </View>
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
        <Text style={[styles.headerTitle, { color: colors.text }]}>{categoryName}</Text>
        <TouchableOpacity style={[styles.moreButton, { backgroundColor: colors.surface }]}>
          <Ionicons name="ellipsis-horizontal" size={24} color={colors.text} />
        </TouchableOpacity>
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Section */}
        <Animated.View
          entering={FadeInUp.duration(600)}
          style={[styles.heroSection, { backgroundColor: colors.surface }]}
        >
          <View style={[styles.heroIconContainer, { backgroundColor: isDark ? 'rgba(251, 191, 36, 0.2)' : 'rgba(245, 158, 11, 0.15)' }]}>
            {getIcon(categoryIcon, 40)}
          </View>
          <Text style={[styles.heroTitle, { color: colors.text }]}>{categoryName}</Text>
          <Text style={[styles.heroDescription, { color: colors.textSecondary }]}>
            {category?.description}
          </Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: colors.primary }]}>{category?.subCategories.length}</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Categories</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: colors.primary }]}>
                {category?.subCategories.reduce((acc, sub) => acc + sub.itemCount, 0)}
              </Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Total Items</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: colors.primary }]}>100+</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Students</Text>
            </View>
          </View>
        </Animated.View>

        {/* Filters */}
        <Animated.View entering={FadeInRight.delay(200).duration(500)} style={styles.filtersContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersScroll}
          >
            {filters.map((filter, index) => (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.filterChip,
                  {
                    backgroundColor: selectedFilter === filter ? colors.primary : colors.surface,
                    borderColor: colors.border,
                  },
                ]}
                onPress={() => setSelectedFilter(filter)}
              >
                <Text
                  style={[
                    styles.filterText,
                    { color: selectedFilter === filter ? '#0a0a0a' : colors.text },
                  ]}
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Sub Categories Grid */}
        <View style={styles.gridContainer}>
          <View style={styles.gridRow}>
            {category?.subCategories.map((sub, index) => (
              <View key={sub.id} style={styles.gridItem}>
                {renderSubCategoryCard(sub, index)}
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
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'Inter-Bold',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  heroSection: {
    marginHorizontal: 20,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  heroIconContainer: {
    width: 90,
    height: 90,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
    marginBottom: 8,
  },
  heroDescription: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-evenly',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(150, 150, 150, 0.2)',
  },
  filtersContainer: {
    marginTop: 24,
    marginBottom: 8,
  },
  filtersScroll: {
    paddingHorizontal: 20,
    gap: 10,
  },
  filterChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'Inter-SemiBold',
  },
  gridContainer: {
    paddingHorizontal: 20,
    marginTop: 16,
  },
  gridRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gridItem: {
    width: (width - 52) / 2,
  },
  subCategoryCard: {
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  cardIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressBadge: {
    backgroundColor: '#10b981',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  progressText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    fontFamily: 'Inter-Bold',
    marginBottom: 6,
  },
  cardDescription: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    marginBottom: 12,
    lineHeight: 18,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemCount: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  itemCountText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
  },
  arrowButton: {
    width: 32,
    height: 32,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});