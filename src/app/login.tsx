import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { useAppContext, Language } from './store/AppContext';
import { translate } from '../constants/i18n';

const languages: { code: Language; label: string }[] = [
  { code: 'he', label: 'עברית' },
  { code: 'ar', label: 'العربية' },
  { code: 'en', label: 'English' },
];

export default function LoginScreen() {
  const { language, setLanguage, theme, toggleTheme, signIn, storageError } = useAppContext();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const isRTL = language !== 'en';
  const colors = theme === 'dark'
    ? { background: '#15100D', surface: '#211915', text: '#F5E9D5', muted: '#A99A88', border: '#493526', accent: '#D4A354' }
    : { background: '#F7F2EA', surface: '#FFFFFF', text: '#291D17', muted: '#76695D', border: '#E6D9C8', accent: '#A8752D' };

  const submit = () => {
    if (!username.trim() || !password) {
      setError(translate(language, 'requiredFields'));
      return;
    }
    setError('');
    signIn(username.trim());
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} />
      <KeyboardAvoidingView
        style={[styles.container, { direction: isRTL ? 'rtl' : 'ltr' }]}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.toolbar}>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={translate(language, theme === 'dark' ? 'lightMode' : 'darkMode')}
            style={[styles.iconButton, { borderColor: colors.border }]}
            onPress={toggleTheme}
          >
            <Feather name={theme === 'dark' ? 'sun' : 'moon'} size={19} color={colors.accent} />
          </TouchableOpacity>
          <View style={styles.languageRow}>
            {languages.map(item => (
              <TouchableOpacity
                key={item.code}
                onPress={() => setLanguage(item.code)}
                style={[
                  styles.languageButton,
                  { borderColor: colors.border },
                  language === item.code && { backgroundColor: colors.accent, borderColor: colors.accent },
                ]}
              >
                <Text style={[
                  styles.languageText,
                  { color: colors.muted },
                  language === item.code && { color: '#17100C', fontWeight: '800' },
                ]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.content}>
          <View style={[styles.brandMark, { borderColor: colors.accent }]}>
            <Feather name="award" size={34} color={colors.accent} />
          </View>
          <Text style={[styles.brand, { color: colors.accent }]}>LAHMA</Text>
          <Text style={[styles.tagline, { color: colors.muted }]}>
            {translate(language, 'brandTagline').toUpperCase()}
          </Text>

          <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.title, { color: colors.text, textAlign: isRTL ? 'right' : 'left' }]}>
              {translate(language, 'signInTitle')}
            </Text>
            <Text style={[styles.subtitle, { color: colors.muted, textAlign: isRTL ? 'right' : 'left' }]}>
              {translate(language, 'signInSubtitle')}
            </Text>

            <Text style={[styles.label, { color: colors.text, textAlign: isRTL ? 'right' : 'left' }]}>
              {translate(language, 'username')}
            </Text>
            <TextInput
              value={username}
              onChangeText={setUsername}
              placeholder={translate(language, 'usernamePlaceholder')}
              placeholderTextColor={colors.muted}
              autoCapitalize="none"
              autoComplete="username"
              textContentType="username"
              returnKeyType="next"
              style={[styles.input, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text, textAlign: isRTL ? 'right' : 'left' }]}
            />

            <Text style={[styles.label, { color: colors.text, textAlign: isRTL ? 'right' : 'left' }]}>
              {translate(language, 'password')}
            </Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder={translate(language, 'passwordPlaceholder')}
              placeholderTextColor={colors.muted}
              secureTextEntry
              autoComplete="current-password"
              textContentType="password"
              returnKeyType="done"
              onSubmitEditing={submit}
              style={[styles.input, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text, textAlign: isRTL ? 'right' : 'left' }]}
            />

            {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
            {!!storageError && (
              <Text accessibilityRole="alert" style={styles.error}>
                {translate(language, 'storageError')}
              </Text>
            )}

            <TouchableOpacity
              accessibilityRole="button"
              style={[styles.submitButton, { backgroundColor: colors.accent }]}
              onPress={submit}
            >
              <Text style={styles.submitText}>{translate(language, 'signIn')}</Text>
              <Feather name={isRTL ? 'arrow-left' : 'arrow-right'} size={18} color="#17100C" />
            </TouchableOpacity>

            <View style={[styles.notice, { borderColor: colors.border }]}>
              <Feather name="info" size={16} color={colors.accent} />
              <Text style={[styles.noticeText, { color: colors.muted }]}>
                {translate(language, 'demoNotice')}
              </Text>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { flex: 1, paddingHorizontal: 20 },
  toolbar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10 },
  iconButton: { width: 42, height: 42, borderWidth: 1, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  languageRow: { flexDirection: 'row', gap: 6 },
  languageButton: { borderWidth: 1, borderRadius: 18, paddingHorizontal: 10, paddingVertical: 8 },
  languageText: { fontSize: 11 },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingBottom: 24 },
  brandMark: { width: 68, height: 68, borderWidth: 1, borderRadius: 34, alignItems: 'center', justifyContent: 'center' },
  brand: { fontSize: 30, fontWeight: '900', letterSpacing: 6, marginTop: 13 },
  tagline: { fontSize: 10, letterSpacing: 2, marginTop: 3, marginBottom: 28 },
  card: { width: '100%', maxWidth: 440, borderWidth: 1, borderRadius: 24, padding: 22 },
  title: { fontSize: 23, fontWeight: '800' },
  subtitle: { fontSize: 13, lineHeight: 20, marginTop: 8, marginBottom: 22 },
  label: { fontSize: 13, fontWeight: '700', marginBottom: 7 },
  input: { height: 50, borderWidth: 1, borderRadius: 13, paddingHorizontal: 14, marginBottom: 17, fontSize: 15 },
  error: { color: '#D95C50', fontSize: 13, marginBottom: 12, textAlign: 'center' },
  submitButton: { height: 53, borderRadius: 14, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 10, marginTop: 4 },
  submitText: { color: '#17100C', fontSize: 15, fontWeight: '900' },
  notice: { flexDirection: 'row', alignItems: 'center', gap: 9, borderTopWidth: 1, paddingTop: 15, marginTop: 19 },
  noticeText: { flex: 1, fontSize: 11, lineHeight: 17 },
});
