export type Platform = 'instagram' | 'tiktok' | 'facebook' | 'snapchat';
export type ContentType = 'image' | 'video' | 'reel' | 'story';

export interface SocialPost {
  id: string;
  platform: Platform;
  type: ContentType;
  author: {
    username: string;
    displayName: string;
    avatar: string;
    verified: boolean;
    followers: string;
  };
  content: {
    thumbnail: string;
    caption: string;
    likes: number;
    comments: number;
    shares: number;
    views?: number;
  };
  destination: {
    name: string;
    country: string;
    coordinates: { lat: number; lng: number };
  };
  tags: string[];
  postedAt: string;
  isPremium: boolean;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  tagline: string;
  heroImage: string;
  category: 'beach' | 'mountain' | 'city' | 'jungle' | 'desert' | 'cultural';
  rating: number;
  reviewCount: number;
  priceRange: '$' | '$$' | '$$$' | '$$$$';
  trending: boolean;
  featured: boolean;
  socialPosts: number;
  bestTime: string;
  highlights: string[];
  isPremium: boolean;
}

export interface TripPlan {
  id: string;
  name: string;
  destination: string;
  coverImage: string;
  startDate: string;
  endDate: string;
  days: number;
  budget: number;
  travelers: number;
  status: 'planning' | 'booked' | 'completed';
}

// High-quality Unsplash travel images (public domain)
const IMG = {
  santorini: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80',
  bali: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
  tokyo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
  amalfi: 'https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?w=800&q=80',
  machu: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&q=80',
  maldives: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80',
  paris: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
  kyoto: 'https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=800&q=80',
  iceland: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80',
  dubai: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
  nyc: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80',
  rio: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800&q=80',
  avatar1: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&q=80',
  avatar2: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
  avatar3: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
  avatar4: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
  avatar5: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80',
  avatar6: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&q=80',
};

export const MOCK_DESTINATIONS: Destination[] = [
  {
    id: 'd1',
    name: 'Santorini',
    country: 'Greece',
    tagline: 'Whitewashed perfection at the edge of the world',
    heroImage: IMG.santorini,
    category: 'beach',
    rating: 4.9,
    reviewCount: 12400,
    priceRange: '$$$',
    trending: true,
    featured: true,
    socialPosts: 2400000,
    bestTime: 'Apr–Oct',
    highlights: ['Oia Sunset', 'Caldera Views', 'Volcanic Beaches', 'Wine Tasting'],
    isPremium: false,
  },
  {
    id: 'd2',
    name: 'Bali',
    country: 'Indonesia',
    tagline: 'Where spirituality meets tropical paradise',
    heroImage: IMG.bali,
    category: 'jungle',
    rating: 4.8,
    reviewCount: 34200,
    priceRange: '$$',
    trending: true,
    featured: true,
    socialPosts: 5800000,
    bestTime: 'Apr–Oct',
    highlights: ['Rice Terraces', 'Temple Ceremonies', 'Surf Culture', 'Yoga Retreats'],
    isPremium: false,
  },
  {
    id: 'd3',
    name: 'Tokyo',
    country: 'Japan',
    tagline: 'The future meets ancient tradition',
    heroImage: IMG.tokyo,
    category: 'city',
    rating: 4.9,
    reviewCount: 45600,
    priceRange: '$$$',
    trending: true,
    featured: false,
    socialPosts: 9200000,
    bestTime: 'Mar–May, Oct–Nov',
    highlights: ['Shibuya Crossing', 'Street Food', 'Cherry Blossoms', 'Anime Districts'],
    isPremium: false,
  },
  {
    id: 'd4',
    name: 'Amalfi Coast',
    country: 'Italy',
    tagline: 'Cliffside villages dripping in lemon and light',
    heroImage: IMG.amalfi,
    category: 'beach',
    rating: 4.8,
    reviewCount: 18700,
    priceRange: '$$$',
    trending: false,
    featured: true,
    socialPosts: 3100000,
    bestTime: 'May–Sep',
    highlights: ['Coastal Drives', 'Limoncello', 'Boat Tours', 'Hidden Coves'],
    isPremium: true,
  },
  {
    id: 'd5',
    name: 'Machu Picchu',
    country: 'Peru',
    tagline: 'Lost city of the Inca in the clouds',
    heroImage: IMG.machu,
    category: 'cultural',
    rating: 4.9,
    reviewCount: 22300,
    priceRange: '$$',
    trending: false,
    featured: false,
    socialPosts: 1800000,
    bestTime: 'May–Oct',
    highlights: ['Inca Trail', 'Sun Gate', 'Llamas', 'Incan Architecture'],
    isPremium: true,
  },
  {
    id: 'd6',
    name: 'Maldives',
    country: 'Maldives',
    tagline: 'Overwater bungalows above crystal-clear infinity',
    heroImage: IMG.maldives,
    category: 'beach',
    rating: 4.9,
    reviewCount: 9800,
    priceRange: '$$$$',
    trending: true,
    featured: true,
    socialPosts: 4200000,
    bestTime: 'Nov–Apr',
    highlights: ['Overwater Villas', 'Snorkeling', 'Marine Life', 'Private Beaches'],
    isPremium: true,
  },
  {
    id: 'd7',
    name: 'Iceland',
    country: 'Iceland',
    tagline: 'Fire, ice, and the dancing Northern Lights',
    heroImage: IMG.iceland,
    category: 'mountain',
    rating: 4.8,
    reviewCount: 16400,
    priceRange: '$$$',
    trending: true,
    featured: false,
    socialPosts: 3600000,
    bestTime: 'Jun–Aug (midnight sun), Sep–Feb (Northern Lights)',
    highlights: ['Northern Lights', 'Geysers', 'Waterfalls', 'Glacier Hikes'],
    isPremium: true,
  },
  {
    id: 'd8',
    name: 'Kyoto',
    country: 'Japan',
    tagline: 'Ancient temples and bamboo groves in eternal stillness',
    heroImage: IMG.kyoto,
    category: 'cultural',
    rating: 4.8,
    reviewCount: 28900,
    priceRange: '$$',
    trending: false,
    featured: false,
    socialPosts: 4700000,
    bestTime: 'Mar–May, Oct–Nov',
    highlights: ['Fushimi Inari', 'Arashiyama Bamboo', 'Tea Ceremony', 'Geisha Districts'],
    isPremium: true,
  },
];

export const MOCK_SOCIAL_POSTS: SocialPost[] = [
  {
    id: 's1',
    platform: 'instagram',
    type: 'image',
    author: {
      username: 'wanderlust.maya',
      displayName: 'Maya Chen',
      avatar: IMG.avatar1,
      verified: true,
      followers: '2.4M',
    },
    content: {
      thumbnail: IMG.santorini,
      caption: 'Watching the sun melt into the Aegean from Oia. Nothing hits different. 🌅 #Santorini #Greece #TravelLife',
      likes: 487200,
      comments: 3240,
      shares: 12800,
    },
    destination: { name: 'Santorini', country: 'Greece', coordinates: { lat: 36.3932, lng: 25.4615 } },
    tags: ['santorini', 'greece', 'travel', 'sunset', 'europe'],
    postedAt: '2h ago',
    isPremium: false,
  },
  {
    id: 's2',
    platform: 'tiktok',
    type: 'video',
    author: {
      username: 'travel.with.kai',
      displayName: 'Kai Rodriguez',
      avatar: IMG.avatar2,
      verified: true,
      followers: '8.1M',
    },
    content: {
      thumbnail: IMG.bali,
      caption: 'Morning rituals in Ubud 🌺 This is why I left my corporate job. Full Bali guide in bio! #Bali #Indonesia #DigitalNomad',
      likes: 2100000,
      comments: 18400,
      shares: 94200,
      views: 18700000,
    },
    destination: { name: 'Bali', country: 'Indonesia', coordinates: { lat: -8.4095, lng: 115.1889 } },
    tags: ['bali', 'indonesia', 'digitalnomad', 'travel', 'ubud'],
    postedAt: '5h ago',
    isPremium: false,
  },
  {
    id: 's3',
    platform: 'facebook',
    type: 'image',
    author: {
      username: 'TheRoamingCouple',
      displayName: 'The Roaming Couple',
      avatar: IMG.avatar3,
      verified: true,
      followers: '1.2M',
    },
    content: {
      thumbnail: IMG.tokyo,
      caption: 'Tokyo after midnight is a completely different city. The neon, the quiet streets, the vending machine ramen — pure magic. Where to next? 🗼',
      likes: 94300,
      comments: 7810,
      shares: 23400,
    },
    destination: { name: 'Tokyo', country: 'Japan', coordinates: { lat: 35.6762, lng: 139.6503 } },
    tags: ['tokyo', 'japan', 'nightlife', 'travel', 'asia'],
    postedAt: '1d ago',
    isPremium: false,
  },
  {
    id: 's4',
    platform: 'snapchat',
    type: 'story',
    author: {
      username: 'nomad.zara',
      displayName: 'Zara Travels',
      avatar: IMG.avatar4,
      verified: false,
      followers: '340K',
    },
    content: {
      thumbnail: IMG.amalfi,
      caption: 'Rented a scooter and drove the entire Amalfi Coast. Almost died. Worth it. 🛵💨 #AmalfiCoast #Italy',
      likes: 48200,
      comments: 1200,
      shares: 6700,
      views: 920000,
    },
    destination: { name: 'Amalfi Coast', country: 'Italy', coordinates: { lat: 40.6340, lng: 14.6026 } },
    tags: ['amalfi', 'italy', 'roadtrip', 'travel', 'europe'],
    postedAt: '3h ago',
    isPremium: false,
  },
  {
    id: 's5',
    platform: 'instagram',
    type: 'reel',
    author: {
      username: 'adventure.alex',
      displayName: 'Alex Monroe',
      avatar: IMG.avatar5,
      verified: true,
      followers: '4.7M',
    },
    content: {
      thumbnail: IMG.iceland,
      caption: 'First time seeing Northern Lights and I literally cried. Iceland, you absolute masterpiece. 🌌 Aurora season is HERE.',
      likes: 1240000,
      comments: 24700,
      shares: 187000,
      views: 22400000,
    },
    destination: { name: 'Iceland', country: 'Iceland', coordinates: { lat: 64.9631, lng: -19.0208 } },
    tags: ['iceland', 'northernlights', 'aurora', 'travel', 'bucketlist'],
    postedAt: '6h ago',
    isPremium: true,
  },
  {
    id: 's6',
    platform: 'tiktok',
    type: 'video',
    author: {
      username: 'luxe.traveler',
      displayName: 'Sofia Laurent',
      avatar: IMG.avatar6,
      verified: true,
      followers: '6.2M',
    },
    content: {
      thumbnail: IMG.maldives,
      caption: 'POV: Your bedroom is the Indian Ocean 🌊 This overwater bungalow costs LESS than you think. Full breakdown on my blog. #Maldives #LuxuryTravel',
      likes: 3400000,
      comments: 42100,
      shares: 234000,
      views: 45800000,
    },
    destination: { name: 'Maldives', country: 'Maldives', coordinates: { lat: 3.2028, lng: 73.2207 } },
    tags: ['maldives', 'luxury', 'overwater', 'travel', 'paradise'],
    postedAt: '12h ago',
    isPremium: true,
  },
  {
    id: 's7',
    platform: 'facebook',
    type: 'image',
    author: {
      username: 'GlobalWanderers',
      displayName: 'Global Wanderers',
      avatar: IMG.avatar2,
      verified: true,
      followers: '3.8M',
    },
    content: {
      thumbnail: IMG.paris,
      caption: 'Proof that Paris in the rain is still the most romantic city on earth. 🌧️💕 Share this with someone you\'d love to take here!',
      likes: 218000,
      comments: 9400,
      shares: 87000,
    },
    destination: { name: 'Paris', country: 'France', coordinates: { lat: 48.8566, lng: 2.3522 } },
    tags: ['paris', 'france', 'romance', 'travel', 'europe'],
    postedAt: '2d ago',
    isPremium: true,
  },
  {
    id: 's8',
    platform: 'snapchat',
    type: 'story',
    author: {
      username: 'kyoto.dreams',
      displayName: 'Hana Yuki',
      avatar: IMG.avatar3,
      verified: false,
      followers: '180K',
    },
    content: {
      thumbnail: IMG.kyoto,
      caption: 'Fushimi Inari at 5am before the tourists arrive. 10,000 torii gates, just me and the foxes 🦊 #Kyoto #Japan #HiddenJapan',
      likes: 124000,
      comments: 3800,
      shares: 28000,
      views: 2100000,
    },
    destination: { name: 'Kyoto', country: 'Japan', coordinates: { lat: 35.0116, lng: 135.7681 } },
    tags: ['kyoto', 'japan', 'fushimiinari', 'travel', 'asia'],
    postedAt: '1d ago',
    isPremium: true,
  },
];

export const TRENDING_TAGS = [
  { tag: 'solotraveler', count: '48.2M' },
  { tag: 'budgettravel', count: '31.7M' },
  { tag: 'luxurytravel', count: '92.4M' },
  { tag: 'digitalnomad', count: '67.1M' },
  { tag: 'backpacking', count: '24.8M' },
  { tag: 'vanlife', count: '18.3M' },
  { tag: 'sustainabletravel', count: '12.9M' },
];

export const CATEGORIES = [
  { id: 'all', label: 'All', emoji: '🌍' },
  { id: 'beach', label: 'Beach', emoji: '🏖️' },
  { id: 'mountain', label: 'Mountain', emoji: '🏔️' },
  { id: 'city', label: 'City', emoji: '🌆' },
  { id: 'cultural', label: 'Culture', emoji: '🏛️' },
  { id: 'jungle', label: 'Jungle', emoji: '🌿' },
  { id: 'desert', label: 'Desert', emoji: '🏜️' },
];

export const ONBOARDING_SLIDES = [
  {
    id: '1',
    title: 'Your World,\nOne Feed',
    subtitle: 'Travel inspiration from Instagram, TikTok, Facebook, and Snapchat — all in one beautiful stream.',
    image: IMG.bali,
    highlight: 'ALL 4 PLATFORMS',
  },
  {
    id: '2',
    title: 'Discover What\nGoes Viral',
    subtitle: 'See the most-shared travel content before everyone else. Stay ahead of every trend.',
    image: IMG.iceland,
    highlight: 'TRENDING FIRST',
  },
  {
    id: '3',
    title: 'Plan Trips\nWith AI',
    subtitle: 'Turn social media posts you love into fully planned itineraries. From scroll to suitcase in minutes.',
    image: IMG.tokyo,
    highlight: 'AI-POWERED',
  },
];

export const PREMIUM_FEATURES = [
  { icon: '🔓', title: 'Unlimited Social Feed', description: 'All posts from all 4 platforms' },
  { icon: '🤖', title: 'AI Trip Planner', description: 'Build itineraries from posts you love' },
  { icon: '💾', title: 'Save & Organize', description: 'Build your dream travel bucket list' },
  { icon: '🔔', title: 'Destination Alerts', description: 'Get notified when your dream spot trends' },
  { icon: '📍', title: 'Offline Maps', description: 'Navigate without data abroad' },
  { icon: '🎯', title: 'Exclusive Deals', description: 'Partner discounts up to 40% off' },
  { icon: '👥', title: 'Travel Community', description: 'Connect with 2M+ travel creators' },
  { icon: '📊', title: 'Creator Analytics', description: 'See what content performs where' },
];
