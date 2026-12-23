import React, { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import AppProvider from './store/AppProvider';
import { useAppContext } from './store/AppContext';

function SessionGate() {
  const { ready, username } = useAppContext();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (!ready) return;
    const onLoginScreen = segments[0] === 'login';
    if (!username && !onLoginScreen) {
      router.replace('/login');
    } else if (username && onLoginScreen) {
      router.replace('/');
    }
  }, [ready, router, segments, username]);

  if (!ready) return null;

  return (
    <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }} />
  );
}

export default function Layout() {
  return (
    <AppProvider>
      <SessionGate />
    </AppProvider>
  );
}
