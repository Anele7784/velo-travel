import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '@/constants/colors';
import { FontSizes, Radii, Spacing } from '@/constants/typography';
import type { Platform } from '@/constants/mockData';

interface PlatformBadgeProps {
  platform: Platform;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  active?: boolean;
  onPress?: () => void;
}

const PLATFORM_DATA = {
  instagram: {
    label: 'Instagram',
    icon: '📸',
    colors: ['#F77737', '#E1306C', '#C13584'] as [string, string, string],
    text: '#FFFFFF',
  },
  tiktok: {
    label: 'TikTok',
    icon: '🎵',
    colors: ['#010101', '#010101', '#1A1A1A'] as [string, string, string],
    text: '#69C9D0',
  },
  facebook: {
    label: 'Facebook',
    icon: '👥',
    colors: ['#1877F2', '#166FE5', '#125FC3'] as [string, string, string],
    text: '#FFFFFF',
  },
  snapchat: {
    label: 'Snapchat',
    icon: '👻',
    colors: ['#FFFC00', '#FFE500', '#FFD000'] as [string, string, string],
    text: '#000000',
  },
};

export function PlatformBadge({ platform, size = 'md', showLabel = false, active = true, onPress }: PlatformBadgeProps) {
  const data = PLATFORM_DATA[platform];
  const sizes = { sm: 24, md: 32, lg: 44 };
  const iconSizes = { sm: 10, md: 14, lg: 20 };
  const dim = sizes[size];
  const iconSize = iconSizes[size];

  const content = (
    <View style={[styles.wrapper, { opacity: active ? 1 : 0.4 }]}>
      <LinearGradient
        colors={data.colors}
        style={[styles.container, { width: dim, height: dim, borderRadius: dim / 2 }]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={{ fontSize: iconSize }}>{data.icon}</Text>
      </LinearGradient>
      {showLabel && (
        <Text style={styles.label}>{data.label}</Text>
      )}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}

// Platform filter tabs row
interface PlatformFilterProps {
  activePlatforms: Platform[];
  onToggle: (platform: Platform) => void;
}

export function PlatformFilter({ activePlatforms, onToggle }: PlatformFilterProps) {
  const platforms: Platform[] = ['instagram', 'tiktok', 'facebook', 'snapchat'];

  return (
    <View style={styles.filterRow}>
      {platforms.map(p => (
        <PlatformBadge
          key={p}
          platform={p}
          size="md"
          showLabel={true}
          active={activePlatforms.includes(p)}
          onPress={() => onToggle(p)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    gap: Spacing.xs,
  },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  filterRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
});
