import React from 'react';
import { Image } from 'expo-image';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { useRouter } from 'expo-router';
import { Product } from '../constants/data';
import { translate } from '../constants/i18n';
import { useAppContext } from '../app/store/AppContext';

type Props = { item: Product };

export default function Cards({ item }: Props) {
  const router = useRouter();
  const { theme, language } = useAppContext();
  const isRTL = language !== 'en';
  const colors = theme === 'dark'
    ? { card: '#211915', border: '#493526', text: '#F5E9D5', muted: '#A99A88', accent: '#D4A354', image: '#30231A' }
    : { card: '#FFFFFF', border: '#E6D9C8', text: '#291D17', muted: '#76695D', accent: '#A8752D', image: '#EBDDC9' };

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <TouchableOpacity
        accessibilityRole="button"
        accessibilityLabel={item.name}
        activeOpacity={0.85}
        onPress={() => router.push({ pathname: '/page2', params: { id: item.id } })}
      >
        {item.image ? (
          <Image
            source={item.image}
            style={[styles.image, { backgroundColor: colors.image }]}
            contentFit="cover"
          />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Feather name="coffee" size={34} color={colors.accent} />
          </View>
        )}
        <View style={[styles.details, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
          <Text style={[styles.category, { color: colors.accent }]}>{item.category}</Text>
          <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>{item.name}</Text>
          <Text style={[styles.unit, { color: colors.muted }]}>{item.unit}</Text>
          <Text style={[styles.price, { color: colors.accent }]}>{item.price.toFixed(2)} ₪</Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        accessibilityRole="button"
        style={[styles.addButton, { backgroundColor: colors.accent }]}
        onPress={() => router.push({ pathname: '/page2', params: { id: item.id } })}
      >
        <Feather name="plus" size={17} color="#17100C" />
        <Text style={styles.addText}>{translate(language, 'addToCart')}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, borderRadius: 17, margin: 6, padding: 8, borderWidth: 1, overflow: 'hidden' },
  image: { width: '100%', height: 132, borderRadius: 12 },
  imagePlaceholder: { position: 'absolute', top: 0, left: 0, right: 0, height: 132, alignItems: 'center', justifyContent: 'center' },
  details: { paddingTop: 10 },
  category: { fontSize: 10 },
  name: { fontSize: 14, fontWeight: '800', marginTop: 6 },
  unit: { fontSize: 10, marginTop: 4 },
  price: { fontSize: 16, fontWeight: '900', marginTop: 6 },
  addButton: { height: 38, borderRadius: 10, marginTop: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  addText: { color: '#17100C', fontWeight: '800', fontSize: 11 },
});
