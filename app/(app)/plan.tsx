import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Colors } from '@/constants/colors';
import { FontSizes, Radii, Spacing } from '@/constants/typography';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/authStore';
import { useTravelStore } from '@/store/travelStore';
import { MOCK_DESTINATIONS } from '@/constants/mockData';

interface AIItineraryItem {
  day: number;
  title: string;
  items: string[];
}

const AI_SAMPLE_ITINERARY: AIItineraryItem[] = [
  {
    day: 1,
    title: 'Arrival & Oia Exploration',
    items: ['Arrive at Santorini Airport', 'Check in to clifftop hotel', 'Explore Oia village', 'Watch the famous sunset from the castle ruins', 'Dinner at a cliffside taverna'],
  },
  {
    day: 2,
    title: 'Caldera & Wine',
    items: ['Morning caldera boat tour', 'Swim at Red Beach', 'Visit local winery for tasting', 'Evening in Fira town', 'Cocktails with volcano views'],
  },
  {
    day: 3,
    title: 'Hidden Gems',
    items: ['Early hike from Fira to Oia (8km)', 'Perissa Black Sand Beach', 'Ancient Thera archaeological site', 'Fresh seafood lunch by the water', 'Spa afternoon'],
  },
];

function TripCard({ trip, onRemove }: { trip: any; onRemove: () => void }) {
  return (
    <View style={styles.tripCard}>
      <LinearGradient
        colors={[Colors.primary + '30', Colors.surface]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      <View style={styles.tripCardContent}>
        <View style={styles.tripCardHeader}>
          <Text style={styles.tripCardTitle}>{trip.name}</Text>
          <TouchableOpacity onPress={onRemove} style={styles.tripRemoveBtn}>
            <Text style={styles.tripRemoveText}>✕</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.tripDest}>📍 {trip.destination}</Text>
        <View style={styles.tripMeta}>
          <View style={styles.tripMetaItem}>
            <Text style={styles.tripMetaLabel}>Duration</Text>
            <Text style={styles.tripMetaValue}>{trip.days} days</Text>
          </View>
          <View style={styles.tripMetaItem}>
            <Text style={styles.tripMetaLabel}>Travelers</Text>
            <Text style={styles.tripMetaValue}>{trip.travelers}</Text>
          </View>
          <View style={styles.tripMetaItem}>
            <Text style={styles.tripMetaLabel}>Budget</Text>
            <Text style={styles.tripMetaValue}>${trip.budget}</Text>
          </View>
        </View>
        <View style={[styles.statusBadge, trip.status === 'booked' ? styles.statusBooked : styles.statusPlanning]}>
          <Text style={styles.statusText}>{trip.status === 'booked' ? '✅ Booked' : '📝 Planning'}</Text>
        </View>
      </View>
    </View>
  );
}

export default function PlanScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { isAuthenticated, user, triggerPaywall } = useAuthStore();
  const { trips, addTrip, removeTrip } = useTravelStore();
  const isPremium = user?.tier !== 'free' && user?.tier !== undefined;

  const [showAIModal, setShowAIModal] = useState(false);
  const [aiPrompt, setAIPrompt] = useState('');
  const [aiLoading, setAILoading] = useState(false);
  const [aiResult, setAIResult] = useState<AIItineraryItem[] | null>(null);

  const handleAIGenerate = async () => {
    if (!isAuthenticated) {
      router.push('/(auth)/signup');
      return;
    }
    if (!isPremium) {
      triggerPaywall('trip_planner');
      return;
    }
    setAILoading(true);
    await new Promise(r => setTimeout(r, 2000));
    setAIResult(AI_SAMPLE_ITINERARY);
    setAILoading(false);
  };

  const handleSaveTrip = () => {
    if (!isAuthenticated) {
      router.push('/(auth)/signup');
      return;
    }
    addTrip({
      name: aiPrompt || 'Santorini Escape',
      destination: 'Santorini, Greece',
      coverImage: MOCK_DESTINATIONS[0].heroImage,
      startDate: '2026-06-15',
      endDate: '2026-06-18',
      days: 3,
      budget: 2400,
      travelers: 2,
      status: 'planning',
    });
    setAIResult(null);
    setAIPrompt('');
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const aiSuggestions = [
    '7 days in Bali on a $2000 budget',
    'Romantic 5-day Italy road trip',
    'Tokyo anime & food adventure',
    'Budget backpacking Southeast Asia 2 weeks',
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        {Platform.OS === 'ios' && <BlurView intensity={60} tint="dark" style={StyleSheet.absoluteFill} />}
        <Text style={styles.headerTitle}>Trip Planner</Text>
        <Text style={styles.headerSub}>Plan your next adventure with AI</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* AI Planner Section */}
        <View style={styles.section}>
          <LinearGradient
            colors={[Colors.primary + '20', Colors.surfaceElevated]}
            style={styles.aiCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.aiCardHeader}>
              <Text style={styles.aiCardEmoji}>🤖</Text>
              <View>
                <Text style={styles.aiCardTitle}>AI Trip Generator</Text>
                <Text style={styles.aiCardSub}>{isPremium ? 'Pro Feature Active' : 'Pro Feature'}</Text>
              </View>
              {!isPremium && (
                <View style={styles.proBadge}>
                  <LinearGradient colors={['#FFD700', '#FF8C00']} style={styles.proBadgeGrad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                    <Text style={styles.proBadgeText}>PRO</Text>
                  </LinearGradient>
                </View>
              )}
            </View>

            <Text style={styles.aiDescription}>
              Describe your dream trip and AI will generate a complete day-by-day itinerary, including accommodation, activities, and budget estimates.
            </Text>

            <View style={styles.aiInputWrapper}>
              <TextInput
                style={styles.aiInput}
                placeholder="e.g. 5 days in Japan for two people, $3000 budget, love food and temples"
                placeholderTextColor={Colors.textMuted}
                value={aiPrompt}
                onChangeText={setAIPrompt}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>

            {/* Suggestions */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.suggestionsRow}>
              {aiSuggestions.map(s => (
                <TouchableOpacity key={s} onPress={() => setAIPrompt(s)} style={styles.suggestionChip}>
                  <Text style={styles.suggestionText}>{s}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Button
              label={aiLoading ? 'Generating...' : isPremium ? '✨ Generate Itinerary' : '🔒 Upgrade to Generate'}
              onPress={handleAIGenerate}
              variant={isPremium ? 'primary' : 'premium'}
              size="md"
              loading={aiLoading}
              fullWidth
            />
          </LinearGradient>
        </View>

        {/* AI Result */}
        {aiResult && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>✨ Your Itinerary</Text>
              <TouchableOpacity onPress={handleSaveTrip} style={styles.saveItineraryBtn}>
                <Text style={styles.saveItineraryText}>Save Trip</Text>
              </TouchableOpacity>
            </View>
            {aiResult.map(day => (
              <View key={day.day} style={styles.dayCard}>
                <View style={styles.dayHeader}>
                  <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={styles.dayBadge} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                    <Text style={styles.dayBadgeText}>Day {day.day}</Text>
                  </LinearGradient>
                  <Text style={styles.dayTitle}>{day.title}</Text>
                </View>
                {day.items.map((item, i) => (
                  <View key={i} style={styles.dayItem}>
                    <View style={styles.dayItemDot} />
                    <Text style={styles.dayItemText}>{item}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        )}

        {/* My Trips */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Trips</Text>
            <Text style={styles.tripCount}>{trips.length} planned</Text>
          </View>

          {trips.length === 0 ? (
            <View style={styles.emptyTrips}>
              <Text style={styles.emptyTripsEmoji}>✈️</Text>
              <Text style={styles.emptyTripsTitle}>No trips yet</Text>
              <Text style={styles.emptyTripsSub}>Generate your first AI itinerary or browse destinations</Text>
              <Button
                label="Browse Destinations"
                onPress={() => router.push('/(app)/discover')}
                variant="secondary"
                size="md"
              />
            </View>
          ) : (
            trips.map(trip => (
              <TripCard key={trip.id} trip={trip} onRemove={() => removeTrip(trip.id)} />
            ))
          )}
        </View>

        {/* Feature highlights if not premium */}
        {!isPremium && (
          <View style={styles.section}>
            <View style={styles.upgradeCard}>
              <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={StyleSheet.absoluteFill} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} />
              <Text style={styles.upgradeTitle}>Unlock the Full Trip Planner</Text>
              <View style={styles.upgradeFeatures}>
                {[
                  '🤖 AI-generated day-by-day itineraries',
                  '💰 Smart budget breakdown',
                  '🏨 Accommodation recommendations',
                  '🍜 Restaurant & activity suggestions',
                  '📍 Offline maps & navigation',
                  '🎯 Exclusive travel deals',
                ].map(f => (
                  <Text key={f} style={styles.upgradeFeatureText}>{f}</Text>
                ))}
              </View>
              <Button
                label="Upgrade to Pro"
                onPress={() => triggerPaywall('trip_planner')}
                variant="premium"
                size="md"
                fullWidth
              />
            </View>
          </View>
        )}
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
  headerSub: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
  },
  section: {
    marginTop: Spacing.lg,
    paddingHorizontal: Spacing.md,
    gap: Spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: Colors.white,
    fontSize: FontSizes.lg,
    fontWeight: '800',
  },
  tripCount: {
    color: Colors.textMuted,
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  aiCard: {
    borderRadius: Radii.xl,
    padding: Spacing.lg,
    gap: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.primary + '40',
    overflow: 'hidden',
  },
  aiCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  aiCardEmoji: {
    fontSize: 32,
  },
  aiCardTitle: {
    color: Colors.white,
    fontSize: FontSizes.lg,
    fontWeight: '800',
  },
  aiCardSub: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  proBadge: {
    marginLeft: 'auto',
    borderRadius: Radii.full,
    overflow: 'hidden',
  },
  proBadgeGrad: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
  },
  proBadgeText: {
    color: Colors.black,
    fontSize: FontSizes.xs,
    fontWeight: '900',
    letterSpacing: 1,
  },
  aiDescription: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    lineHeight: 22,
  },
  aiInputWrapper: {
    backgroundColor: Colors.background,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  aiInput: {
    color: Colors.white,
    fontSize: FontSizes.sm,
    padding: Spacing.md,
    minHeight: 80,
  },
  suggestionsRow: {
    gap: Spacing.sm,
    paddingBottom: Spacing.xs,
  },
  suggestionChip: {
    backgroundColor: Colors.surface,
    borderRadius: Radii.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm - 2,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  suggestionText: {
    color: Colors.textSecondary,
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  dayCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dayHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  dayBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radii.full,
  },
  dayBadgeText: {
    color: Colors.white,
    fontSize: FontSizes.xs,
    fontWeight: '800',
  },
  dayTitle: {
    color: Colors.white,
    fontSize: FontSizes.md,
    fontWeight: '700',
  },
  dayItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    paddingLeft: Spacing.xs,
  },
  dayItemDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
    marginTop: 7,
  },
  dayItemText: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    flex: 1,
    lineHeight: 20,
  },
  saveItineraryBtn: {
    backgroundColor: Colors.primary + '30',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  saveItineraryText: {
    color: Colors.primaryLight,
    fontSize: FontSizes.sm,
    fontWeight: '700',
  },
  emptyTrips: {
    alignItems: 'center',
    padding: Spacing.xl,
    gap: Spacing.md,
    backgroundColor: Colors.surface,
    borderRadius: Radii.xl,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  emptyTripsEmoji: {
    fontSize: 52,
  },
  emptyTripsTitle: {
    color: Colors.white,
    fontSize: FontSizes.lg,
    fontWeight: '800',
  },
  emptyTripsSub: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    textAlign: 'center',
  },
  tripCard: {
    borderRadius: Radii.lg,
    overflow: 'hidden',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tripCardContent: {
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  tripCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tripCardTitle: {
    color: Colors.white,
    fontSize: FontSizes.lg,
    fontWeight: '800',
  },
  tripRemoveBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tripRemoveText: {
    color: Colors.textMuted,
    fontSize: FontSizes.sm,
  },
  tripDest: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  tripMeta: {
    flexDirection: 'row',
    gap: Spacing.xl,
  },
  tripMetaItem: {
    gap: 2,
  },
  tripMetaLabel: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  tripMetaValue: {
    color: Colors.white,
    fontSize: FontSizes.sm,
    fontWeight: '700',
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radii.full,
  },
  statusBooked: {
    backgroundColor: '#0F2A1A',
  },
  statusPlanning: {
    backgroundColor: '#1A1340',
  },
  statusText: {
    fontSize: FontSizes.xs,
    fontWeight: '700',
    color: Colors.white,
  },
  upgradeCard: {
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    gap: Spacing.md,
    overflow: 'hidden',
    alignItems: 'center',
  },
  upgradeTitle: {
    color: Colors.white,
    fontSize: FontSizes.xl,
    fontWeight: '900',
    textAlign: 'center',
  },
  upgradeFeatures: {
    gap: Spacing.sm,
    width: '100%',
  },
  upgradeFeatureText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: FontSizes.sm,
    fontWeight: '500',
  },
});
