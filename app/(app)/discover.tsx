import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Animated,
  RefreshControl,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Colors } from '@/constants/colors';
import { FontSizes, Radii, Spacing } from '@/constants/typography';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { DestinationCard, FeaturedDestinationCard } from '@/components/travel/DestinationCard';
import { useAuthStore } from '@/store/authStore';
import { useTravelStore } from '@/store/travelStore';
import { CATEGORIES, TRENDING_TAGS, MOCK_DESTINATIONS } from '@/constants/mockData';

const { width: W } = Dimensions.get('window');

// The hook: a teaser strip showing locked premium content
function PremiumTeaser({ onUnlock }: { onUnlock: () => void }) {
  return (
    <View style={styles.premiumTeaser}>
      <LinearGradient
        colors={['#2A1F00', '#1A1340']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.premiumTeaserGradient}
      >
        <View style={styles.premiumTeaserLeft}>
          <Text style={styles.premiumTeaserEmoji}>🔓</Text>
          <View>
            <Text style={styles.premiumTeaserTitle}>Unlock 240+ More Destinations</Text>
            <Text style={styles.premiumTeaserSub}>AI trip plans, full social feed, offline maps</Text>
          </View>
        </View>
        <TouchableOpacity onPress={onUnlock} style={styles.premiumTeaserBtn}>
          <LinearGradient colors={['#FFD700', '#FF8C00']} style={styles.premiumTeaserBtnGrad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
            <Text style={styles.premiumTeaserBtnText}>Go Pro</Text>
          </LinearGradient>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
}

// Viral social proof strip
function SocialProofStrip() {
  const items = [
    { platform: '📸', count: '2.4M', label: 'IG posts' },
    { platform: '🎵', count: '18.7M', label: 'TikTok views' },
    { platform: '👥', count: '940K', label: 'FB shares' },
    { platform: '👻', count: '3.2M', label: 'Snap views' },
  ];

  return (
    <View style={styles.socialProof}>
      <Text style={styles.socialProofLabel}>Live Social Activity</Text>
      <View style={styles.socialProofItems}>
        {items.map(item => (
          <View key={item.label} style={styles.socialProofItem}>
            <Text style={{ fontSize: 18 }}>{item.platform}</Text>
            <Text style={styles.socialProofCount}>{item.count}</Text>
            <Text style={styles.socialProofSub}>{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

// Free tier CTA banner — the main conversion hook
function SignUpCTABanner({ onPress }: { onPress: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={styles.ctaBanner}>
      <LinearGradient
        colors={[Colors.primary, Colors.primaryDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.ctaBannerGradient}
      >
        <View style={styles.ctaBannerContent}>
          <Text style={styles.ctaBannerEmoji}>🚀</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.ctaBannerTitle}>See What's Trending Globally</Text>
            <Text style={styles.ctaBannerSub}>Sign up free to unlock the full social travel feed from all 4 platforms</Text>
          </View>
          <Text style={styles.ctaBannerArrow}>→</Text>
        </View>
        <View style={styles.ctaBannerStats}>
          {['📸 IG', '🎵 TikTok', '👥 FB', '👻 Snap'].map(p => (
            <View key={p} style={styles.ctaBannerStatChip}>
              <Text style={styles.ctaBannerStatText}>{p}</Text>
            </View>
          ))}
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

export default function DiscoverScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { isAuthenticated, triggerPaywall, toggleSaveDestination, user } = useAuthStore();
  const { getFilteredDestinations, getTrendingDestinations, setActiveCategory, activeCategory, setSearchQuery, searchQuery } = useTravelStore();
  const [refreshing, setRefreshing] = useState(false);

  const trending = getTrendingDestinations();
  const allDestinations = getFilteredDestinations();
  const freeDestinations = allDestinations.filter(d => !d.isPremium);
  const premiumDestinations = allDestinations.filter(d => d.isPremium);
  const visibleDestinations = isAuthenticated ? allDestinations : freeDestinations;

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise(r => setTimeout(r, 1200));
    setRefreshing(false);
  };

  const handleDestinationPress = (id: string, isPremium: boolean) => {
    Haptics.selectionAsync();
    if (isPremium && !isAuthenticated) {
      triggerPaywall('save_destination');
      return;
    }
  };

  const handleSave = (id: string, isPremium: boolean) => {
    if (!isAuthenticated) {
      triggerPaywall('save_destination');
      return;
    }
    toggleSaveDestination(id);
  };

  const handleSignUpCTA = () => {
    if (isAuthenticated) {
      triggerPaywall('social_feed');
    } else {
      router.push('/(auth)/signup');
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={Colors.primary}
          />
        }
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Header */}
        <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
          <BlurView intensity={Platform.OS === 'ios' ? 60 : 0} tint="dark" style={StyleSheet.absoluteFill} />
          <View style={styles.headerContent}>
            <View>
              <Text style={styles.greeting}>
                {isAuthenticated ? `Hey ${user?.displayName?.split(' ')[0]} 👋` : 'Discover'}
              </Text>
              <Text style={styles.headerTitle}>Where to next?</Text>
            </View>
            <View style={styles.headerRight}>
              {!isAuthenticated && (
                <TouchableOpacity
                  onPress={() => router.push('/(auth)/signup')}
                  style={styles.signUpPill}
                >
                  <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={styles.signUpPillGrad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                    <Text style={styles.signUpPillText}>Sign Up Free</Text>
                  </LinearGradient>
                </TouchableOpacity>
              )}
              {isAuthenticated && (
                <TouchableOpacity onPress={() => router.push('/(app)/profile')} style={styles.avatarBtn}>
                  <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={styles.avatarCircle} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                    <Text style={{ fontSize: 20 }}>👤</Text>
                  </LinearGradient>
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Search bar */}
          <View style={styles.searchBar}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search destinations, vibes, experiences..."
              placeholderTextColor={Colors.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
              onFocus={() => {
                if (!isAuthenticated) {
                  triggerPaywall('save_destination');
                }
              }}
            />
          </View>
        </View>

        {/* Social proof strip */}
        <SocialProofStrip />

        {/* Sign up CTA if not authenticated */}
        {!isAuthenticated && <SignUpCTABanner onPress={handleSignUpCTA} />}

        {/* Featured destination */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Destination</Text>
          </View>
          <FeaturedDestinationCard
            destination={MOCK_DESTINATIONS[0]}
            onPress={() => handleDestinationPress(MOCK_DESTINATIONS[0].id, MOCK_DESTINATIONS[0].isPremium)}
            onSave={() => handleSave(MOCK_DESTINATIONS[0].id, MOCK_DESTINATIONS[0].isPremium)}
            isSaved={user?.savedDestinations.includes(MOCK_DESTINATIONS[0].id)}
          />
        </View>

        {/* Category filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categories}
          style={styles.categoriesScroll}
        >
          {CATEGORIES.map(cat => (
            <TouchableOpacity
              key={cat.id}
              onPress={() => {
                Haptics.selectionAsync();
                setActiveCategory(cat.id);
              }}
              style={[
                styles.categoryPill,
                activeCategory === cat.id && styles.categoryPillActive,
              ]}
            >
              <Text style={{ fontSize: 16 }}>{cat.emoji}</Text>
              <Text style={[styles.categoryLabel, activeCategory === cat.id && styles.categoryLabelActive]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Trending */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>🔥 Trending Now</Text>
            <Badge label="LIVE" variant="trending" />
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>
            {trending.map(dest => (
              <DestinationCard
                key={dest.id}
                destination={dest}
                onPress={() => handleDestinationPress(dest.id, dest.isPremium)}
                onSave={() => handleSave(dest.id, dest.isPremium)}
                isSaved={user?.savedDestinations.includes(dest.id)}
                size="medium"
              />
            ))}
          </ScrollView>
        </View>

        {/* All destinations */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>All Destinations</Text>
            <Text style={styles.destinationCount}>
              {isAuthenticated ? allDestinations.length : `${freeDestinations.length} free`}
            </Text>
          </View>

          <View style={styles.destinationGrid}>
            {visibleDestinations.map(dest => (
              <DestinationCard
                key={dest.id}
                destination={dest}
                onPress={() => handleDestinationPress(dest.id, dest.isPremium)}
                onSave={() => handleSave(dest.id, dest.isPremium)}
                isSaved={user?.savedDestinations.includes(dest.id)}
                size="full"
                style={{ marginHorizontal: Spacing.md, marginBottom: Spacing.sm }}
              />
            ))}
          </View>

          {/* Premium destinations preview (locked) */}
          {!isAuthenticated && premiumDestinations.length > 0 && (
            <View style={styles.lockedPreview}>
              <LinearGradient
                colors={['rgba(108,99,255,0)', 'rgba(108,99,255,0.15)', 'rgba(108,99,255,0.25)']}
                style={StyleSheet.absoluteFill}
              />
              <Text style={styles.lockedTitle}>🔒 {premiumDestinations.length} Premium Destinations</Text>
              <Text style={styles.lockedSub}>
                Including Maldives, Iceland, Kyoto, and more. Sign up free to preview.
              </Text>
              <View style={styles.lockedAvatars}>
                {['🌴', '❄️', '🌸', '🗼'].map((e, i) => (
                  <View key={i} style={styles.lockedAvatar}>
                    <Text style={{ fontSize: 20 }}>{e}</Text>
                  </View>
                ))}
              </View>
              <Button
                label="Unlock All Destinations"
                onPress={() => router.push('/(auth)/signup')}
                variant="primary"
                size="md"
              />
            </View>
          )}
        </View>

        {/* Trending hashtags */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🏷️ Trending Travel Tags</Text>
          <View style={styles.tagsGrid}>
            {TRENDING_TAGS.map(item => (
              <TouchableOpacity
                key={item.tag}
                onPress={() => {
                  if (!isAuthenticated) {
                    router.push('/(auth)/signup');
                  }
                }}
                style={styles.tagCard}
              >
                <Text style={styles.tagName}>#{item.tag}</Text>
                <Text style={styles.tagCount}>{item.count} posts</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Bottom CTA for non-authenticated */}
        {!isAuthenticated && (
          <View style={styles.bottomCTA}>
            <LinearGradient
              colors={[Colors.primary, Colors.primaryDark]}
              style={styles.bottomCTAGrad}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.bottomCTAEmoji}>✈️</Text>
              <Text style={styles.bottomCTATitle}>Ready to Explore?</Text>
              <Text style={styles.bottomCTASub}>
                Join 2 million+ travelers getting personalized inspiration from all 4 social platforms.
              </Text>
              <View style={styles.bottomCTAButtons}>
                <Button label="Sign Up Free" onPress={() => router.push('/(auth)/signup')} variant="premium" size="md" />
                <Button label="Log In" onPress={() => router.push('/(auth)/login')} variant="ghost" size="md" />
              </View>
            </LinearGradient>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
    gap: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    overflow: 'hidden',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  greeting: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  headerTitle: {
    color: Colors.white,
    fontSize: FontSizes['2xl'],
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  signUpPill: {
    borderRadius: Radii.full,
    overflow: 'hidden',
  },
  signUpPillGrad: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  signUpPillText: {
    color: Colors.white,
    fontSize: FontSizes.sm,
    fontWeight: '700',
  },
  avatarBtn: {},
  avatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
    height: 48,
  },
  searchIcon: {
    fontSize: 16,
  },
  searchInput: {
    flex: 1,
    color: Colors.white,
    fontSize: FontSizes.sm,
  },
  socialProof: {
    margin: Spacing.md,
    backgroundColor: Colors.surface,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.sm,
  },
  socialProofLabel: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  socialProofItems: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  socialProofItem: {
    alignItems: 'center',
    gap: 2,
  },
  socialProofCount: {
    color: Colors.white,
    fontSize: FontSizes.lg,
    fontWeight: '900',
  },
  socialProofSub: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    fontWeight: '500',
  },
  ctaBanner: {
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    borderRadius: Radii.lg,
    overflow: 'hidden',
  },
  ctaBannerGradient: {
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  ctaBannerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  ctaBannerEmoji: {
    fontSize: 28,
  },
  ctaBannerTitle: {
    color: Colors.white,
    fontSize: FontSizes.md,
    fontWeight: '800',
  },
  ctaBannerSub: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: FontSizes.xs,
  },
  ctaBannerArrow: {
    color: Colors.white,
    fontSize: FontSizes.xl,
    fontWeight: '700',
  },
  ctaBannerStats: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  ctaBannerStatChip: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radii.full,
  },
  ctaBannerStatText: {
    color: Colors.white,
    fontSize: FontSizes.xs,
    fontWeight: '700',
  },
  section: {
    marginTop: Spacing.lg,
    gap: Spacing.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
  },
  sectionTitle: {
    color: Colors.white,
    fontSize: FontSizes.lg,
    fontWeight: '800',
    flex: 1,
  },
  destinationCount: {
    color: Colors.textMuted,
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  categories: {
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
  },
  categoriesScroll: {
    marginTop: Spacing.md,
  },
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radii.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  categoryPillActive: {
    backgroundColor: Colors.primary + '30',
    borderColor: Colors.primary,
  },
  categoryLabel: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  categoryLabelActive: {
    color: Colors.primaryLight,
  },
  horizontalList: {
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
  },
  destinationGrid: {
    gap: Spacing.sm,
  },
  lockedPreview: {
    marginHorizontal: Spacing.md,
    marginTop: Spacing.sm,
    padding: Spacing.xl,
    borderRadius: Radii.xl,
    alignItems: 'center',
    gap: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.primary + '40',
    overflow: 'hidden',
  },
  lockedTitle: {
    color: Colors.white,
    fontSize: FontSizes.lg,
    fontWeight: '800',
    textAlign: 'center',
  },
  lockedSub: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    textAlign: 'center',
    lineHeight: 22,
  },
  lockedAvatars: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  lockedAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tagsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
  },
  tagCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 2,
  },
  tagName: {
    color: Colors.primaryLight,
    fontSize: FontSizes.sm,
    fontWeight: '700',
  },
  tagCount: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
  },
  premiumTeaser: {
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
    borderRadius: Radii.lg,
    overflow: 'hidden',
  },
  premiumTeaserGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  premiumTeaserLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  premiumTeaserEmoji: {
    fontSize: 24,
  },
  premiumTeaserTitle: {
    color: Colors.white,
    fontSize: FontSizes.sm,
    fontWeight: '800',
  },
  premiumTeaserSub: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
  },
  premiumTeaserBtn: {
    borderRadius: Radii.full,
    overflow: 'hidden',
  },
  premiumTeaserBtnGrad: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  premiumTeaserBtnText: {
    color: Colors.black,
    fontSize: FontSizes.sm,
    fontWeight: '800',
  },
  bottomCTA: {
    margin: Spacing.md,
    borderRadius: Radii.xl,
    overflow: 'hidden',
  },
  bottomCTAGrad: {
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.md,
  },
  bottomCTAEmoji: {
    fontSize: 52,
  },
  bottomCTATitle: {
    color: Colors.white,
    fontSize: FontSizes['2xl'],
    fontWeight: '900',
    textAlign: 'center',
  },
  bottomCTASub: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: FontSizes.md,
    textAlign: 'center',
    lineHeight: 24,
  },
  bottomCTAButtons: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
});
