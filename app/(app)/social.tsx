import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/colors';
import { FontSizes, Radii, Spacing } from '@/constants/typography';
import { SocialPost } from '@/components/social/SocialPost';
import { PlatformFilter } from '@/components/social/PlatformBadge';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/authStore';
import { useSocialStore } from '@/store/socialStore';
import type { Platform as SocialPlatform, SocialPost as SocialPostType } from '@/constants/mockData';

const FREE_POSTS_LIMIT = 4; // Non-authenticated users see 4 posts then get a wall

function FeedGate({ onSignUp, onUpgrade, isAuthenticated }: {
  onSignUp: () => void;
  onUpgrade: () => void;
  isAuthenticated: boolean;
}) {
  return (
    <View style={styles.feedGate}>
      <LinearGradient
        colors={['transparent', Colors.background]}
        style={styles.fadeOut}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        pointerEvents="none"
      />
      <View style={styles.gateContent}>
        <View style={styles.platformIconRow}>
          {['📸', '🎵', '👥', '👻'].map((icon, i) => (
            <View key={i} style={styles.platformGateIcon}>
              <Text style={{ fontSize: 26 }}>{icon}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.gateTitle}>
          {isAuthenticated ? 'Upgrade to See More' : 'Sign Up to See More'}
        </Text>
        <Text style={styles.gateSubtitle}>
          {isAuthenticated
            ? 'Premium members get unlimited access to the full aggregated feed from all 4 platforms'
            : 'Join free to see trending travel posts from Instagram, TikTok, Facebook & Snapchat in one feed'
          }
        </Text>
        <View style={styles.gateStats}>
          <View style={styles.gateStat}>
            <Text style={styles.gateStatNum}>50M+</Text>
            <Text style={styles.gateStatLabel}>Travel posts</Text>
          </View>
          <View style={styles.gateStatDivider} />
          <View style={styles.gateStat}>
            <Text style={styles.gateStatNum}>4</Text>
            <Text style={styles.gateStatLabel}>Platforms</Text>
          </View>
          <View style={styles.gateStatDivider} />
          <View style={styles.gateStat}>
            <Text style={styles.gateStatNum}>2M+</Text>
            <Text style={styles.gateStatLabel}>Members</Text>
          </View>
        </View>
        <Button
          label={isAuthenticated ? '✨ Unlock Full Feed' : '🚀 Sign Up Free'}
          onPress={isAuthenticated ? onUpgrade : onSignUp}
          variant={isAuthenticated ? 'premium' : 'primary'}
          size="lg"
          fullWidth
        />
        {!isAuthenticated && (
          <Button label="Already have an account? Log In" onPress={onSignUp} variant="ghost" size="sm" />
        )}
      </View>
    </View>
  );
}

export default function SocialScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { isAuthenticated, user, triggerPaywall } = useAuthStore();
  const { getFilteredPosts, activePlatforms, togglePlatform, refresh, isRefreshing, toggleLike, likedPosts } = useSocialStore();

  const allPosts = getFilteredPosts();
  const isPremium = user?.tier !== 'free' && user?.tier !== undefined;

  // Free users: 4 posts, logged-in free: 4 posts, premium: all
  const visiblePosts = isAuthenticated && isPremium
    ? allPosts
    : allPosts.slice(0, FREE_POSTS_LIMIT);

  const showGate = allPosts.length > FREE_POSTS_LIMIT && !isPremium;

  const handleSignUp = () => router.push('/(auth)/signup');
  const handleUpgrade = () => triggerPaywall('social_feed');

  const renderPost = useCallback(({ item, index }: { item: SocialPostType; index: number }) => (
    <SocialPost
      post={item}
      index={index}
      isLocked={false}
      isLiked={likedPosts.includes(item.id)}
      onLike={() => {
        if (!isAuthenticated) {
          router.push('/(auth)/signup');
          return;
        }
        toggleLike(item.id);
      }}
      onUnlock={handleUpgrade}
    />
  ), [likedPosts, isAuthenticated]);

  return (
    <View style={styles.container}>
      {/* Sticky header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        {Platform.OS === 'ios' && <BlurView intensity={60} tint="dark" style={StyleSheet.absoluteFill} />}
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerTitle}>Social Feed</Text>
            <Text style={styles.headerSub}>Travel content from all platforms</Text>
          </View>
          {!isAuthenticated && (
            <TouchableOpacity onPress={handleSignUp} style={styles.headerCTA}>
              <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={styles.headerCTAGrad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                <Text style={styles.headerCTAText}>Join Free</Text>
              </LinearGradient>
            </TouchableOpacity>
          )}
        </View>

        {/* Platform filter */}
        <PlatformFilter
          activePlatforms={activePlatforms as SocialPlatform[]}
          onToggle={(platform) => {
            if (!isAuthenticated) {
              router.push('/(auth)/signup');
              return;
            }
            togglePlatform(platform);
          }}
        />
      </View>

      <FlatList
        data={visiblePosts}
        keyExtractor={item => item.id}
        renderItem={renderPost}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.listContent, { paddingBottom: 120 }]}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refresh}
            tintColor={Colors.primary}
          />
        }
        ListHeaderComponent={
          !isAuthenticated ? (
            <View style={styles.previewBanner}>
              <LinearGradient
                colors={[Colors.primary + '20', Colors.primary + '05']}
                style={styles.previewBannerGrad}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
              >
                <Text style={styles.previewBannerText}>
                  👁️ Previewing {FREE_POSTS_LIMIT} of {allPosts.length}+ posts • Sign up to unlock all
                </Text>
              </LinearGradient>
            </View>
          ) : null
        }
        ListFooterComponent={
          showGate ? (
            <FeedGate
              onSignUp={handleSignUp}
              onUpgrade={handleUpgrade}
              isAuthenticated={isAuthenticated}
            />
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Platform.OS === 'android' ? Colors.background : 'transparent',
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    overflow: 'hidden',
    gap: Spacing.sm,
    zIndex: 10,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    color: Colors.white,
    fontSize: FontSizes.xl,
    fontWeight: '900',
    letterSpacing: -0.3,
  },
  headerSub: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    fontWeight: '500',
  },
  headerCTA: {
    borderRadius: Radii.full,
    overflow: 'hidden',
  },
  headerCTAGrad: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm - 2,
  },
  headerCTAText: {
    color: Colors.white,
    fontSize: FontSizes.sm,
    fontWeight: '700',
  },
  listContent: {
    paddingTop: Spacing.md,
  },
  previewBanner: {
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    borderRadius: Radii.md,
    overflow: 'hidden',
  },
  previewBannerGrad: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  previewBannerText: {
    color: Colors.primaryLight,
    fontSize: FontSizes.sm,
    fontWeight: '600',
    textAlign: 'center',
  },
  feedGate: {
    position: 'relative',
    marginTop: -120,
  },
  fadeOut: {
    height: 180,
  },
  gateContent: {
    backgroundColor: Colors.background,
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.lg,
  },
  platformIconRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  platformGateIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gateTitle: {
    color: Colors.white,
    fontSize: FontSizes['2xl'],
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  gateSubtitle: {
    color: Colors.textSecondary,
    fontSize: FontSizes.md,
    textAlign: 'center',
    lineHeight: 24,
  },
  gateStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
    backgroundColor: Colors.surface,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    width: '100%',
    justifyContent: 'space-around',
  },
  gateStat: {
    alignItems: 'center',
    gap: 2,
  },
  gateStatNum: {
    color: Colors.white,
    fontSize: FontSizes.xl,
    fontWeight: '900',
  },
  gateStatLabel: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  gateStatDivider: {
    width: 1,
    height: 30,
    backgroundColor: Colors.border,
  },
});
