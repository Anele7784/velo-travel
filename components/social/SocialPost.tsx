import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { Colors } from '@/constants/colors';
import { FontSizes, Radii, Spacing } from '@/constants/typography';
import { PlatformBadge } from './PlatformBadge';
import { Button } from '@/components/ui/Button';
import type { SocialPost as SocialPostType } from '@/constants/mockData';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - Spacing.md * 2;

interface SocialPostProps {
  post: SocialPostType;
  isLocked: boolean;
  isLiked: boolean;
  onLike: () => void;
  onUnlock: () => void;
  index: number;
}

function formatNumber(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(0) + 'K';
  return n.toString();
}

export function SocialPost({ post, isLocked, isLiked, onLike, onUnlock, index }: SocialPostProps) {
  const [imageError, setImageError] = useState(false);

  const handleLike = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onLike();
  };

  return (
    <View style={styles.card}>
      {/* Thumbnail */}
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: post.content.thumbnail }}
          style={styles.image}
          resizeMode="cover"
          onError={() => setImageError(true)}
        />

        {/* Gradient overlay */}
        <LinearGradient
          colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.85)']}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0.3 }}
          end={{ x: 0, y: 1 }}
        />

        {/* Platform badge top-left */}
        <View style={styles.platformBadgeContainer}>
          <PlatformBadge platform={post.platform} size="md" />
        </View>

        {/* Content type badge */}
        {post.type === 'video' || post.type === 'reel' ? (
          <View style={styles.videoIcon}>
            <Text style={{ fontSize: 16 }}>▶</Text>
          </View>
        ) : null}

        {/* Bottom info overlay */}
        <View style={styles.overlayBottom}>
          <View style={styles.authorRow}>
            <Image source={{ uri: post.author.avatar }} style={styles.avatar} />
            <View style={{ flex: 1 }}>
              <View style={styles.nameRow}>
                <Text style={styles.username}>@{post.author.username}</Text>
                {post.author.verified && <Text style={{ fontSize: 12 }}>✓</Text>}
              </View>
              <Text style={styles.followerCount}>{post.author.followers} followers</Text>
            </View>
          </View>

          <Text style={styles.caption} numberOfLines={2}>
            {post.content.caption}
          </Text>

          <View style={styles.statsRow}>
            <TouchableOpacity onPress={handleLike} style={styles.statItem}>
              <Text style={styles.statIcon}>{isLiked ? '❤️' : '🤍'}</Text>
              <Text style={styles.statText}>{formatNumber(post.content.likes + (isLiked ? 1 : 0))}</Text>
            </TouchableOpacity>
            <View style={styles.statItem}>
              <Text style={styles.statIcon}>💬</Text>
              <Text style={styles.statText}>{formatNumber(post.content.comments)}</Text>
            </View>
            {post.content.views && (
              <View style={styles.statItem}>
                <Text style={styles.statIcon}>👁</Text>
                <Text style={styles.statText}>{formatNumber(post.content.views)}</Text>
              </View>
            )}
            <View style={styles.locationChip}>
              <Text style={styles.locationText}>📍 {post.destination.name}</Text>
            </View>
          </View>
        </View>

        {/* Premium lock overlay */}
        {isLocked && (
          <BlurView intensity={25} tint="dark" style={StyleSheet.absoluteFill}>
            <View style={styles.lockOverlay}>
              <Text style={styles.lockIcon}>🔒</Text>
              <Text style={styles.lockTitle}>Premium Content</Text>
              <Text style={styles.lockSubtitle}>Unlock the full feed to see this post</Text>
              <Button
                label="Unlock Now"
                onPress={onUnlock}
                variant="premium"
                size="sm"
              />
            </View>
          </BlurView>
        )}
      </View>

      {/* Tags */}
      <View style={styles.tagsRow}>
        {post.tags.slice(0, 4).map(tag => (
          <View key={tag} style={styles.tag}>
            <Text style={styles.tagText}>#{tag}</Text>
          </View>
        ))}
        <Text style={styles.timeText}>{post.postedAt}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    borderRadius: Radii.lg,
    overflow: 'hidden',
    backgroundColor: Colors.surface,
  },
  imageWrapper: {
    height: 420,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  platformBadgeContainer: {
    position: 'absolute',
    top: Spacing.md,
    left: Spacing.md,
  },
  videoIcon: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
    backgroundColor: 'rgba(0,0,0,0.5)',
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlayBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  username: {
    color: Colors.white,
    fontSize: FontSizes.sm,
    fontWeight: '700',
  },
  followerCount: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: FontSizes.xs,
  },
  caption: {
    color: Colors.white,
    fontSize: FontSizes.sm,
    lineHeight: 18,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statIcon: {
    fontSize: 14,
  },
  statText: {
    color: Colors.white,
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  locationChip: {
    marginLeft: 'auto',
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radii.full,
  },
  locationText: {
    color: Colors.white,
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    padding: Spacing.sm,
    alignItems: 'center',
  },
  tag: {
    backgroundColor: Colors.surfaceElevated,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radii.full,
  },
  tagText: {
    color: Colors.primaryLight,
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  timeText: {
    marginLeft: 'auto',
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
  },
  lockOverlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    padding: Spacing.lg,
  },
  lockIcon: {
    fontSize: 40,
  },
  lockTitle: {
    color: Colors.white,
    fontSize: FontSizes.lg,
    fontWeight: '800',
  },
  lockSubtitle: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    textAlign: 'center',
  },
});
