import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { safeStorage } from '../utils/storage';
import { calculateItemUnitPrice } from '../utils/pricing';

const buildSignature = (dishId, sizeId, addOnIds, instructions) => {
  const sortedAddOns = [...(addOnIds || [])].sort().join(',');
  return `${dishId}::${sizeId || 'default'}::${sortedAddOns}::${(instructions || '').trim()}`;
};

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      restaurantId: null,
      appliedCouponCode: null,

      addItem: (dish, { sizeId = null, addOnIds = [], instructions = '', quantity = 1 } = {}) => {
        const currentRestId = get().restaurantId;
        const resolvedSizeId = sizeId || dish.sizeOptions?.[0]?.id || 'regular';
        const resolvedSizeLabel =
          dish.sizeOptions?.find((s) => s.id === resolvedSizeId)?.label || 'Regular';
        const resolvedAddOns = (dish.addOns || []).filter((a) => addOnIds.includes(a.id));
        const unitPrice = calculateItemUnitPrice(dish, resolvedSizeId, addOnIds);
        const signature = buildSignature(dish.id, resolvedSizeId, addOnIds, instructions);

        // If cart has items from a different restaurant, replace cart cleanly
        const baseItems =
          currentRestId && currentRestId !== dish.restaurantId ? [] : get().items;

        const existingIndex = baseItems.findIndex((i) => i.signature === signature);
        let nextItems;
        if (existingIndex >= 0) {
          nextItems = baseItems.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: item.quantity + Math.max(1, quantity) }
              : item
          );
        } else {
          nextItems = [
            ...baseItems,
            {
              cartItemId: `${signature}::${Date.now()}`,
              signature,
              dishId: dish.id,
              restaurantId: dish.restaurantId,
              name: dish.name,
              isVeg: dish.isVeg,
              image: dish.image,
              selectedSizeId: resolvedSizeId,
              selectedSizeLabel: resolvedSizeLabel,
              selectedAddOnIds: addOnIds,
              selectedAddOnLabels: resolvedAddOns.map((a) => a.label),
              instructions: instructions.trim(),
              unitPrice,
              quantity: Math.max(1, quantity),
            },
          ];
        }

        set({
          items: nextItems,
          restaurantId: dish.restaurantId,
          appliedCouponCode:
            currentRestId && currentRestId !== dish.restaurantId
              ? null
              : get().appliedCouponCode,
        });

        return {
          replacedRestaurant: Boolean(currentRestId && currentRestId !== dish.restaurantId),
        };
      },

      updateQuantity: (cartItemId, delta) => {
        const nextItems = get()
          .items.map((item) =>
            item.cartItemId === cartItemId
              ? { ...item, quantity: item.quantity + delta }
              : item
          )
          .filter((item) => item.quantity > 0);

        set({
          items: nextItems,
          restaurantId: nextItems.length > 0 ? get().restaurantId : null,
          appliedCouponCode: nextItems.length > 0 ? get().appliedCouponCode : null,
        });
      },

      removeItem: (cartItemId) => {
        const nextItems = get().items.filter((i) => i.cartItemId !== cartItemId);
        set({
          items: nextItems,
          restaurantId: nextItems.length > 0 ? get().restaurantId : null,
          appliedCouponCode: nextItems.length > 0 ? get().appliedCouponCode : null,
        });
      },

      updateItemCustomization: (cartItemId, dish, { sizeId, addOnIds = [], instructions = '' }) => {
        const resolvedSizeId = sizeId || dish.sizeOptions?.[0]?.id || 'regular';
        const resolvedSizeLabel =
          dish.sizeOptions?.find((s) => s.id === resolvedSizeId)?.label || 'Regular';
        const resolvedAddOns = (dish.addOns || []).filter((a) => addOnIds.includes(a.id));
        const unitPrice = calculateItemUnitPrice(dish, resolvedSizeId, addOnIds);
        const signature = buildSignature(dish.id, resolvedSizeId, addOnIds, instructions);

        set({
          items: get().items.map((item) =>
            item.cartItemId === cartItemId
              ? {
                  ...item,
                  signature,
                  selectedSizeId: resolvedSizeId,
                  selectedSizeLabel: resolvedSizeLabel,
                  selectedAddOnIds: addOnIds,
                  selectedAddOnLabels: resolvedAddOns.map((a) => a.label),
                  instructions: instructions.trim(),
                  unitPrice,
                }
              : item
          ),
        });
      },

      applyCoupon: (code) => {
        set({ appliedCouponCode: code ? code.trim().toUpperCase() : null });
      },

      removeCoupon: () => set({ appliedCouponCode: null }),

      clearCart: () => set({ items: [], restaurantId: null, appliedCouponCode: null }),
    }),
    {
      name: 'foodora-cart-storage',
      storage: createJSONStorage(() => safeStorage),
    }
  )
);
