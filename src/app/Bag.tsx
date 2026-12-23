import React, { useMemo } from 'react';
import { Image } from 'expo-image';
import {
  Alert,
  FlatList,
  Linking,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { useRouter } from 'expo-router';
import { data } from '../constants/data';
import { localizedProduct, translate } from '../constants/i18n';
import { CartItem, useAppContext } from './store/AppContext';

const WHATSAPP_NUMBER = '972542399471';

export default function Bag() {
  const router = useRouter();
  const {
    cart, language, theme, updateCartQuantity, removeFromCart, clearCart, storageError,
  } = useAppContext();
  const isRTL = language !== 'en';
  const copy = (key: Parameters<typeof translate>[1]) => translate(language, key);
  const colors = theme === 'dark'
    ? { background: '#15100D', surface: '#211915', panel: '#30231A', text: '#F5E9D5', muted: '#A99A88', border: '#493526', accent: '#D4A354' }
    : { background: '#F7F2EA', surface: '#FFFFFF', panel: '#EBDDC9', text: '#291D17', muted: '#76695D', border: '#E6D9C8', accent: '#A8752D' };

  const items = useMemo(() => cart.flatMap(cartItem => {
    const product = data.find(entry => entry.id === cartItem.id);
    return product ? [{ ...localizedProduct(product, language), quantity: cartItem.quantity }] : [];
  }), [cart, language]);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const checkout = async () => {
    if (items.length === 0) return;
    const message = [
      '*LAHMA - PREMIUM SMOKED MEAT*',
      '',
      copy('orderMessage'),
      '',
      ...items.map(item =>
        `• ${item.name}\n  ${copy('quantityLabel')}: ${item.quantity}\n  ${(item.price * item.quantity).toFixed(2)} ₪`
      ),
      '',
      `${copy('itemCount')}: ${count}`,
      `${copy('totalToPay')}: ${total.toFixed(2)} ₪`,
      '',
      copy('thanks'),
    ].join('\n');

    try {
      await Linking.openURL(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`);
    } catch {
      Alert.alert('LAHMA', copy('whatsappError'));
    }
  };

  const confirmClear = () => {
    Alert.alert(copy('clearCart'), copy('confirmClear'), [
      { text: copy('cancel'), style: 'cancel' },
      { text: copy('clear'), style: 'destructive', onPress: clearCart },
    ]);
  };

  const renderItem = ({ item }: { item: ReturnType<typeof localizedProduct> & { quantity: number } }) => (
    <View style={[styles.productCard, { backgroundColor: colors.surface, borderColor: colors.border, flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
      {item.image ? (
        <Image source={item.image} style={[styles.productImage, { backgroundColor: colors.panel }]} contentFit="cover" />
      ) : (
        <View style={[styles.productImage, styles.imageFallback, { backgroundColor: colors.panel }]}>
          <Feather name="coffee" size={29} color={colors.accent} />
        </View>
      )}
      <View style={[styles.productInfo, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
        <Text style={[styles.category, { color: colors.accent }]}>{item.category}</Text>
        <Text style={[styles.productName, { color: colors.text }]} numberOfLines={1}>{item.name}</Text>
        <Text style={[styles.price, { color: colors.accent }]}>{item.price.toFixed(2)} ₪ / {item.unit}</Text>
        <View style={styles.quantityRow}>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="-"
            style={[styles.quantityButton, { backgroundColor: colors.panel }]}
            onPress={() => updateCartQuantity(item.id, item.quantity - 1)}
          >
            <Feather name="minus" size={14} color={colors.accent} />
          </TouchableOpacity>
          <Text style={[styles.quantity, { color: colors.text }]}>{item.quantity}</Text>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="+"
            style={[styles.quantityButton, { backgroundColor: colors.panel }]}
            onPress={() => updateCartQuantity(item.id, item.quantity + 1)}
          >
            <Feather name="plus" size={14} color={colors.accent} />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.productRight}>
        <TouchableOpacity accessibilityRole="button" accessibilityLabel={copy('clearCart')} onPress={() => removeFromCart(item.id)}>
          <Feather name="trash-2" size={18} color="#C65C50" />
        </TouchableOpacity>
        <Text style={[styles.itemTotal, { color: colors.text }]}>{(item.price * item.quantity).toFixed(2)} ₪</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background, direction: isRTL ? 'rtl' : 'ltr' }]}>
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} />
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity accessibilityRole="button" onPress={() => router.back()} style={styles.headerButton}>
          <Feather name={isRTL ? 'arrow-right' : 'arrow-left'} size={22} color={colors.accent} />
        </TouchableOpacity>
        <View style={styles.headerTitle}>
          <Text style={[styles.title, { color: colors.text }]}>{copy('bag')}</Text>
          <Text style={[styles.subtitle, { color: colors.muted }]}>{count} {copy('selectedItems')}</Text>
        </View>
        <Feather name="shopping-bag" size={21} color={colors.accent} />
      </View>

      {!!storageError && <Text accessibilityRole="alert" style={styles.storageError}>{copy('storageError')}</Text>}

      {items.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={[styles.emptyIcon, { borderColor: colors.border, backgroundColor: colors.surface }]}>
            <Feather name="shopping-bag" size={42} color={colors.accent} />
          </View>
          <Text style={[styles.emptyTitle, { color: colors.text }]}>{copy('emptyCart')}</Text>
          <Text style={[styles.emptySubtitle, { color: colors.muted }]}>{copy('emptyCartHint')}</Text>
          <TouchableOpacity style={[styles.shopButton, { backgroundColor: colors.accent }]} onPress={() => router.replace('/')}>
            <Text style={styles.shopText}>{copy('backToMenu')}</Text>
            <Feather name={isRTL ? 'arrow-left' : 'arrow-right'} size={17} color="#17100C" />
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={item => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />
          <View style={[styles.summary, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
            <View style={styles.summaryHeader}>
              <Feather name="clipboard" size={19} color={colors.accent} />
              <Text style={[styles.summaryTitle, { color: colors.text }]}>{copy('orderSummary')}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryValue, { color: colors.text }]}>{count}</Text>
              <Text style={[styles.summaryLabel, { color: colors.muted }]}>{copy('itemCount')}</Text>
            </View>
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <View style={styles.summaryRow}>
              <Text style={[styles.totalPrice, { color: colors.accent }]}>{total.toFixed(2)} ₪</Text>
              <Text style={[styles.totalLabel, { color: colors.text }]}>{copy('totalToPay')}</Text>
            </View>
            <TouchableOpacity style={[styles.checkoutButton, { backgroundColor: colors.accent }]} onPress={checkout}>
              <Feather name="message-circle" size={19} color="#17100C" />
              <Text style={styles.checkoutText}>{copy('checkoutWhatsApp')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.clearButton} onPress={confirmClear}>
              <Feather name="trash-2" size={15} color={colors.accent} />
              <Text style={[styles.clearText, { color: colors.accent }]}>{copy('clearCart')}</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { minHeight: 75, borderBottomWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18 },
  headerButton: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, alignItems: 'center' },
  title: { fontSize: 20, fontWeight: '900' },
  subtitle: { fontSize: 11, marginTop: 3 },
  storageError: { color: '#D95C50', textAlign: 'center', padding: 8 },
  list: { paddingHorizontal: 13, paddingTop: 12, paddingBottom: 8 },
  productCard: { borderWidth: 1, borderRadius: 17, padding: 10, marginBottom: 10, alignItems: 'center' },
  productImage: { width: 82, height: 95, borderRadius: 12 },
  imageFallback: { alignItems: 'center', justifyContent: 'center' },
  productInfo: { flex: 1, marginHorizontal: 11, justifyContent: 'center' },
  category: { fontSize: 10 },
  productName: { fontSize: 14, fontWeight: '800', marginTop: 4 },
  price: { fontSize: 10, marginTop: 5 },
  quantityRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 9 },
  quantityButton: { width: 27, height: 27, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  quantity: { minWidth: 15, textAlign: 'center', fontWeight: '800' },
  productRight: { height: 80, justifyContent: 'space-between', alignItems: 'flex-end', paddingVertical: 3 },
  itemTotal: { fontSize: 11, fontWeight: '800' },
  summary: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 10, borderTopWidth: 1, borderTopLeftRadius: 22, borderTopRightRadius: 22 },
  summaryHeader: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, marginBottom: 9 },
  summaryTitle: { fontSize: 16, fontWeight: '800' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 5 },
  summaryLabel: { fontSize: 13 },
  summaryValue: { fontWeight: '800' },
  divider: { height: 1, marginVertical: 5 },
  totalLabel: { fontSize: 15, fontWeight: '800' },
  totalPrice: { fontSize: 20, fontWeight: '900' },
  checkoutButton: { height: 48, borderRadius: 13, marginTop: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  checkoutText: { color: '#17100C', fontWeight: '900', fontSize: 12 },
  clearButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, marginTop: 7, padding: 6 },
  clearText: { fontSize: 11, fontWeight: '700' },
  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 25 },
  emptyIcon: { width: 100, height: 100, borderRadius: 50, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { fontSize: 21, fontWeight: '800', marginTop: 22 },
  emptySubtitle: { fontSize: 13, marginTop: 8 },
  shopButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 22, paddingVertical: 13, borderRadius: 12, marginTop: 22 },
  shopText: { color: '#17100C', fontWeight: '900', fontSize: 13 },
});
