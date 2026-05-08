import { create } from 'zustand';

export type SubscriptionTier = 'free' | 'explorer' | 'pro' | 'creator';

export interface User {
  id: string;
  email: string;
  displayName: string;
  avatar?: string;
  tier: SubscriptionTier;
  connectedPlatforms: string[];
  savedDestinations: string[];
  joinedAt: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  hasSeenOnboarding: boolean;
  showPaywall: boolean;
  paywallTrigger: string;

  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  setOnboardingSeen: () => void;
  triggerPaywall: (reason: string) => void;
  dismissPaywall: () => void;
  upgradeTier: (tier: SubscriptionTier) => void;
  connectPlatform: (platform: string) => void;
  disconnectPlatform: (platform: string) => void;
  toggleSaveDestination: (destinationId: string) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  hasSeenOnboarding: false,
  showPaywall: false,
  paywallTrigger: '',

  login: async (email: string, _password: string) => {
    set({ isLoading: true });
    await new Promise(r => setTimeout(r, 1200));
    set({
      isLoading: false,
      isAuthenticated: true,
      user: {
        id: 'user_' + Date.now(),
        email,
        displayName: email.split('@')[0],
        tier: 'free',
        connectedPlatforms: [],
        savedDestinations: [],
        joinedAt: new Date().toISOString(),
      },
    });
  },

  signup: async (email: string, _password: string, name: string) => {
    set({ isLoading: true });
    await new Promise(r => setTimeout(r, 1400));
    set({
      isLoading: false,
      isAuthenticated: true,
      user: {
        id: 'user_' + Date.now(),
        email,
        displayName: name,
        tier: 'free',
        connectedPlatforms: [],
        savedDestinations: [],
        joinedAt: new Date().toISOString(),
      },
    });
  },

  logout: () => set({ user: null, isAuthenticated: false }),

  setOnboardingSeen: () => set({ hasSeenOnboarding: true }),

  triggerPaywall: (reason: string) => set({ showPaywall: true, paywallTrigger: reason }),

  dismissPaywall: () => set({ showPaywall: false, paywallTrigger: '' }),

  upgradeTier: (tier: SubscriptionTier) => {
    const { user } = get();
    if (!user) return;
    set({ user: { ...user, tier }, showPaywall: false });
  },

  connectPlatform: (platform: string) => {
    const { user } = get();
    if (!user) return;
    const platforms = [...new Set([...user.connectedPlatforms, platform])];
    set({ user: { ...user, connectedPlatforms: platforms } });
  },

  disconnectPlatform: (platform: string) => {
    const { user } = get();
    if (!user) return;
    set({ user: { ...user, connectedPlatforms: user.connectedPlatforms.filter(p => p !== platform) } });
  },

  toggleSaveDestination: (destinationId: string) => {
    const { user } = get();
    if (!user) return;
    const saved = user.savedDestinations.includes(destinationId)
      ? user.savedDestinations.filter(id => id !== destinationId)
      : [...user.savedDestinations, destinationId];
    set({ user: { ...user, savedDestinations: saved } });
  },
}));
