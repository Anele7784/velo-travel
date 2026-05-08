import { create } from 'zustand';
import { MOCK_DESTINATIONS, type Destination, type TripPlan } from '@/constants/mockData';

interface TravelState {
  destinations: Destination[];
  activeCategory: string;
  searchQuery: string;
  trips: TripPlan[];
  featuredDestination: Destination | null;

  setActiveCategory: (category: string) => void;
  setSearchQuery: (query: string) => void;
  getFilteredDestinations: () => Destination[];
  getTrendingDestinations: () => Destination[];
  getFeaturedDestinations: () => Destination[];
  addTrip: (trip: Omit<TripPlan, 'id'>) => void;
  removeTrip: (id: string) => void;
}

export const useTravelStore = create<TravelState>((set, get) => ({
  destinations: MOCK_DESTINATIONS,
  activeCategory: 'all',
  searchQuery: '',
  trips: [],
  featuredDestination: MOCK_DESTINATIONS[0],

  setActiveCategory: (category) => set({ activeCategory: category }),

  setSearchQuery: (query) => set({ searchQuery: query }),

  getFilteredDestinations: () => {
    const { destinations, activeCategory, searchQuery } = get();
    return destinations.filter(d => {
      const matchesCategory = activeCategory === 'all' || d.category === activeCategory;
      const matchesSearch = !searchQuery || d.name.toLowerCase().includes(searchQuery.toLowerCase()) || d.country.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  },

  getTrendingDestinations: () => get().destinations.filter(d => d.trending),

  getFeaturedDestinations: () => get().destinations.filter(d => d.featured),

  addTrip: (tripData) => {
    const trip: TripPlan = { ...tripData, id: 'trip_' + Date.now() };
    set(state => ({ trips: [...state.trips, trip] }));
  },

  removeTrip: (id) => {
    set(state => ({ trips: state.trips.filter(t => t.id !== id) }));
  },
}));
