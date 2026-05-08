import React from 'react';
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
import { Badge } from '@/components/ui/Badge';
import type { Destination } from '@/constants/mockData';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface DestinationCardProps {
  destination: Destination;
  onPress: () => void;
  isSaved?: boolean;
  onSave?: () => void;
  style?: object;
  size?: 'full' | 'medium' | 'small';
}

function formatSocialPosts(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M posts';
  if (n >= 1_000) return (n / 1_000).toFixed(0) + 'K posts';
  return n + ' posts';
}

const CARD_SIZES = {
  full: { width: SCREEN_WIDTH - Spacing.md * 2, height: 300 },
  medium: { width: 260, height: 200 },
  small: { width: 160, height: 140 },
};

export function DestinationCard({ destination, onPress, isSaved = false, onSave, style, size = 'medium' }: DestinationCardProps) {
  const { width: cardWidth, height: cardHeight } = CARD_SIZES[size];

  const handleSave = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onSave?.();
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      style={[styles.card, { width: cardWidth, height: cardHeight }, style]}
    >
      <Image
        source={{ uri: destination.heroImage }}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      />

      <LinearGradient
        colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.75)']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0.2 }}
        end={{ x: 0, y: 1 }}
      />

      {/* Top badges */}
      <View style={styles.topRow}>
        {destination.trending && <Badge label="🔥 Trending" variant="trending" />}
        {destination.isPremium && <Badge label="✨ Premium" variant="premium" />}
        {onSave && (
          <TouchableOpacity onPress={handleSave} style={[styles.saveButton, styles.saveButtonRight]}>
            <Text style={{ fontSize: 18 }}>{isSaved ? '❤️' : '🤍'}</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Bottom info */}
      <View style={styles.bottomInfo}>
        <Text style={[styles.name, size === 'small' && styles.nameSmall]}>{destination.name}</Text>
        <Text style={styles.country}>📍 {destination.country}</Text>

        {size !== 'small' && (
          <View style={styles.metaRow}>
            <View style={styles.ratingChip}>
              <Text style={styles.ratingText}>⭐ {destination.rating}</Text>
            </View>
            <Text style={styles.priceRange}>{destination.priceRange}</Text>
            <Text style={styles.socialCount}>{formatSocialPosts(destination.socialPosts)}</Text>
          </View>
        )}
      </View>

      {/* Premium blur if locked */}
      {destination.isPremium && (
        <View style={styles.premiumBadgeCorner}>
          <Text style={{ fontSize: 16 }}>🔒</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

// Featured large card
interface FeaturedCardProps {
  destination: Destination;
  onPress: () => void;
  onSave?: () => void;
  isSaved?: boolean;
}

export function FeaturedDestinationCard({ destination, onPress, onSave, isSaved }: FeaturedCardProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.95}
      style={styles.featuredCard}
    >
      <Image
        source={{ uri: destination.heroImage }}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      />

      <LinearGradient
        colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.9)']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />

      <View style={styles.featuredTop}>
        <Badge label="✨ FEATURED" variant="premium" size="md" />
        {onSave && (
          <TouchableOpacity onPress={onSave} style={styles.saveButton}>
            <BlurView intensity={30} tint="dark" style={styles.saveBlur}>
              <Text style={{ fontSize: 20 }}>{isSaved ? '❤️' : '🤍'}</Text>
            </BlurView>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.featuredBottom}>
        <Text style={styles.featuredName}>{destination.name}</Text>
        <Text style={styles.featuredCountry}>📍 {destination.country}</Text>
        <Text style={styles.featuredTagline}>{destination.tagline}</Text>

        <View style={styles.featuredMeta}>
          <View style={styles.ratingChip}>
            <Text style={styles.ratingText}>⭐ {destination.rating} ({(destination.reviewCount / 1000).toFixed(0)}K)</Text>
          </View>
          <Text style={styles.socialCountFeatured}>{formatSocialPosts(destination.socialPosts)}</Text>
          <Text style={styles.bestTime}>Best: {destination.bestTime}</Text>
        </View>

        <View style={styles.highlightsRow}>
          {destination.highlights.slice(0, 3).map(h => (
            <View key={h} style={styles.highlightChip}>
              <Text style={styles.highlightText}>{h}</Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radii.lg,
    overflow: 'hidden',
    backgroundColor: Colors.surface,
    position: 'relative',
  },
  topRow: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    right: Spacing.sm,
    flexDirection: 'row',
    gap: Spacing.xs,
    alignItems: 'center',
  },
  saveButton: {
    marginLeft: 'auto',
  },
  saveButtonRight: {
    marginLeft: 'auto',
  },
  saveBlur: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  bottomInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.sm,
    gap: 3,
  },
  name: {
    color: Colors.white,
    fontSize: FontSizes.lg,
    fontWeight: '800',
  },
  nameSmall: {
    fontSize: FontSizes.md,
  },
  country: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  metaRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  ratingChip: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radii.full,
  },
  ratingText: {
    color: Colors.white,
    fontSize: FontSizes.xs,
    fontWeight: '700',
  },
  priceRange: {
    color: Colors.accentGold,
    fontSize: FontSizes.xs,
    fontWeight: '700',
  },
  socialCount: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: FontSizes.xs,
  },
  premiumBadgeCorner: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
  },
  // Featured styles
  featuredCard: {
    height: 420,
    marginHorizontal: Spacing.md,
    borderRadius: Radii.xl,
    overflow: 'hidden',
    backgroundColor: Colors.surface,
  },
  featuredTop: {
    position: 'absolute',
    top: Spacing.md,
    left: Spacing.md,
    right: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  featuredBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  featuredName: {
    color: Colors.white,
    fontSize: FontSizes['3xl'],
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  featuredCountry: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: FontSizes.sm,
    fontWeight: '700',
  },
  featuredTagline: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: FontSizes.md,
    lineHeight: 22,
  },
  featuredMeta: {
    flexDirection: 'row',
    gap: Spacing.sm,
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  socialCountFeatured: {
    color: Colors.primaryLight,
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  bestTime: {
    color: Colors.accentGold,
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  highlightsRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
    flexWrap: 'wrap',
  },
  highlightChip: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  highlightText: {
    color: Colors.white,
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
});
