import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/colors';
import { FontSizes, Radii, Spacing } from '@/constants/typography';
import { Button } from '@/components/ui/Button';
import { DestinationCard } from '@/components/travel/DestinationCard';
import { useAuthStore } from '@/store/authStore';
import { useTravelStore } from '@/store/travelStore';
import { MOCK_DESTINATIONS } from '@/constants/mockData';

export default function SavedScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { isAuthenticated, user, toggleSaveDestination, triggerPaywall } = useAuthStore();
  const { destinations } = useTravelStore();

  const savedIds = user?.savedDestinations ?? [];
  const savedDestinations = MOCK_DESTINATIONS.filter(d => savedIds.includes(d.id));

  if (!isAuthenticated) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.gateContainer}>
          <LinearGradient
            colors={[Colors.primary + '15', Colors.background]}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
          />
          <Text style={styles.gateEmoji}>❤️</Text>
          <Text style={styles.gateTitle}>Save Your Dream Destinations</Text>
          <Text style={styles.gateSub}>
            Create a wishlist of places you want to explore. Sign up free to start saving.
          </Text>
          <View style={styles.previewGrid}>
            {MOCK_DESTINATIONS.slice(0, 4).map(d => (
              <DestinationCard
                key={d.id}
                destination={d}
                onPress={() => router.push('/(auth)/signup')}
                size="small"
                style={{ opacity: 0.4 }}
              />
            ))}
          </View>
          <View style={styles.gateButtons}>
            <Button
              label="Sign Up Free"
              onPress={() => router.push('/(auth)/signup')}
              variant="primary"
              size="lg"
              fullWidth
            />
            <Button
              label="Log In"
              onPress={() => router.push('/(auth)/login')}
              variant="secondary"
              size="md"
              fullWidth
            />
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        {Platform.OS === 'ios' && <BlurView intensity={60} tint="dark" style={StyleSheet.absoluteFill} />}
        <Text style={styles.headerTitle}>Saved</Text>
        <Text style={styles.headerSub}>
          {savedDestinations.length === 0 ? 'Your wishlist is empty' : `${savedDestinations.length} destination${savedDestinations.length !== 1 ? 's' : ''} saved`}
        </Text>
      </View>

      {savedDestinations.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyEmoji}>🗺️</Text>
          <Text style={styles.emptyTitle}>Nothing saved yet</Text>
          <Text style={styles.emptySub}>
            Tap the ❤️ on any destination to save it here and build your travel bucket list
          </Text>
          <Button
            label="Explore Destinations"
            onPress={() => router.push('/(app)/discover')}
            variant="primary"
            size="md"
          />
        </View>
      ) : (
        <FlatList
          data={savedDestinations}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingTop: Spacing.md, paddingBottom: 120 }}
          renderItem={({ item }) => (
            <DestinationCard
              destination={item}
              onPress={() => {}}
              onSave={() => toggleSaveDestination(item.id)}
              isSaved={true}
              size="full"
              style={{ marginHorizontal: Spacing.md, marginBottom: Spacing.sm }}
            />
          )}
          showsVerticalScrollIndicator={false}
        />
      )}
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
  headerSub: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
  },
  gateContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  gateEmoji: {
    fontSize: 64,
  },
  gateTitle: {
    color: Colors.white,
    fontSize: FontSizes['2xl'],
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  gateSub: {
    color: Colors.textSecondary,
    fontSize: FontSizes.md,
    textAlign: 'center',
    lineHeight: 24,
  },
  previewGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    justifyContent: 'center',
  },
  gateButtons: {
    width: '100%',
    gap: Spacing.sm,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
    gap: Spacing.md,
  },
  emptyEmoji: {
    fontSize: 64,
  },
  emptyTitle: {
    color: Colors.white,
    fontSize: FontSizes.xl,
    fontWeight: '800',
  },
  emptySub: {
    color: Colors.textSecondary,
    fontSize: FontSizes.md,
    textAlign: 'center',
    lineHeight: 24,
  },
});
