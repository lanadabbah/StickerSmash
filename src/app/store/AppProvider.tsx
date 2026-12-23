import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { PropsWithChildren, useEffect, useState } from 'react';
import AppContext, { CartItem, Language, ThemeMode } from './AppContext';

const STORAGE_KEYS = {
  language: '@lahma/language',
  theme: '@lahma/theme',
  username: '@lahma/demo-user',
  cart: '@lahma/cart',
};

function isLanguage(value: string | null): value is Language {
  return value === 'he' || value === 'ar' || value === 'en';
}

function isTheme(value: string | null): value is ThemeMode {
  return value === 'light' || value === 'dark';
}

function isCart(value: unknown): value is CartItem[] {
  return Array.isArray(value) && value.every(item =>
    item !== null &&
    typeof item === 'object' &&
    typeof item.id === 'string' &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0
  );
}

export default function AppProvider({ children }: PropsWithChildren) {
  const [language, setLanguage] = useState<Language>('he');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [username, setUsername] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function hydrate() {
      try {
        const [savedLanguage, savedTheme, savedUsername, savedCart] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.language),
          AsyncStorage.getItem(STORAGE_KEYS.theme),
          AsyncStorage.getItem(STORAGE_KEYS.username),
          AsyncStorage.getItem(STORAGE_KEYS.cart),
        ]);

        if (!active) return;
        if (isLanguage(savedLanguage)) setLanguage(savedLanguage);
        if (isTheme(savedTheme)) setTheme(savedTheme);
        if (savedUsername) setUsername(savedUsername);
        if (savedCart) {
          const parsedCart: unknown = JSON.parse(savedCart);
          if (isCart(parsedCart)) setCart(parsedCart);
        }
      } catch {
        if (active) setStorageError('Could not load saved app data.');
      } finally {
        if (active) setReady(true);
      }
    }

    void hydrate();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    AsyncStorage.multiSet([
      [STORAGE_KEYS.language, language],
      [STORAGE_KEYS.theme, theme],
      [STORAGE_KEYS.cart, JSON.stringify(cart)],
    ]).catch(() => setStorageError('Could not save your app settings.'));
  }, [cart, language, ready, theme]);

  useEffect(() => {
    if (!ready) return;
    const operation = username
      ? AsyncStorage.setItem(STORAGE_KEYS.username, username)
      : AsyncStorage.removeItem(STORAGE_KEYS.username);
    operation.catch(() => setStorageError('Could not save your demo session.'));
  }, [ready, username]);

  const addToCart = (id: string, quantity: number) => {
    setCart(current => {
      const existing = current.find(item => item.id === id);
      return existing
        ? current.map(item => item.id === id
          ? { ...item, quantity: item.quantity + quantity }
          : item)
        : [...current, { id, quantity }];
    });
  };

  const updateCartQuantity = (id: string, quantity: number) => {
    setCart(current => quantity > 0
      ? current.map(item => item.id === id ? { ...item, quantity } : item)
      : current.filter(item => item.id !== id));
  };

  const toggleTheme = () => {
    setTheme(current => current === 'dark' ? 'light' : 'dark');
  };

  return (
    <AppContext.Provider value={{
      language,
      setLanguage,
      theme,
      toggleTheme,
      username,
      signIn: setUsername,
      signOut: () => setUsername(null),
      cart,
      addToCart,
      updateCartQuantity,
      removeFromCart: id => setCart(current => current.filter(item => item.id !== id)),
      clearCart: () => setCart([]),
      ready,
      storageError,
    }}>
      {children}
    </AppContext.Provider>
  );
}
