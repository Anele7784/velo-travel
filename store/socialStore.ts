import { create } from 'zustand';
import { MOCK_SOCIAL_POSTS, type SocialPost, type Platform } from '@/constants/mockData';

interface SocialState {
  posts: SocialPost[];
  activePlatforms: Platform[];
  activeCategory: string;
  isRefreshing: boolean;
  likedPosts: string[];

  setActivePlatforms: (platforms: Platform[]) => void;
  togglePlatform: (platform: Platform) => void;
  setActiveCategory: (category: string) => void;
  refresh: () => Promise<void>;
  toggleLike: (postId: string) => void;
  getFilteredPosts: () => SocialPost[];
}

const ALL_PLATFORMS: Platform[] = ['instagram', 'tiktok', 'facebook', 'snapchat'];

export const useSocialStore = create<SocialState>((set, get) => ({
  posts: MOCK_SOCIAL_POSTS,
  activePlatforms: ALL_PLATFORMS,
  activeCategory: 'all',
  isRefreshing: false,
  likedPosts: [],

  setActivePlatforms: (platforms) => set({ activePlatforms: platforms }),

  togglePlatform: (platform) => {
    const { activePlatforms } = get();
    if (activePlatforms.includes(platform)) {
      if (activePlatforms.length === 1) return; // keep at least one
      set({ activePlatforms: activePlatforms.filter(p => p !== platform) });
    } else {
      set({ activePlatforms: [...activePlatforms, platform] });
    }
  },

  setActiveCategory: (category) => set({ activeCategory: category }),

  refresh: async () => {
    set({ isRefreshing: true });
    await new Promise(r => setTimeout(r, 1500));
    // In production: fetch from aggregation backend
    set({ isRefreshing: false });
  },

  toggleLike: (postId) => {
    const { likedPosts } = get();
    set({
      likedPosts: likedPosts.includes(postId)
        ? likedPosts.filter(id => id !== postId)
        : [...likedPosts, postId],
    });
  },

  getFilteredPosts: () => {
    const { posts, activePlatforms } = get();
    return posts.filter(p => activePlatforms.includes(p.platform));
  },
}));
