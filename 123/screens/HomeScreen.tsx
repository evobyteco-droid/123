import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Dimensions,
  TouchableOpacity,
  Image,
  ScrollView,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
  Extrapolate,
  FadeIn,
  FadeInUp,
  FadeInDown,
  Layout,
  FadeInRight,
} from 'react-native-reanimated';
import { Ionicons, FontAwesome5, MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { categories, whatsNewItems } from '../data/categories';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.85;
const CARD_MARGIN = 12;

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface HomeScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
}

interface ExpandedCategories {
  [key: string]: boolean;
}

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const { isDark, toggleTheme, colors } = useTheme();
  const [expandedCategories, setExpandedCategories] = useState<ExpandedCategories>({});
  const scrollY = useSharedValue(0);

  const toggleCategory = useCallback((categoryId: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  }, []);

  const headerStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      scrollY.value,
      [0, 100],
      [0, 1],
      Extrapolate.CLAMP
    ),
    transform: [{
      translateY: interpolate(
        scrollY.value,
        [0, 100],
        [-20, 0],
        Extrapolate.CLAMP
      ),
    }],
  }));

  const renderWhatsNewItem = ({ item, index }: { item: typeof whatsNewItems[0]; index: number }) => (
    <Animated.View
      entering={FadeInRight.delay(index * 100).duration(500)}
      style={[styles.whatsNewCard, { backgroundColor: colors.card }]}
    >
      <Image source={{ uri: item.image }} style={styles.whatsNewImage} />
      <View style={styles.whatsNewOverlay}>
        <View style={styles.whatsNewBadge}>
          <Text style={styles.whatsNewBadgeText}>NEW</Text>
        </View>
        <View style={styles.whatsNewContent}>
          <Text style={styles.whatsNewTitle}>{item.title}</Text>
          <Text style={styles.whatsNewDate}>{item.date}</Text>
        </View>
      </View>
    </Animated.View>
  );

  const getIcon = (iconName: string, size: number = 24) => {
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

  const renderCategoryCard = ({ item, index }: { item: typeof categories[0]; index: number }) => {
    const isExpanded = expandedCategories[item.id];
    const scale = useSharedValue(1);

    const cardAnimatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    const onPressIn = () => {
      scale.value = withSpring(0.97, { damping: 15 });
    };

    const onPressOut = () => {
      scale.value = withSpring(1, { damping: 15 });
    };

    return (
      <Animated.View
        entering={FadeInUp.delay(index * 100).duration(600)}
        layout={Layout.springify()}
      >
        <AnimatedTouchable
          style={[
            styles.categoryCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              shadowColor: colors.shadow,
            },
            cardAnimatedStyle,
          ]}
          onPress={() => toggleCategory(item.id)}
          onPressIn={onPressIn}
          onPressOut={onPressOut}
          activeOpacity={0.9}
        >
          <View style={styles.categoryHeader}>
            <View style={[styles.iconContainer, { backgroundColor: isDark ? 'rgba(251, 191, 36, 0.15)' : 'rgba(245, 158, 11, 0.1)' }]}>
              {getIcon(item.icon, 28)}
            </View>
            <View style={styles.categoryInfo}>
              <Text style={[styles.categoryName, { color: colors.text }]}>{item.name}</Text>
              <Text style={[styles.categoryDesc, { color: colors.textSecondary }]}>{item.description}</Text>
            </View>
            <Animated.View style={{
              transform: [{
                rotate: isExpanded ? '180deg' : '0deg',
              }],
            }}>
              <Ionicons name="chevron-down" size={24} color={colors.textSecondary} />
            </Animated.View>
          </View>

          {isExpanded && (
            <Animated.View entering={FadeIn.duration(300)} style={styles.subCategoriesContainer}>
              {item.subCategories.map((sub, subIndex) => (
                <TouchableOpacity
                  key={sub.id}
                  style={[styles.subCategoryItem, { borderTopColor: colors.border }]}
                  onPress={() => navigation.navigate('CategoryDetail', {
                    categoryId: item.id,
                    categoryName: item.name,
                    categoryIcon: item.icon,
                  })}
                >
                  <View style={styles.subCategoryLeft}>
                    <View style={[styles.subCategoryDot, { backgroundColor: colors.primary }]} />
                    <View>
                      <Text style={[styles.subCategoryName, { color: colors.text }]}>{sub.name}</Text>
                      <Text style={[styles.subCategoryDesc, { color: colors.textSecondary }]}>
                        {sub.itemCount} items
                      </Text>
                    </View>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
                </TouchableOpacity>
              ))}
            </Animated.View>
          )}
        </AnimatedTouchable>
      </Animated.View>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      
      {/* Animated Header */}
      <Animated.View style={[styles.header, { backgroundColor: colors.surface }, headerStyle]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>ClatVerse</Text>
        <TouchableOpacity onPress={toggleTheme} style={styles.themeButton}>
          <Ionicons
            name={isDark ? 'sunny' : 'moon'}
            size={24}
            color={colors.primary}
          />
        </TouchableOpacity>
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        onScroll={(event) => {
          scrollY.value = event.nativeEvent.contentOffset.y;
        }}
        scrollEventThrottle={16}
      >
        {/* Welcome Section */}
        <Animated.View entering={FadeInDown.duration(600)} style={styles.welcomeSection}>
          <View style={styles.welcomeHeader}>
            <View>
              <Text style={[styles.welcomeText, { color: colors.textSecondary }]}>Welcome to</Text>
              <Text style={[styles.appName, { color: colors.text }]}>ClatVerse</Text>
            </View>
            <TouchableOpacity onPress={toggleTheme} style={[styles.themeToggle, { backgroundColor: colors.surface }]}>
              <Ionicons
                name={isDark ? 'sunny' : 'moon'}
                size={22}
                color={colors.primary}
              />
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* What's New Section */}
        <Animated.View entering={FadeInUp.delay(200).duration(600)}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>What's New</Text>
            <TouchableOpacity>
              <Text style={[styles.seeAll, { color: colors.primary }]}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <FlatList
            data={whatsNewItems}
            renderItem={renderWhatsNewItem}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.whatsNewList}
            snapToInterval={CARD_WIDTH + CARD_MARGIN}
            decelerationRate="fast"
            pagingEnabled={false}
          />
        </Animated.View>

        {/* Categories Grid */}
        <Animated.View entering={FadeInUp.delay(400).duration(600)} style={styles.categoriesSection}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Study Materials</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Tap to explore</Text>
          </View>

          <View style={styles.categoriesGrid}>
            {categories.map((category, index) => renderCategoryCard({ item: category, index }))}
          </View>
        </Animated.View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.textSecondary }]}>
            Made with <Ionicons name="heart" size={12} color="#ef4444" /> for CLAT Aspirants
          </Text>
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
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    zIndex: 100,
    borderBottomWidth: 1,
    borderBottomColor: 'transparent',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    fontFamily: 'Inter-Bold',
  },
  themeButton: {
    padding: 8,
  },
  scrollContent: {
    paddingTop: 20,
    paddingBottom: 40,
  },
  welcomeSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  welcomeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  welcomeText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    marginBottom: 4,
  },
  appName: {
    fontSize: 32,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
    letterSpacing: 0.5,
  },
  themeToggle: {
    padding: 10,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    fontFamily: 'Inter-Bold',
  },
  subtitle: {
    fontSize: 13,
    fontFamily: 'Inter-Regular',
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'Inter-SemiBold',
  },
  whatsNewList: {
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  whatsNewCard: {
    width: CARD_WIDTH,
    height: 180,
    borderRadius: 20,
    marginRight: CARD_MARGIN,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  whatsNewImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  whatsNewOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'space-between',
    padding: 16,
  },
  whatsNewBadge: {
    backgroundColor: '#ef4444',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  whatsNewBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
  },
  whatsNewContent: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 12,
    borderRadius: 12,
  },
  whatsNewTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
    marginBottom: 4,
  },
  whatsNewDate: {
    color: '#fbbf24',
    fontSize: 13,
    fontFamily: 'Inter-Medium',
  },
  categoriesSection: {
    marginTop: 24,
  },
  categoriesGrid: {
    paddingHorizontal: 20,
    gap: 12,
  },
  categoryCard: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryInfo: {
    flex: 1,
    marginLeft: 16,
  },
  categoryName: {
    fontSize: 17,
    fontWeight: '700',
    fontFamily: 'Inter-Bold',
    marginBottom: 4,
  },
  categoryDesc: {
    fontSize: 13,
    fontFamily: 'Inter-Regular',
  },
  subCategoriesContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  subCategoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderTopWidth: 1,
  },
  subCategoryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  subCategoryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 12,
  },
  subCategoryName: {
    fontSize: 15,
    fontWeight: '600',
    fontFamily: 'Inter-SemiBold',
    marginBottom: 2,
  },
  subCategoryDesc: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
  },
  footer: {
    marginTop: 40,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  footerText: {
    fontSize: 13,
    fontFamily: 'Inter-Regular',
  },
});