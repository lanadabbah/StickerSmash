import { createContext, useContext } from 'react';

export type Language = 'he' | 'ar' | 'en';
export type ThemeMode = 'light' | 'dark';

export type CartItem = {
  id: string;
  quantity: number;
};

export type AppContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  username: string | null;
  signIn: (username: string) => void;
  signOut: () => void;
  cart: CartItem[];
  addToCart: (id: string, quantity: number) => void;
  updateCartQuantity: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  ready: boolean;
  storageError: string | null;
};

const AppContext = createContext<AppContextValue | null>(null);

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}

export default AppContext;
