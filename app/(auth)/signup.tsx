import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '@/constants/colors';
import { FontSizes, Radii, Spacing } from '@/constants/typography';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/authStore';

const BG_IMAGE = 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80';

export default function SignupScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { signup, isLoading } = useAuthStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignup = async () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('Please fill in all fields');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setError('');
    try {
      await signup(email.trim(), password, name.trim());
      router.replace('/(app)/discover');
    } catch (e) {
      setError('Something went wrong. Please try again.');
    }
  };

  const handleSocialLogin = (platform: string) => {
    // In production: trigger platform OAuth flow
    handleSignup();
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: BG_IMAGE }} style={styles.bgImage} resizeMode="cover" />
      <LinearGradient
        colors={['rgba(10,10,15,0.6)', 'rgba(10,10,15,1)']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 0.5 }}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Back */}
          <TouchableOpacity onPress={() => router.back()} style={styles.back}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          {/* Header */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <LinearGradient
                colors={[Colors.primary, Colors.primaryDark]}
                style={styles.logo}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={{ fontSize: 32 }}>✈️</Text>
              </LinearGradient>
            </View>
            <Text style={styles.title}>Join Velo Free</Text>
            <Text style={styles.subtitle}>
              Discover travel inspiration from Instagram, TikTok, Facebook & Snapchat — all in one place.
            </Text>
          </View>

          {/* Free perks */}
          <View style={styles.perksRow}>
            {['🌍 Discover destinations', '📱 Browse social content', '🔥 See trending places'].map(p => (
              <View key={p} style={styles.perk}>
                <Text style={styles.perkText}>{p}</Text>
              </View>
            ))}
          </View>

          {/* Social signup */}
          <View style={styles.socialButtons}>
            {[
              { label: 'Continue with Google', icon: '🌐', color: Colors.surfaceElevated },
              { label: 'Continue with Apple', icon: '🍎', color: Colors.surfaceElevated },
            ].map(btn => (
              <TouchableOpacity
                key={btn.label}
                onPress={() => handleSocialLogin(btn.label)}
                style={[styles.socialBtn, { backgroundColor: btn.color }]}
              >
                <Text style={{ fontSize: 20 }}>{btn.icon}</Text>
                <Text style={styles.socialBtnText}>{btn.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or sign up with email</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Form */}
          <View style={styles.form}>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>Your Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Alex Explorer"
                placeholderTextColor={Colors.textMuted}
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
                autoCorrect={false}
              />
            </View>

            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>Email Address</Text>
              <TextInput
                style={styles.input}
                placeholder="you@example.com"
                placeholderTextColor={Colors.textMuted}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>Password</Text>
              <TextInput
                style={styles.input}
                placeholder="6+ characters"
                placeholderTextColor={Colors.textMuted}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            <Button
              label="Create Free Account"
              onPress={handleSignup}
              variant="primary"
              size="lg"
              loading={isLoading}
              fullWidth
            />

            <Text style={styles.legalText}>
              By signing up, you agree to our{' '}
              <Text style={styles.legalLink}>Terms of Service</Text>
              {' '}and{' '}
              <Text style={styles.legalLink}>Privacy Policy</Text>.
            </Text>
          </View>

          {/* Login link */}
          <TouchableOpacity onPress={() => router.replace('/(auth)/login')} style={styles.loginRow}>
            <Text style={styles.loginText}>Already have an account? </Text>
            <Text style={styles.loginLink}>Log In</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  bgImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 280,
  },
  scrollContent: {
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  back: {
    alignSelf: 'flex-start',
  },
  backText: {
    color: Colors.textSecondary,
    fontSize: FontSizes.md,
    fontWeight: '600',
  },
  header: {
    alignItems: 'center',
    gap: Spacing.sm,
  },
  logoContainer: {
    marginBottom: Spacing.xs,
  },
  logo: {
    width: 72,
    height: 72,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: Colors.white,
    fontSize: FontSizes['2xl'],
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    textAlign: 'center',
    lineHeight: 22,
  },
  perksRow: {
    gap: Spacing.sm,
  },
  perk: {
    backgroundColor: Colors.surface,
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  perkText: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  socialButtons: {
    gap: Spacing.sm,
  },
  socialBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    padding: Spacing.md,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  socialBtnText: {
    color: Colors.textPrimary,
    fontSize: FontSizes.md,
    fontWeight: '600',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.border,
  },
  dividerText: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  form: {
    gap: Spacing.md,
  },
  inputWrapper: {
    gap: Spacing.xs,
  },
  inputLabel: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    fontWeight: '600',
    marginLeft: 4,
  },
  input: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    color: Colors.white,
    fontSize: FontSizes.md,
  },
  errorText: {
    color: Colors.accent,
    fontSize: FontSizes.sm,
    textAlign: 'center',
    fontWeight: '600',
  },
  legalText: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    textAlign: 'center',
    lineHeight: 18,
  },
  legalLink: {
    color: Colors.primaryLight,
    fontWeight: '600',
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    color: Colors.textSecondary,
    fontSize: FontSizes.md,
  },
  loginLink: {
    color: Colors.primaryLight,
    fontSize: FontSizes.md,
    fontWeight: '700',
  },
});
