import React, { useMemo, useState } from 'react';
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { useRouter } from 'expo-router';
import Cards from '../components/Cards';
import { data, Product } from '../constants/data';
import { localizedProduct, translate } from '../constants/i18n';
import { Language, useAppContext } from './store/AppContext';

const languages: { code: Language; label: string }[] = [
  { code: 'he', label: 'עברית' },
  { code: 'ar', label: 'العربية' },
  { code: 'en', label: 'EN' },
];

type CategoryKey = 'all' | 'smoked' | 'sandwiches' | 'drinks';
const categoryKeys: CategoryKey[] = ['all', 'smoked', 'sandwiches', 'drinks'];

function categoryKey(category: string): Exclude<CategoryKey, 'all'> {
  if (category === 'سندويشات') return 'sandwiches';
  if (category === 'مشروبات') return 'drinks';
  return 'smoked';
}

export default function HomeScreen() {
  const router = useRouter();
  const { language, setLanguage, theme, toggleTheme, username, signOut, cart, storageError } = useAppContext();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<CategoryKey>('all');
  const isRTL = language !== 'en';
  const copy = (key: Parameters<typeof translate>[1]) => translate(language, key);
  const colors = theme === 'dark'
    ? { background: '#15100D', surface: '#211915', card: '#211915', text: '#F5E9D5', muted: '#A99A88', border: '#493526', accent: '#D4A354', input: '#211915' }
    : { background: '#F7F2EA', surface: '#FFFFFF', card: '#FFFFFF', text: '#291D17', muted: '#76695D', border: '#E6D9C8', accent: '#A8752D', input: '#FFFFFF' };

  const localizedProducts = useMemo(
    () => data.map(item => localizedProduct(item, language)),
    [language],
  );
  const filteredData = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return localizedProducts.filter(item => {
      const sourceCategory = data.find(source => source.id === item.id)?.category ?? '';
      const matchesCategory = category === 'all' || categoryKey(sourceCategory) === category;
      const matchesSearch = `${item.name} ${item.description}`.toLocaleLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [category, localizedProducts, search]);

  const header = (
    <View>
      <View style={[styles.topBar, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <View style={[styles.logo, { borderColor: colors.accent }]}>
          <Feather name="award" size={24} color={colors.accent} />
        </View>
        <View style={styles.brand}>
          <Text style={[styles.brandTitle, { color: colors.accent }]}>LAHMA</Text>
          <Text style={[styles.brandSubtitle, { color: colors.muted }]}>{copy('brandTagline').toUpperCase()}</Text>
        </View>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={copy('profile')}
          style={[styles.iconButton, { borderColor: colors.border }]}
          onPress={() => router.push('/profile')}
        >
          <Feather name="user" size={18} color={colors.accent} />
        </TouchableOpacity>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={copy('bag')}
          style={[styles.iconButton, { borderColor: colors.border }]}
          onPress={() => router.push('/Bag')}
        >
          <Feather name="shopping-bag" size={20} color={colors.accent} />
          {cart.length > 0 && (
            <View style={[styles.badge, { backgroundColor: colors.accent }]}>
              <Text style={styles.badgeText}>{cart.reduce((sum, item) => sum + item.quantity, 0)}</Text>
            </View>
          )}
        </TouchableOpacity>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={copy(theme === 'dark' ? 'lightMode' : 'darkMode')}
          style={[styles.iconButton, { borderColor: colors.border }]}
          onPress={toggleTheme}
        >
          <Feather name={theme === 'dark' ? 'sun' : 'moon'} size={18} color={colors.accent} />
        </TouchableOpacity>
      </View>

      <View style={[styles.preferences, { backgroundColor: colors.surface }]}>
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
        <Text numberOfLines={1} style={[styles.username, { color: colors.muted }]}>
          {username}
        </Text>
        <TouchableOpacity accessibilityRole="button" onPress={signOut} style={styles.signOut}>
          <Feather name="log-out" size={15} color={colors.accent} />
          <Text style={[styles.signOutText, { color: colors.accent }]}>{copy('signOut')}</Text>
        </TouchableOpacity>
      </View>

      {!!storageError && (
        <Text accessibilityRole="alert" style={styles.storageError}>{copy('storageError')}</Text>
      )}

      <View style={[styles.hero, { backgroundColor: theme === 'dark' ? '#30231A' : '#EBDDC9' }]}>
        <View style={styles.heroOverlay}>
          <Text style={[styles.heroSmall, { color: colors.accent }]}>{copy('heroEyebrow').toUpperCase()}</Text>
          <Text style={[styles.heroTitle, { color: theme === 'dark' ? '#FFFFFF' : '#291D17', textAlign: isRTL ? 'right' : 'left' }]}>
            {copy('heroTitle')}
          </Text>
          <Text style={[styles.heroText, { color: theme === 'dark' ? '#EEE4D8' : '#5F5145', textAlign: isRTL ? 'right' : 'left' }]}>
            {copy('heroDescription')}
          </Text>
          <TouchableOpacity
            style={[styles.heroButton, { backgroundColor: colors.accent }]}
            onPress={() => setCategory('smoked')}
          >
            <Text style={styles.heroButtonText}>{copy('discover')}</Text>
            <Feather name={isRTL ? 'arrow-left' : 'arrow-right'} size={16} color="#17100C" />
          </TouchableOpacity>
        </View>
        <View style={styles.heroDecoration}>
          <Feather name="award" size={74} color={colors.accent} />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text, textAlign: isRTL ? 'right' : 'left' }]}>
          {copy('featuredMenu')}
        </Text>
        <Text style={[styles.sectionSub, { color: colors.muted, textAlign: isRTL ? 'right' : 'left' }]}>
          {copy('featuredSubtitle')}
        </Text>
      </View>

      <View style={[styles.searchBox, { backgroundColor: colors.input, borderColor: colors.border }]}>
        <Feather name="search" size={18} color={colors.accent} />
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder={copy('searchPlaceholder')}
          placeholderTextColor={colors.muted}
          style={[styles.searchInput, { color: colors.text, textAlign: isRTL ? 'right' : 'left' }]}
        />
        {search.length > 0 && (
          <TouchableOpacity accessibilityRole="button" accessibilityLabel="Clear search" onPress={() => setSearch('')}>
            <Feather name="x" size={18} color={colors.muted} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.categories}>
        {categoryKeys.map(key => (
          <TouchableOpacity
            key={key}
            onPress={() => setCategory(key)}
            style={[
              styles.categoryButton,
              { borderColor: colors.border, backgroundColor: colors.surface },
              category === key && { backgroundColor: colors.accent, borderColor: colors.accent },
            ]}
          >
            <Text style={[
              styles.categoryText,
              { color: colors.muted },
              category === key && { color: '#17100C', fontWeight: '800' },
            ]}>
              {copy(key)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.productsHeader}>
        <Text style={[styles.countText, { color: colors.muted }]}>
          {filteredData.length} {copy('products')}
        </Text>
        <Text style={[styles.productsTitle, { color: colors.accent }]}>{copy('featuredMenu')}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background, direction: isRTL ? 'rtl' : 'ltr' }]}>
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} />
      <FlatList
        data={filteredData}
        key={language}
        keyExtractor={(item: Product) => item.id}
        numColumns={2}
        ListHeaderComponent={header}
        renderItem={({ item }) => <Cards item={item} />}
        contentContainerStyle={styles.list}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: colors.muted }]}>{copy('noResults')}</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  list: { paddingBottom: 20 },
  topBar: { minHeight: 76, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, borderBottomWidth: 1 },
  logo: { width: 43, height: 43, borderWidth: 1, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  brand: { flex: 1, marginHorizontal: 10 },
  brandTitle: { fontSize: 21, fontWeight: '900', letterSpacing: 3 },
  brandSubtitle: { fontSize: 8, marginTop: 3, letterSpacing: 1 },
  iconButton: { width: 40, height: 40, borderWidth: 1, borderRadius: 13, alignItems: 'center', justifyContent: 'center', marginHorizontal: 3 },
  badge: { position: 'absolute', right: -4, top: -4, minWidth: 17, height: 17, borderRadius: 9, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 },
  badgeText: { color: '#17100C', fontSize: 9, fontWeight: '900' },
  preferences: { minHeight: 52, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 13, gap: 7 },
  languageRow: { flexDirection: 'row', gap: 5 },
  languageButton: { borderWidth: 1, borderRadius: 16, paddingHorizontal: 9, paddingVertical: 6 },
  languageText: { fontSize: 10 },
  username: { flex: 1, textAlign: 'center', fontSize: 11 },
  signOut: { flexDirection: 'row', alignItems: 'center', gap: 4, padding: 5 },
  signOutText: { fontSize: 11, fontWeight: '700' },
  storageError: { color: '#D95C50', textAlign: 'center', padding: 8 },
  hero: { minHeight: 220, margin: 14, borderRadius: 20, overflow: 'hidden', justifyContent: 'center' },
  heroOverlay: { zIndex: 1, alignItems: 'flex-start', padding: 22, maxWidth: '80%' },
  heroSmall: { fontSize: 10, letterSpacing: 2, fontWeight: '800' },
  heroTitle: { fontSize: 26, fontWeight: '900', marginTop: 9 },
  heroText: { fontSize: 13, lineHeight: 20, marginTop: 7 },
  heroButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 11, paddingHorizontal: 15, borderRadius: 11, marginTop: 14 },
  heroButtonText: { color: '#17100C', fontSize: 12, fontWeight: '900' },
  heroDecoration: { position: 'absolute', right: 18, opacity: 0.18 },
  section: { paddingHorizontal: 18, marginTop: 6 },
  sectionTitle: { fontSize: 21, fontWeight: '800' },
  sectionSub: { fontSize: 12, marginTop: 4 },
  searchBox: { minHeight: 47, marginHorizontal: 14, marginTop: 16, marginBottom: 12, borderRadius: 12, borderWidth: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, gap: 9 },
  searchInput: { flex: 1, fontSize: 14, paddingVertical: 8 },
  categories: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12, gap: 7, marginBottom: 12 },
  categoryButton: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 20, borderWidth: 1 },
  categoryText: { fontSize: 11 },
  productsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 18, marginVertical: 8 },
  countText: { fontSize: 11 },
  productsTitle: { fontSize: 17, fontWeight: '800' },
  row: { paddingHorizontal: 8, alignItems: 'stretch' },
  empty: { textAlign: 'center', padding: 35, fontSize: 14 },
});
