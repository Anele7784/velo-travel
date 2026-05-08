import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/colors';
import { FontSizes, Radii, Spacing } from '@/constants/typography';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/authStore';
import { PREMIUM_FEATURES } from '@/constants/mockData';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  savings?: string;
  popular?: boolean;
  features: string[];
}

const PLANS: Plan[] = [
  {
    id: 'explorer',
    name: 'Explorer',
    price: '$4.99',
    period: 'month',
    features: ['Unlimited social feed', 'Save destinations', 'Basic trip planning'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$9.99',
    period: 'month',
    popular: true,
    features: ['Everything in Explorer', 'AI Trip Planner', 'Offline maps', 'Exclusive deals'],
  },
  {
    id: 'creator',
    name: 'Creator',
    price: '$59.99',
    period: 'year',
    savings: 'Save 50%',
    features: ['Everything in Pro', 'Creator analytics', 'Brand partnerships', 'Priority support'],
  },
];

interface PaywallModalProps {
  visible: boolean;
  onClose: () => void;
  trigger?: string;
}

export function PaywallModal({ visible, onClose, trigger }: PaywallModalProps) {
  const router = useRouter();
  const { isAuthenticated, upgradeTier } = useAuthStore();
  const [selectedPlan, setSelectedPlan] = React.useState('pro');
  const slideAnim = useRef(new Animated.Value(SCREEN_HEIGHT)).current;

  useEffect(() => {
    if (visible) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Animated.spring(slideAnim, {
        toValue: 0,
        damping: 20,
        stiffness: 200,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: SCREEN_HEIGHT,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  const handleUpgrade = () => {
    if (!isAuthenticated) {
      onClose();
      router.push('/(auth)/signup');
      return;
    }
    const plan = PLANS.find(p => p.id === selectedPlan);
    if (plan) {
      upgradeTier(selectedPlan as any);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onClose();
    }
  };

  const triggerMessages: Record<string, { title: string; subtitle: string }> = {
    social_feed: {
      title: 'Unlock the Full\nSocial Feed',
      subtitle: 'See every trending travel post from IG, TikTok, Facebook & Snapchat',
    },
    save_destination: {
      title: 'Save Your Dream\nDestinations',
      subtitle: 'Build your travel bucket list and get alerts when prices drop',
    },
    trip_planner: {
      title: 'Plan Trips with\nAI Intelligence',
      subtitle: 'Turn posts you love into complete itineraries in seconds',
    },
    default: {
      title: 'Unlock Velo\nPremium',
      subtitle: 'The complete travel intelligence platform trusted by 2M+ explorers',
    },
  };

  const { title, subtitle } = triggerMessages[trigger ?? 'default'] ?? triggerMessages.default;

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill}>
        <TouchableOpacity style={{ flex: 1 }} onPress={onClose} activeOpacity={1} />
      </BlurView>

      <Animated.View style={[styles.sheet, { transform: [{ translateY: slideAnim }] }]}>
        <LinearGradient
          colors={[Colors.surfaceElevated, Colors.surface]}
          style={StyleSheet.absoluteFill}
        />

        {/* Handle */}
        <View style={styles.handle} />

        <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
          {/* Header */}
          <LinearGradient
            colors={[Colors.primary, Colors.primaryDark]}
            style={styles.header}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
            <Text style={styles.headerEmoji}>✨</Text>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
          </LinearGradient>

          <View style={styles.content}>
            {/* Feature grid */}
            <View style={styles.featuresGrid}>
              {PREMIUM_FEATURES.slice(0, 6).map(f => (
                <View key={f.title} style={styles.featureItem}>
                  <Text style={styles.featureIcon}>{f.icon}</Text>
                  <Text style={styles.featureTitle}>{f.title}</Text>
                </View>
              ))}
            </View>

            {/* Plans */}
            <Text style={styles.sectionTitle}>Choose Your Plan</Text>
            <View style={styles.plansContainer}>
              {PLANS.map(plan => (
                <TouchableOpacity
                  key={plan.id}
                  onPress={() => {
                    Haptics.selectionAsync();
                    setSelectedPlan(plan.id);
                  }}
                  style={[
                    styles.planCard,
                    selectedPlan === plan.id && styles.planCardSelected,
                    plan.popular && styles.planCardPopular,
                  ]}
                >
                  {plan.popular && (
                    <View style={styles.popularBadge}>
                      <Text style={styles.popularText}>MOST POPULAR</Text>
                    </View>
                  )}
                  {plan.savings && (
                    <View style={styles.savingsBadge}>
                      <Text style={styles.savingsText}>{plan.savings}</Text>
                    </View>
                  )}
                  <View style={styles.planTop}>
                    <View>
                      <Text style={styles.planName}>{plan.name}</Text>
                      <Text style={styles.planPrice}>
                        {plan.price}<Text style={styles.planPeriod}>/{plan.period}</Text>
                      </Text>
                    </View>
                    <View style={[styles.radio, selectedPlan === plan.id && styles.radioSelected]}>
                      {selectedPlan === plan.id && <View style={styles.radioDot} />}
                    </View>
                  </View>
                  {plan.features.map(f => (
                    <Text key={f} style={styles.planFeature}>✓ {f}</Text>
                  ))}
                </TouchableOpacity>
              ))}
            </View>

            {/* CTA */}
            <View style={styles.ctaContainer}>
              <Button
                label={isAuthenticated ? `Start ${PLANS.find(p => p.id === selectedPlan)?.name ?? 'Pro'} Plan` : 'Sign Up & Unlock Premium'}
                onPress={handleUpgrade}
                variant="premium"
                size="lg"
                fullWidth
              />
              <TouchableOpacity onPress={onClose}>
                <Text style={styles.skipText}>Maybe later</Text>
              </TouchableOpacity>
              <Text style={styles.legalText}>
                Cancel anytime. No commitments. Prices in USD.
              </Text>
            </View>
          </View>
        </ScrollView>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: SCREEN_HEIGHT * 0.9,
    borderTopLeftRadius: Radii.xl,
    borderTopRightRadius: Radii.xl,
    overflow: 'hidden',
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: Spacing.sm,
    marginBottom: Spacing.sm,
    position: 'absolute',
    top: 0,
    zIndex: 10,
  },
  header: {
    padding: Spacing.xl,
    paddingTop: Spacing['2xl'],
    alignItems: 'center',
    gap: Spacing.sm,
  },
  closeButton: {
    position: 'absolute',
    top: Spacing.lg,
    right: Spacing.lg,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    color: Colors.white,
    fontSize: FontSizes.md,
    fontWeight: '700',
  },
  headerEmoji: {
    fontSize: 48,
  },
  title: {
    color: Colors.white,
    fontSize: FontSizes['2xl'],
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: FontSizes.md,
    textAlign: 'center',
    lineHeight: 22,
  },
  content: {
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  featureItem: {
    width: '30%',
    alignItems: 'center',
    gap: Spacing.xs,
    backgroundColor: Colors.surfaceElevated,
    borderRadius: Radii.md,
    padding: Spacing.sm,
  },
  featureIcon: {
    fontSize: 24,
  },
  featureTitle: {
    color: Colors.textSecondary,
    fontSize: FontSizes.xs,
    textAlign: 'center',
    fontWeight: '600',
  },
  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: FontSizes.lg,
    fontWeight: '800',
    marginBottom: -Spacing.sm,
  },
  plansContainer: {
    gap: Spacing.sm,
  },
  planCard: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    gap: Spacing.xs,
    borderWidth: 1.5,
    borderColor: Colors.border,
    position: 'relative',
  },
  planCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: '#1A1840',
  },
  planCardPopular: {
    borderColor: Colors.accentGold,
  },
  popularBadge: {
    position: 'absolute',
    top: -10,
    left: Spacing.md,
    backgroundColor: Colors.accentGold,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radii.full,
  },
  popularText: {
    color: Colors.black,
    fontSize: FontSizes.xs,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  savingsBadge: {
    position: 'absolute',
    top: -10,
    right: Spacing.md,
    backgroundColor: Colors.success,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radii.full,
  },
  savingsText: {
    color: Colors.white,
    fontSize: FontSizes.xs,
    fontWeight: '800',
  },
  planTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  planName: {
    color: Colors.textPrimary,
    fontSize: FontSizes.lg,
    fontWeight: '800',
  },
  planPrice: {
    color: Colors.primary,
    fontSize: FontSizes.xl,
    fontWeight: '900',
  },
  planPeriod: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    fontWeight: '500',
  },
  planFeature: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: Colors.primary,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary,
  },
  ctaContainer: {
    gap: Spacing.md,
    alignItems: 'center',
    paddingBottom: Spacing.xl,
  },
  skipText: {
    color: Colors.textMuted,
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  legalText: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    textAlign: 'center',
  },
});
