import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { useRouter } from 'expo-router';
import { data } from '../constants/data';
import { translate } from '../constants/i18n';
import { Language, useAppContext } from './store/AppContext';

const languages: { code: Language; label: string }[] = [
  { code: 'he', label: 'עברית' },
  { code: 'ar', label: 'العربية' },
  { code: 'en', label: 'English' },
];

export default function ProfileScreen() {
  const router = useRouter();
  const {
    cart,
    language,
    setLanguage,
    theme,
    toggleTheme,
    username,
    signOut,
    storageError,
  } = useAppContext();
  const isRTL = language !== 'en';
  const copy = (key: Parameters<typeof translate>[1]) => translate(language, key);
  const colors = theme === 'dark'
    ? {
      background: '#15100D',
      surface: '#211915',
      card: '#211915',
      hero: '#2A1F18',
      text: '#F5E9D5',
      muted: '#A99A88',
      border: '#493526',
      accent: '#D4A354',
      accentSoft: '#38291D',
    }
    : {
      background: '#F7F2EA',
      surface: '#FFFFFF',
      card: '#FFFFFF',
      hero: '#30231A',
      text: '#291D17',
      muted: '#76695D',
      border: '#E6D9C8',
      accent: '#A8752D',
      accentSoft: '#F1E4CF',
    };

  const cartItems = cart.reduce((count, item) => (
    data.some(product => product.id === item.id) ? count + item.quantity : count
  ), 0);
  const cartTotal = cart.reduce((total, item) => {
    const product = data.find(entry => entry.id === item.id);
    return product ? total + product.price * item.quantity : total;
  }, 0);
  const initial = username?.trim().charAt(0).toLocaleUpperCase() || 'L';

  const handleSignOut = () => {
    signOut();
    router.replace('/login');
  };

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background, direction: isRTL ? 'rtl' : 'ltr' }]}>
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} />

      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border, flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={copy('backToMenu')}
          style={[styles.backButton, { borderColor: colors.border }]}
          onPress={() => router.back()}
        >
          <Feather name={isRTL ? 'arrow-right' : 'arrow-left'} size={19} color={colors.accent} />
        </TouchableOpacity>
        <View style={styles.headerTitle}>
          <Text style={[styles.title, { color: colors.text }]}>{copy('profileTitle')}</Text>
          <Text style={[styles.subtitle, { color: colors.muted }]}>{copy('profileSubtitle')}</Text>
        </View>
        <View style={[styles.headerMark, { borderColor: colors.border }]}>
          <Feather name="award" size={19} color={colors.accent} />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.heroCard, { backgroundColor: colors.hero, borderColor: colors.border }]}>
          <Feather name="award" size={112} color={colors.accent} style={styles.heroDecoration} />
          <View style={[styles.heroTop, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <View style={[styles.avatar, { backgroundColor: colors.accentSoft, borderColor: colors.accent }]}>
              <Text style={[styles.avatarText, { color: colors.accent }]}>{initial}</Text>
            </View>
            <View style={[styles.identity, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
              <Text style={[styles.greeting, { color: colors.accent }]}>{copy('profileGreeting')}</Text>
              <Text style={[styles.username, { color: '#FFF8EF', textAlign: isRTL ? 'right' : 'left' }]} numberOfLines={1}>
                {username}
              </Text>
              <View style={[styles.accountBadge, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                <Feather name="shield" size={12} color={colors.accent} />
                <Text style={[styles.badgeText, { color: colors.accent }]}>{copy('demoAccount')}</Text>
              </View>
            </View>
          </View>
          <View style={[styles.heroDivider, { backgroundColor: colors.border }]} />
          <View style={[styles.notice, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <Feather name="info" size={16} color={colors.accent} />
            <Text style={[styles.noticeText, { color: '#E1D2C0', textAlign: isRTL ? 'right' : 'left' }]}>
              {copy('profileNotice')}
            </Text>
          </View>
        </View>

        {!!storageError && (
          <Text accessibilityRole="alert" style={styles.storageError}>{copy('storageError')}</Text>
        )}

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text, textAlign: isRTL ? 'right' : 'left' }]}>
            {copy('accountSummary')}
          </Text>
          <View style={[styles.sectionAccent, { backgroundColor: colors.accent }]} />
        </View>

        <View style={[styles.statsRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
          <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.statIcon, { backgroundColor: colors.accentSoft, alignSelf: isRTL ? 'flex-end' : 'flex-start' }]}>
              <Feather name="shopping-bag" size={17} color={colors.accent} />
            </View>
            <Text style={[styles.statValue, { color: colors.text, textAlign: isRTL ? 'right' : 'left' }]}>{cartItems}</Text>
            <Text style={[styles.statLabel, { color: colors.muted, textAlign: isRTL ? 'right' : 'left' }]}>
              {copy('cartItems')}
            </Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.statIcon, { backgroundColor: colors.accentSoft, alignSelf: isRTL ? 'flex-end' : 'flex-start' }]}>
              <Feather name="credit-card" size={17} color={colors.accent} />
            </View>
            <Text style={[styles.statValue, { color: colors.text, textAlign: isRTL ? 'right' : 'left' }]}>{cartTotal.toFixed(2)} ₪</Text>
            <Text style={[styles.statLabel, { color: colors.muted, textAlign: isRTL ? 'right' : 'left' }]}>
              {copy('cartTotal')}
            </Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text, textAlign: isRTL ? 'right' : 'left' }]}>
            {copy('profilePreferences')}
          </Text>
          <View style={[styles.sectionAccent, { backgroundColor: colors.accent }]} />
        </View>

        <View style={[styles.preferencesCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.preferenceHeading, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <View style={[styles.preferenceIcon, { backgroundColor: colors.accentSoft }]}>
              <Feather name="globe" size={17} color={colors.accent} />
            </View>
            <Text style={[styles.preferenceTitle, { color: colors.text }]}>{copy('languagePreference')}</Text>
          </View>
          <View style={[styles.languageRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            {languages.map(item => (
              <TouchableOpacity
                key={item.code}
                accessibilityRole="button"
                accessibilityState={{ selected: language === item.code }}
                onPress={() => setLanguage(item.code)}
                style={[
                  styles.languageButton,
                  { backgroundColor: colors.background, borderColor: colors.border },
                  language === item.code && { backgroundColor: colors.accentSoft, borderColor: colors.accent },
                ]}
              >
                <Text style={[
                  styles.languageText,
                  { color: language === item.code ? colors.accent : colors.muted },
                ]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={[styles.preferenceDivider, { backgroundColor: colors.border }]} />

          <View style={[styles.themeRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <View style={[styles.preferenceIcon, { backgroundColor: colors.accentSoft }]}>
              <Feather name={theme === 'dark' ? 'moon' : 'sun'} size={17} color={colors.accent} />
            </View>
            <Text style={[styles.preferenceTitle, styles.themeTitle, { color: colors.text }]}>
              {copy('themePreference')}
            </Text>
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel={copy(theme === 'dark' ? 'lightMode' : 'darkMode')}
              onPress={toggleTheme}
              style={[styles.themeButton, { backgroundColor: colors.accentSoft, borderColor: colors.border }]}
            >
              <Text style={[styles.themeButtonText, { color: colors.accent }]}>
                {copy(theme === 'dark' ? 'lightMode' : 'darkMode')}
              </Text>
              <Feather name={theme === 'dark' ? 'sun' : 'moon'} size={15} color={colors.accent} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text, textAlign: isRTL ? 'right' : 'left' }]}>
            {copy('profileActions')}
          </Text>
          <View style={[styles.sectionAccent, { backgroundColor: colors.accent }]} />
        </View>

        <TouchableOpacity
          accessibilityRole="button"
          style={[styles.openBagButton, { backgroundColor: colors.accent, flexDirection: isRTL ? 'row-reverse' : 'row' }]}
          onPress={() => router.push('/Bag')}
        >
          <View style={[styles.openBagIcon, { backgroundColor: '#17100C20' }]}>
            <Feather name="shopping-bag" size={18} color="#17100C" />
          </View>
          <Text style={styles.openBagText}>{copy('openBag')}</Text>
          <Feather name={isRTL ? 'arrow-left' : 'arrow-right'} size={18} color="#17100C" />
        </TouchableOpacity>

        <TouchableOpacity
          accessibilityRole="button"
          style={[styles.signOutButton, { borderColor: colors.border, flexDirection: isRTL ? 'row-reverse' : 'row' }]}
          onPress={handleSignOut}
        >
          <Feather name="log-out" size={17} color="#C65C50" />
          <Text style={styles.signOutText}>{copy('signOut')}</Text>
        </TouchableOpacity>

        <Text style={[styles.footerMark, { color: colors.muted }]}>
          LAHMA · {copy('brandTagline').toUpperCase()}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: { minHeight: 76, alignItems: 'center', paddingHorizontal: 15, borderBottomWidth: 1 },
  backButton: { width: 40, height: 40, borderWidth: 1, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, alignItems: 'center' },
  title: { fontSize: 18, fontWeight: '900' },
  subtitle: { fontSize: 10, marginTop: 3 },
  headerMark: { width: 40, height: 40, borderWidth: 1, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  content: { paddingHorizontal: 16, paddingTop: 18, paddingBottom: 34 },
  heroCard: { borderWidth: 1, borderRadius: 23, padding: 19, overflow: 'hidden' },
  heroDecoration: { position: 'absolute', right: -15, bottom: 8, opacity: 0.08 },
  heroTop: { alignItems: 'center' },
  avatar: { width: 70, height: 70, borderRadius: 35, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 29, fontWeight: '900' },
  identity: { flex: 1, marginHorizontal: 14 },
  greeting: { fontSize: 11, fontWeight: '700' },
  username: { maxWidth: '100%', fontSize: 23, fontWeight: '900', marginTop: 3 },
  accountBadge: { alignItems: 'center', gap: 5, marginTop: 8 },
  badgeText: { fontSize: 10, fontWeight: '700' },
  heroDivider: { height: 1, opacity: 0.75, marginTop: 17, marginBottom: 13 },
  notice: { alignItems: 'flex-start', gap: 9 },
  noticeText: { flex: 1, fontSize: 11, lineHeight: 17 },
  storageError: { color: '#D95C50', textAlign: 'center', padding: 8 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 9, marginTop: 25, marginBottom: 11 },
  sectionTitle: { fontSize: 16, fontWeight: '900' },
  sectionAccent: { width: 24, height: 2, borderRadius: 2 },
  statsRow: { gap: 10 },
  statCard: { flex: 1, minHeight: 132, borderRadius: 18, borderWidth: 1, padding: 14, justifyContent: 'center', alignItems: 'stretch' },
  statIcon: { width: 34, height: 34, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  statValue: { width: '100%', fontSize: 20, fontWeight: '900', marginTop: 11 },
  statLabel: { width: '100%', fontSize: 11, marginTop: 3 },
  preferencesCard: { borderRadius: 18, borderWidth: 1, padding: 15 },
  preferenceHeading: { alignItems: 'center', gap: 10 },
  preferenceIcon: { width: 34, height: 34, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  preferenceTitle: { fontSize: 13, fontWeight: '800' },
  languageRow: { gap: 7, marginTop: 13 },
  languageButton: { flex: 1, minHeight: 39, borderRadius: 11, borderWidth: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 5 },
  languageText: { fontSize: 11, fontWeight: '700' },
  preferenceDivider: { height: 1, marginVertical: 15 },
  themeRow: { alignItems: 'center', gap: 10 },
  themeTitle: { flex: 1 },
  themeButton: { minHeight: 38, borderRadius: 11, borderWidth: 1, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7 },
  themeButtonText: { fontSize: 10, fontWeight: '800' },
  openBagButton: { minHeight: 52, borderRadius: 14, alignItems: 'center', gap: 10, paddingHorizontal: 13 },
  openBagIcon: { width: 31, height: 31, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  openBagText: { flex: 1, color: '#17100C', fontSize: 13, fontWeight: '900' },
  signOutButton: { minHeight: 48, borderWidth: 1, borderRadius: 14, marginTop: 9, alignItems: 'center', justifyContent: 'center', gap: 8 },
  signOutText: { color: '#C65C50', fontSize: 12, fontWeight: '800' },
  footerMark: { textAlign: 'center', fontSize: 8, letterSpacing: 2, marginTop: 22 },
});
