import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/colors';
import { FontSizes, Radii, Spacing } from '@/constants/typography';

interface BadgeProps {
  label: string;
  variant?: 'default' | 'premium' | 'trending' | 'platform' | 'success';
  size?: 'sm' | 'md';
}

export function Badge({ label, variant = 'default', size = 'sm' }: BadgeProps) {
  const textSize = size === 'sm' ? FontSizes.xs : FontSizes.sm;

  const variantStyles = {
    default: { bg: Colors.surfaceElevated, text: Colors.textSecondary },
    premium: { bg: '#2A1F00', text: Colors.accentGold },
    trending: { bg: '#1F1040', text: Colors.primaryLight },
    platform: { bg: Colors.surface, text: Colors.textPrimary },
    success: { bg: '#0F2A1A', text: Colors.success },
  };

  const { bg, text } = variantStyles[variant];

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <Text style={[styles.label, { fontSize: textSize, color: text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radii.full,
  },
  label: {
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
});
