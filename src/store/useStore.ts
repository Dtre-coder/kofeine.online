import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItemCustomization {
  [key: string]: string;
}

export interface CartItem {
  id: string;
  menuItemId: string;
  cafeId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  customizations: CartItemCustomization;
  comment: string;
}

interface AppState {
  // Cart
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateCartItemQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;

  // Favorites
  favoriteCafes: string[];
  favoriteItems: string[];
  toggleFavoriteCafe: (cafeId: string) => void;
  toggleFavoriteItem: (itemId: string) => void;
  isCafeFavorite: (cafeId: string) => boolean;
  isItemFavorite: (itemId: string) => boolean;

  // UI
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isCustomizationOpen: boolean;
  customizationItemId: string | null;
  openCustomization: (itemId: string) => void;
  closeCustomization: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Cart
      cart: [],
      addToCart: (item) =>
        set((state) => {
          const existingIndex = state.cart.findIndex(
            (ci) =>
              ci.menuItemId === item.menuItemId &&
              JSON.stringify(ci.customizations) === JSON.stringify(item.customizations) &&
              ci.comment === item.comment
          );
          if (existingIndex >= 0) {
            const newCart = [...state.cart];
            newCart[existingIndex] = {
              ...newCart[existingIndex],
              quantity: newCart[existingIndex].quantity + item.quantity,
            };
            return { cart: newCart };
          }
          return { cart: [...state.cart, item] };
        }),
      removeFromCart: (id) =>
        set((state) => ({ cart: state.cart.filter((item) => item.id !== id) })),
      updateCartItemQuantity: (id, quantity) =>
        set((state) => ({
          cart: quantity <= 0
            ? state.cart.filter((item) => item.id !== id)
            : state.cart.map((item) =>
                item.id === id ? { ...item, quantity } : item
              ),
        })),
      clearCart: () => set({ cart: [] }),
      getCartTotal: () =>
        get().cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      getCartCount: () =>
        get().cart.reduce((sum, item) => sum + item.quantity, 0),

      // Favorites
      favoriteCafes: [],
      favoriteItems: [],
      toggleFavoriteCafe: (cafeId) =>
        set((state) => ({
          favoriteCafes: state.favoriteCafes.includes(cafeId)
            ? state.favoriteCafes.filter((id) => id !== cafeId)
            : [...state.favoriteCafes, cafeId],
        })),
      toggleFavoriteItem: (itemId) =>
        set((state) => ({
          favoriteItems: state.favoriteItems.includes(itemId)
            ? state.favoriteItems.filter((id) => id !== itemId)
            : [...state.favoriteItems, itemId],
        })),
      isCafeFavorite: (cafeId) => get().favoriteCafes.includes(cafeId),
      isItemFavorite: (itemId) => get().favoriteItems.includes(itemId),

      // UI
      isCartOpen: false,
      setCartOpen: (open) => set({ isCartOpen: open }),
      isCustomizationOpen: false,
      customizationItemId: null,
      openCustomization: (itemId) =>
        set({ isCustomizationOpen: true, customizationItemId: itemId }),
      closeCustomization: () =>
        set({ isCustomizationOpen: false, customizationItemId: null }),
    }),
    {
      name: 'kofein-storage',
      partialize: (state) => ({
        cart: state.cart,
        favoriteCafes: state.favoriteCafes,
        favoriteItems: state.favoriteItems,
      }),
    }
  )
);
