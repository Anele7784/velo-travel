import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Colors } from '@/constants/colors';
import { FontSizes, Radii, Spacing } from '@/constants/typography';
import { Button } from '@/components/ui/Button';
import { PlatformBadge } from '@/components/social/PlatformBadge';
import { useAuthStore, type SubscriptionTier } from '@/store/authStore';
import { PREMIUM_FEATURES } from '@/constants/mockData';
import type { Platform as SocialPlatform } from '@/constants/mockData';

const TIER_LABELS: Record<SubscriptionTier, { label: string; color: string; emoji: string }> = {
  free: { label: 'Free', color: Colors.textSecondary, emoji: '🌐' },
  explorer: { label: 'Explorer', color: Colors.primary, emoji: '🗺️' },
  pro: { label: 'Pro', color: Colors.accentGold, emoji: '⚡' },
  creator: { label: 'Creator', color: '#FF6B6B', emoji: '🎨' },
};

const ALL_PLATFORMS: SocialPlatform[] = ['instagram', 'tiktok', 'facebook', 'snapchat'];

function SettingsRow({ icon, label, value, onPress, danger }: {
  icon: string;
  label: string;
  value?: string;
  onPress: () => void;
  danger?: boolean;
}) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.settingsRow} activeOpacity={0.7}>
      <Text style={{ fontSize: 20 }}>{icon}</Text>
      <Text style={[styles.settingsLabel, danger && { color: Colors.accent }]}>{label}</Text>
      {value && <Text style={styles.settingsValue}>{value}</Text>}
      <Text style={styles.settingsArrow}>›</Text>
    </TouchableOpacity>
  );
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, isAuthenticated, logout, triggerPaywall, connectPlatform, disconnectPlatform } = useAuthStore();

  if (!isAuthenticated || !user) {
    return (
      <View style={[styles.container, styles.gateContainer, { paddingTop: insets.top }]}>
        <LinearGradient
          colors={[Colors.primary + '15', Colors.background]}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        />
        <Text style={styles.gateEmoji}>👤</Text>
        <Text style={styles.gateTitle}>Your Travel Profile</Text>
        <Text style={styles.gateSub}>Sign in to connect your social accounts, manage trips, and unlock premium features.</Text>
        <View style={styles.gateButtons}>
          <Button label="Sign Up Free" onPress={() => router.push('/(auth)/signup')} variant="primary" size="lg" fullWidth />
          <Button label="Log In" onPress={() => router.push('/(auth)/login')} variant="secondary" size="md" fullWidth />
        </View>
      </View>
    );
  }

  const tier = TIER_LABELS[user.tier];
  const isPremium = user.tier !== 'free';

  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: () => { logout(); router.replace('/(auth)/login'); } },
    ]);
  };

  const handleConnectPlatform = (platform: SocialPlatform) => {
    if (!isPremium) {
      triggerPaywall('social_feed');
      return;
    }
    if (user.connectedPlatforms.includes(platform)) {
      disconnectPlatform(platform);
    } else {
      connectPlatform(platform);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        {Platform.OS === 'ios' && <BlurView intensity={60} tint="dark" style={StyleSheet.absoluteFill} />}
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Profile card */}
        <View style={styles.profileCard}>
          <LinearGradient
            colors={[Colors.primary + '25', Colors.surfaceElevated]}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <View style={styles.avatarContainer}>
            <LinearGradient
              colors={[Colors.primary, Colors.primaryDark]}
              style={styles.avatar}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.avatarText}>
                {user.displayName.charAt(0).toUpperCase()}
              </Text>
            </LinearGradient>
            <View style={[styles.tierBadge, { backgroundColor: Colors.surface }]}>
              <Text>{tier.emoji}</Text>
            </View>
          </View>

          <Text style={styles.profileName}>{user.displayName}</Text>
          <Text style={styles.profileEmail}>{user.email}</Text>

          <View style={[styles.tierRow, { borderColor: tier.color + '40', backgroundColor: tier.color + '15' }]}>
            <Text style={[styles.tierLabel, { color: tier.color }]}>{tier.emoji} {tier.label} Plan</Text>
            {!isPremium && (
              <TouchableOpacity onPress={() => triggerPaywall('default')} style={styles.upgradeChip}>
                <LinearGradient colors={['#FFD700', '#FF8C00']} style={styles.upgradeChipGrad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                  <Text style={styles.upgradeChipText}>Upgrade</Text>
                </LinearGradient>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.profileStats}>
            <View style={styles.profileStat}>
              <Text style={styles.profileStatNum}>{user.savedDestinations.length}</Text>
              <Text style={styles.profileStatLabel}>Saved</Text>
            </View>
            <View style={styles.profileStatDivider} />
            <View style={styles.profileStat}>
              <Text style={styles.profileStatNum}>{user.connectedPlatforms.length}</Text>
              <Text style={styles.profileStatLabel}>Connected</Text>
            </View>
            <View style={styles.profileStatDivider} />
            <View style={styles.profileStat}>
              <Text style={styles.profileStatNum}>0</Text>
              <Text style={styles.profileStatLabel}>Trips</Text>
            </View>
          </View>
        </View>

        {/* Connect Platforms */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Connected Accounts</Text>
          <Text style={styles.sectionSub}>Connect your social accounts to see your personalized travel feed</Text>
          <View style={styles.platformsGrid}>
            {ALL_PLATFORMS.map(platform => {
              const isConnected = user.connectedPlatforms.includes(platform);
              return (
                <TouchableOpacity
                  key={platform}
                  onPress={() => handleConnectPlatform(platform)}
                  style={[styles.platformCard, isConnected && styles.platformCardConnected]}
                  activeOpacity={0.8}
                >
                  <PlatformBadge platform={platform} size="lg" />
                  <Text style={styles.platformName}>{platform.charAt(0).toUpperCase() + platform.slice(1)}</Text>
                  <View style={[styles.platformStatus, isConnected ? styles.platformStatusConnected : styles.platformStatusDisconnected]}>
                    <Text style={styles.platformStatusText}>{isConnected ? '✓ Connected' : '+ Connect'}</Text>
                  </View>
                  {!isPremium && (
                    <Text style={styles.platformLockText}>🔒 Pro</Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
          {!isPremium && (
            <View style={styles.platformNote}>
              <Text style={styles.platformNoteText}>
                🔒 Connect your social accounts with Pro. See your personalized feed curated from people you actually follow.
              </Text>
              <Button label="Upgrade to Pro" onPress={() => triggerPaywall('social_feed')} variant="primary" size="sm" />
            </View>
          )}
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <View style={styles.settingsCard}>
            <SettingsRow icon="🔔" label="Notifications" value="On" onPress={() => {}} />
            <View style={styles.settingsDivider} />
            <SettingsRow icon="🌍" label="Preferred Regions" value="All" onPress={() => {}} />
            <View style={styles.settingsDivider} />
            <SettingsRow icon="💰" label="Budget Range" value="$$" onPress={() => {}} />
            <View style={styles.settingsDivider} />
            <SettingsRow icon="🌐" label="Language" value="English" onPress={() => {}} />
          </View>
        </View>

        {/* Account */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.settingsCard}>
            <SettingsRow icon="📧" label="Change Email" onPress={() => {}} />
            <View style={styles.settingsDivider} />
            <SettingsRow icon="🔑" label="Change Password" onPress={() => {}} />
            <View style={styles.settingsDivider} />
            <SettingsRow icon="📜" label="Terms of Service" onPress={() => {}} />
            <View style={styles.settingsDivider} />
            <SettingsRow icon="🔒" label="Privacy Policy" onPress={() => {}} />
            <View style={styles.settingsDivider} />
            <SettingsRow icon="🚪" label="Log Out" onPress={handleLogout} danger />
          </View>
        </View>

        {/* App info */}
        <View style={styles.appInfo}>
          <Text style={styles.appInfoText}>Velo Travel v1.0.0</Text>
          <Text style={styles.appInfoText}>Made for explorers everywhere 🌍</Text>
        </View>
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
    backgroundColor: Platform.OS === 'android' ? Colors.background : 'transparent',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    overflow: 'hidden',
  },
  headerTitle: {
    color: Colors.white,
    fontSize: FontSizes.xl,
    fontWeight: '900',
  },
  gateContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  gateEmoji: { fontSize: 64 },
  gateTitle: {
    color: Colors.white,
    fontSize: FontSizes['2xl'],
    fontWeight: '900',
    textAlign: 'center',
  },
  gateSub: {
    color: Colors.textSecondary,
    fontSize: FontSizes.md,
    textAlign: 'center',
    lineHeight: 24,
  },
  gateButtons: { width: '100%', gap: Spacing.sm },
  profileCard: {
    margin: Spacing.md,
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: Spacing.xs,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: Colors.white,
    fontSize: FontSizes['2xl'],
    fontWeight: '900',
  },
  tierBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.background,
  },
  profileName: {
    color: Colors.white,
    fontSize: FontSizes.xl,
    fontWeight: '800',
  },
  profileEmail: {
    color: Colors.textMuted,
    fontSize: FontSizes.sm,
  },
  tierRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: Radii.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    gap: Spacing.md,
  },
  tierLabel: {
    fontSize: FontSizes.sm,
    fontWeight: '700',
  },
  upgradeChip: {
    borderRadius: Radii.full,
    overflow: 'hidden',
  },
  upgradeChipGrad: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
  },
  upgradeChipText: {
    color: Colors.black,
    fontSize: FontSizes.xs,
    fontWeight: '900',
  },
  profileStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xl,
    marginTop: Spacing.sm,
  },
  profileStat: { alignItems: 'center', gap: 2 },
  profileStatNum: {
    color: Colors.white,
    fontSize: FontSizes.xl,
    fontWeight: '900',
  },
  profileStatLabel: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  profileStatDivider: {
    width: 1,
    height: 32,
    backgroundColor: Colors.border,
  },
  section: {
    paddingHorizontal: Spacing.md,
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    color: Colors.white,
    fontSize: FontSizes.lg,
    fontWeight: '800',
  },
  sectionSub: {
    color: Colors.textMuted,
    fontSize: FontSizes.sm,
    marginTop: -Spacing.xs,
  },
  platformsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  platformCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: Colors.surface,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    alignItems: 'center',
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  platformCardConnected: {
    borderColor: Colors.success,
    backgroundColor: '#0F2A1A',
  },
  platformName: {
    color: Colors.textPrimary,
    fontSize: FontSizes.sm,
    fontWeight: '700',
  },
  platformStatus: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radii.full,
  },
  platformStatusConnected: {
    backgroundColor: Colors.success + '30',
  },
  platformStatusDisconnected: {
    backgroundColor: Colors.primary + '20',
  },
  platformStatusText: {
    color: Colors.white,
    fontSize: FontSizes.xs,
    fontWeight: '700',
  },
  platformLockText: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  platformNote: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'flex-start',
  },
  platformNoteText: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    lineHeight: 20,
  },
  settingsCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
  },
  settingsLabel: {
    flex: 1,
    color: Colors.textPrimary,
    fontSize: FontSizes.md,
    fontWeight: '500',
  },
  settingsValue: {
    color: Colors.textMuted,
    fontSize: FontSizes.sm,
  },
  settingsArrow: {
    color: Colors.textMuted,
    fontSize: FontSizes.lg,
    fontWeight: '300',
  },
  settingsDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginLeft: Spacing.md + 20 + Spacing.md,
  },
  appInfo: {
    alignItems: 'center',
    gap: 4,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.md,
  },
  appInfoText: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
  },
});
