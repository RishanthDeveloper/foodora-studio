import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { safeStorage } from '../utils/storage';

const DEFAULT_ADDRESSES = [
  {
    id: 'addr-home',
    label: 'Home',
    line1: '14, Habibullah Road, T. Nagar',
    city: 'Chennai',
    pincode: '600017',
    isDefault: true,
  },
  {
    id: 'addr-studio',
    label: 'Studio',
    line1: '48, 2nd Avenue, Anna Nagar',
    city: 'Chennai',
    pincode: '600040',
    isDefault: false,
  },
];

export const useUserStore = create(
  persist(
    (set, get) => ({
      favouriteRestaurantIds: ['kaveri-brass-kitchen', 'vaigai-kari-virundhu'],
      favouriteDishIds: [],
      recentlyViewedIds: [],
      recentSearches: ['Ghee Roast Dosa', 'Kothu Parotta', 'Ambur Biryani'],
      savedAddresses: DEFAULT_ADDRESSES,
      orders: [],
      preferences: {
        vegOnly: false,
        spiceTolerance: 2,
      },

      toggleFavouriteRestaurant: (id) => {
        const current = get().favouriteRestaurantIds;
        const exists = current.includes(id);
        set({
          favouriteRestaurantIds: exists
            ? current.filter((item) => item !== id)
            : [id, ...current],
        });
        return !exists;
      },

      toggleFavouriteDish: (id) => {
        const current = get().favouriteDishIds;
        const exists = current.includes(id);
        set({
          favouriteDishIds: exists
            ? current.filter((item) => item !== id)
            : [id, ...current],
        });
        return !exists;
      },

      addRecentlyViewed: (restaurantId) => {
        const filtered = get().recentlyViewedIds.filter((id) => id !== restaurantId);
        set({ recentlyViewedIds: [restaurantId, ...filtered].slice(0, 8) });
      },

      addRecentSearch: (term) => {
        const clean = term?.trim();
        if (!clean) return;
        const filtered = get().recentSearches.filter(
          (t) => t.toLowerCase() !== clean.toLowerCase()
        );
        set({ recentSearches: [clean, ...filtered].slice(0, 6) });
      },

      clearRecentSearches: () => set({ recentSearches: [] }),

      addAddress: (address) => {
        const id = `addr-${Date.now()}`;
        const next = address.isDefault
          ? get().savedAddresses.map((a) => ({ ...a, isDefault: false }))
          : get().savedAddresses;
        set({ savedAddresses: [{ ...address, id }, ...next] });
        return id;
      },

      removeAddress: (id) => {
        set({
          savedAddresses: get().savedAddresses.filter((a) => a.id !== id),
        });
      },

      setDefaultAddress: (id) => {
        set({
          savedAddresses: get().savedAddresses.map((a) => ({
            ...a,
            isDefault: a.id === id,
          })),
        });
      },

      placeDemoOrder: (order) => {
        const orderId = `FS-${Math.floor(100000 + Math.random() * 900000)}`;
        const newOrder = {
          ...order,
          id: orderId,
          createdAt: new Date().toISOString(),
          stageIndex: 0,
        };
        set({ orders: [newOrder, ...get().orders] });
        return newOrder;
      },

      updatePreferences: (partial) => {
        set({ preferences: { ...get().preferences, ...partial } });
      },
    }),
    {
      name: 'foodora-user-storage',
      storage: createJSONStorage(() => safeStorage),
    }
  )
);
