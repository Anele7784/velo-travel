import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { Colors } from '@/constants/colors';
import { FontSizes, Radii, Spacing } from '@/constants/typography';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'premium' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  fullWidth = false,
}: ButtonProps) {
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  const heights = { sm: 40, md: 52, lg: 60 };
  const fontSizes = { sm: FontSizes.sm, md: FontSizes.md, lg: FontSizes.lg };
  const paddingH = { sm: Spacing.md, md: Spacing.lg, lg: Spacing.xl };

  const baseStyle = {
    height: heights[size],
    paddingHorizontal: paddingH[size],
    borderRadius: Radii.full,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    flexDirection: 'row' as const,
    gap: 8,
    ...(fullWidth ? { width: '100%' as const } : {}),
  };

  if (variant === 'primary') {
    return (
      <TouchableOpacity
        onPress={handlePress}
        disabled={disabled || loading}
        activeOpacity={0.85}
        style={[baseStyle, disabled && styles.disabled]}
      >
        <LinearGradient
          colors={[Colors.primary, Colors.primaryDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[StyleSheet.absoluteFill, { borderRadius: Radii.full }]}
        />
        {loading ? (
          <ActivityIndicator color={Colors.white} size="small" />
        ) : (
          <>
            {icon}
            <Text style={[styles.label, { fontSize: fontSizes[size] }]}>{label}</Text>
          </>
        )}
      </TouchableOpacity>
    );
  }

  if (variant === 'premium') {
    return (
      <TouchableOpacity
        onPress={handlePress}
        disabled={disabled || loading}
        activeOpacity={0.85}
        style={[baseStyle, disabled && styles.disabled]}
      >
        <LinearGradient
          colors={['#FFD700', '#FF8C00']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[StyleSheet.absoluteFill, { borderRadius: Radii.full }]}
        />
        {loading ? (
          <ActivityIndicator color={Colors.black} size="small" />
        ) : (
          <>
            {icon}
            <Text style={[styles.label, { fontSize: fontSizes[size], color: Colors.black }]}>{label}</Text>
          </>
        )}
      </TouchableOpacity>
    );
  }

  if (variant === 'secondary') {
    return (
      <TouchableOpacity
        onPress={handlePress}
        disabled={disabled || loading}
        activeOpacity={0.8}
        style={[baseStyle, styles.secondary, disabled && styles.disabled]}
      >
        {loading ? (
          <ActivityIndicator color={Colors.primary} size="small" />
        ) : (
          <>
            {icon}
            <Text style={[styles.secondaryLabel, { fontSize: fontSizes[size] }]}>{label}</Text>
          </>
        )}
      </TouchableOpacity>
    );
  }

  if (variant === 'ghost') {
    return (
      <TouchableOpacity
        onPress={handlePress}
        disabled={disabled || loading}
        activeOpacity={0.7}
        style={[baseStyle]}
      >
        {loading ? (
          <ActivityIndicator color={Colors.textSecondary} size="small" />
        ) : (
          <>
            {icon}
            <Text style={[styles.ghostLabel, { fontSize: fontSizes[size] }]}>{label}</Text>
          </>
        )}
      </TouchableOpacity>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  label: {
    color: Colors.white,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  secondaryLabel: {
    color: Colors.primary,
    fontWeight: '600',
  },
  ghostLabel: {
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  secondary: {
    borderWidth: 1.5,
    borderColor: Colors.primary,
    backgroundColor: 'transparent',
  },
  disabled: {
    opacity: 0.5,
  },
});
