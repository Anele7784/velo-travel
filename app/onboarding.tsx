import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  FlatList,
  TouchableOpacity,
  Image,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Colors } from '@/constants/colors';
import { FontSizes, Radii, Spacing } from '@/constants/typography';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/authStore';
import { ONBOARDING_SLIDES } from '@/constants/mockData';

const { width: W, height: H } = Dimensions.get('window');

export default function OnboardingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { setOnboardingSeen } = useAuthStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  const goNext = () => {
    Haptics.selectionAsync();
    if (currentIndex < ONBOARDING_SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
      setCurrentIndex(prev => prev + 1);
    } else {
      handleGetStarted();
    }
  };

  const handleGetStarted = () => {
    setOnboardingSeen();
    router.replace('/(auth)/signup');
  };

  const handleSkip = () => {
    setOnboardingSeen();
    router.replace('/(auth)/login');
  };

  const isLast = currentIndex === ONBOARDING_SLIDES.length - 1;

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={ONBOARDING_SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        keyExtractor={item => item.id}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        renderItem={({ item }) => (
          <View style={{ width: W }}>
            <Image source={{ uri: item.image }} style={styles.bgImage} resizeMode="cover" />
            <LinearGradient
              colors={['rgba(10,10,15,0.1)', 'rgba(10,10,15,0.98)']}
              style={StyleSheet.absoluteFill}
              start={{ x: 0, y: 0.2 }}
              end={{ x: 0, y: 1 }}
            />
          </View>
        )}
      />

      {/* Slide content overlay — static to avoid re-render flicker */}
      <View style={[styles.contentOverlay, { paddingBottom: insets.bottom + 20 }]}>
        {/* Platform icons */}
        <View style={styles.platformRow}>
          {['📸', '🎵', '👥', '👻'].map((icon, i) => (
            <View key={i} style={styles.platformIcon}>
              <Text style={{ fontSize: 22 }}>{icon}</Text>
            </View>
          ))}
        </View>

        <View style={styles.highlight}>
          <Text style={styles.highlightText}>{ONBOARDING_SLIDES[currentIndex].highlight}</Text>
        </View>

        <Text style={styles.title}>{ONBOARDING_SLIDES[currentIndex].title}</Text>
        <Text style={styles.subtitle}>{ONBOARDING_SLIDES[currentIndex].subtitle}</Text>

        {/* Dots */}
        <View style={styles.dotsRow}>
          {ONBOARDING_SLIDES.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                i === currentIndex ? styles.dotActive : styles.dotInactive,
              ]}
            />
          ))}
        </View>

        {/* Buttons */}
        <View style={styles.buttons}>
          <Button
            label={isLast ? 'Get Started — It\'s Free' : 'Next'}
            onPress={goNext}
            variant="primary"
            size="lg"
            fullWidth
          />

          {isLast ? (
            <TouchableOpacity onPress={handleSkip}>
              <Text style={styles.loginLink}>Already have an account? <Text style={styles.loginLinkBold}>Log In</Text></Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={handleSkip}>
              <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>
          )}
        </View>

        <Text style={styles.trustText}>
          🌍 Joined by 2M+ travelers worldwide • Free forever
        </Text>
      </View>

      {/* Top skip */}
      <TouchableOpacity
        onPress={handleSkip}
        style={[styles.topSkip, { top: insets.top + 16 }]}
      >
        <Text style={styles.topSkipText}>Skip</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  bgImage: {
    width: W,
    height: H,
  },
  contentOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.xl,
    gap: Spacing.md,
    alignItems: 'center',
  },
  platformRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  platformIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  highlight: {
    backgroundColor: Colors.primary + '30',
    borderWidth: 1,
    borderColor: Colors.primary + '60',
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: Radii.full,
  },
  highlightText: {
    color: Colors.primaryLight,
    fontSize: FontSizes.xs,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  title: {
    color: Colors.white,
    fontSize: FontSizes['3xl'],
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: -0.5,
    lineHeight: 38,
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: FontSizes.md,
    textAlign: 'center',
    lineHeight: 24,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: Spacing.xs,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  dotActive: {
    width: 24,
    backgroundColor: Colors.primary,
  },
  dotInactive: {
    width: 6,
    backgroundColor: Colors.border,
  },
  buttons: {
    width: '100%',
    gap: Spacing.md,
    alignItems: 'center',
  },
  loginLink: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
  },
  loginLinkBold: {
    color: Colors.primaryLight,
    fontWeight: '700',
  },
  skipText: {
    color: Colors.textMuted,
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  trustText: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    textAlign: 'center',
  },
  topSkip: {
    position: 'absolute',
    right: Spacing.lg,
  },
  topSkipText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: FontSizes.md,
    fontWeight: '600',
  },
});
