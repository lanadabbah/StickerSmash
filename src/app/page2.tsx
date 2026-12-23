import React, { useState } from 'react';
import { Image } from 'expo-image';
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
import { useLocalSearchParams, useRouter } from 'expo-router';
import { data } from '../constants/data';
import { localizedProduct, translate } from '../constants/i18n';
import { useAppContext } from './store/AppContext';

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { language, theme, addToCart } = useAppContext();
  const [quantity, setQuantity] = useState(1);
  const product = data.find(item => item.id === id);
  const isRTL = language !== 'en';
  const colors = theme === 'dark'
    ? { background: '#15100D', surface: '#211915', panel: '#30231A', text: '#F5E9D5', muted: '#A99A88', border: '#493526', accent: '#D4A354' }
    : { background: '#F7F2EA', surface: '#FFFFFF', panel: '#EBDDC9', text: '#291D17', muted: '#76695D', border: '#E6D9C8', accent: '#A8752D' };

  if (!product) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.notFound, { color: colors.text }]}>{translate(language, 'productNotFound')}</Text>
      </SafeAreaView>
    );
  }

  const localized = localizedProduct(product, language);
  const addItem = () => {
    addToCart(product.id, quantity);
    router.push('/Bag');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background, direction: isRTL ? 'rtl' : 'ltr' }]}>
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} />
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity accessibilityRole="button" onPress={() => router.back()} style={styles.headerButton}>
          <Feather name={isRTL ? 'arrow-right' : 'arrow-left'} size={22} color={colors.accent} />
        </TouchableOpacity>
        <Text style={[styles.logo, { color: colors.accent }]}>LAHMA</Text>
        <TouchableOpacity accessibilityRole="button" onPress={() => router.push('/Bag')} style={styles.headerButton}>
          <Feather name="shopping-bag" size={21} color={colors.accent} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[styles.imageSection, { backgroundColor: colors.panel }]}>
          {localized.image ? (
            <Image source={localized.image} style={[styles.image, { backgroundColor: colors.background }]} contentFit="cover" />
          ) : (
            <View style={[styles.image, styles.imageFallback, { backgroundColor: colors.background }]}>
              <Feather name="coffee" size={62} color={colors.accent} />
            </View>
          )}
          <Text style={[styles.exclusive, { color: colors.accent }]}>{translate(language, 'premiumCollection').toUpperCase()}</Text>
        </View>

        <View style={styles.details}>
          <Text style={[styles.category, { color: colors.accent }]}>{localized.category}</Text>
          <Text style={[styles.name, { color: colors.text, textAlign: isRTL ? 'right' : 'left' }]}>{localized.name}</Text>
          <Text style={[styles.description, { color: colors.muted, textAlign: isRTL ? 'right' : 'left' }]}>{localized.description}</Text>

          <View style={[styles.infoBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View>
              <Text style={[styles.caption, { color: colors.muted }]}>{translate(language, 'productPrice')}</Text>
              <Text style={[styles.price, { color: colors.text }]}>{localized.price.toFixed(2)} ₪</Text>
            </View>
            <Feather name="award" size={32} color={colors.accent} />
          </View>

          <View style={[styles.unitRow, { borderBottomColor: colors.border }]}>
            <Text style={{ color: colors.muted }}>{translate(language, 'measureUnit')}</Text>
            <Text style={{ color: colors.text, fontWeight: '700' }}>{localized.unit}</Text>
          </View>

          <View style={[styles.quantityRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <View>
              <Text style={[styles.quantityTitle, { color: colors.text }]}>{translate(language, 'quantity')}</Text>
              <Text style={[styles.quantitySub, { color: colors.muted }]}>{translate(language, 'chooseQuantity')}</Text>
            </View>
            <View style={[styles.counter, { backgroundColor: colors.surface }]}>
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="-"
                style={[styles.counterButton, { backgroundColor: colors.panel }]}
                onPress={() => setQuantity(value => Math.max(1, value - 1))}
              >
                <Text style={[styles.symbol, { color: colors.accent }]}>−</Text>
              </TouchableOpacity>
              <Text style={[styles.number, { color: colors.text }]}>{quantity}</Text>
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="+"
                style={[styles.counterButton, { backgroundColor: colors.panel }]}
                onPress={() => setQuantity(value => value + 1)}
              >
                <Text style={[styles.symbol, { color: colors.accent }]}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={[styles.totalBox, { backgroundColor: colors.panel }]}>
            <Text style={[styles.totalCaption, { color: colors.text }]}>{translate(language, 'total')}</Text>
            <Text style={[styles.totalPrice, { color: colors.accent }]}>{(localized.price * quantity).toFixed(2)} ₪</Text>
          </View>

          <TouchableOpacity accessibilityRole="button" style={[styles.addButton, { backgroundColor: colors.accent }]} onPress={addItem}>
            <Feather name="shopping-cart" size={19} color="#17100C" />
            <Text style={styles.addText}>{translate(language, 'addToCart')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  notFound: { flex: 1, textAlign: 'center', textAlignVertical: 'center', fontSize: 18 },
  header: { height: 66, borderBottomWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 19 },
  headerButton: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center' },
  logo: { fontSize: 21, fontWeight: '900', letterSpacing: 4 },
  imageSection: { minHeight: 275, justifyContent: 'center', alignItems: 'center', borderBottomLeftRadius: 35, borderBottomRightRadius: 35 },
  image: { width: 205, height: 190, borderRadius: 22 },
  imageFallback: { alignItems: 'center', justifyContent: 'center' },
  exclusive: { fontSize: 9, letterSpacing: 2, marginTop: 13, fontWeight: '800' },
  details: { padding: 21 },
  category: { fontSize: 12, fontWeight: '700' },
  name: { fontSize: 26, fontWeight: '900', marginTop: 6 },
  description: { fontSize: 14, lineHeight: 22, marginTop: 9 },
  infoBox: { borderWidth: 1, padding: 17, borderRadius: 17, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 19 },
  caption: { fontSize: 12 },
  price: { fontSize: 24, fontWeight: '900', marginTop: 4 },
  unitRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 17, borderBottomWidth: 1 },
  quantityRow: { justifyContent: 'space-between', alignItems: 'center', marginTop: 23 },
  quantityTitle: { fontSize: 16, fontWeight: '800' },
  quantitySub: { fontSize: 11, marginTop: 4 },
  counter: { flexDirection: 'row', alignItems: 'center', borderRadius: 14, padding: 4, gap: 7 },
  counterButton: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  symbol: { fontSize: 23 },
  number: { minWidth: 24, textAlign: 'center', fontSize: 17, fontWeight: '800' },
  totalBox: { marginTop: 22, padding: 17, borderRadius: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalCaption: { fontWeight: '700' },
  totalPrice: { fontSize: 21, fontWeight: '900' },
  addButton: { height: 54, borderRadius: 14, marginTop: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9 },
  addText: { color: '#17100C', fontWeight: '900', fontSize: 14 },
});
