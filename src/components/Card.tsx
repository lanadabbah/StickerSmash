
import React from 'react';
import { Image } from 'expo-image';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import Feather from '@expo/vector-icons/Feather';

import { Product } from '../constants/data';
import { translate } from '../constants/i18n';
import { useAppContext } from '../app/store/AppContext';

type Props = {
  item: Product;
  onAdd: (item: Product) => void;
  onPress: (item: Product) => void;
};

export default function Card({
  item,
  onAdd,
  onPress
}: Props) {
  const { language } = useAppContext();
  return (
    <View style={styles.card}>

      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => onPress(item)}
      >

        <Image
          source={item.image}
          style={styles.image}
          contentFit="cover"
        />

        <View style={styles.details}>

          <Text style={styles.category}>
            {item.category}
          </Text>

          <Text style={styles.name} numberOfLines={1}>
            {item.name}
          </Text>

          <Text style={styles.unit}>
            {item.unit}
          </Text>

          <Text style={styles.price}>
            {item.price.toFixed(2)} ₪
          </Text>

        </View>

      </TouchableOpacity>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => onAdd(item)}
      >
        <Feather name="plus" size={18} color="#171111" />

        <Text style={styles.addText}>
          {translate(language, 'addToCart')}
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  card: {
    flex: 1,
    backgroundColor: '#242424',
    borderRadius: 18,
    margin: 7,
    padding: 9,
    borderWidth: 1,
    borderColor: '#60482B'
  },

  image: {
    width: '100%',
    height: 145,
    borderRadius: 13,
    backgroundColor: '#333'
  },

  details: {
    alignItems: 'flex-end',
    paddingTop: 12
  },

  category: {
    color: '#B58B45',
    fontSize: 10
  },

  name: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 7
  },

  unit: {
    color: '#999',
    fontSize: 11,
    marginTop: 5
  },

  price: {
    color: '#E4BC72',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 8
  },

  addButton: {
    backgroundColor: '#B58B45',
    height: 40,
    borderRadius: 11,
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7
  },

  addText: {
    color: '#171111',
    fontWeight: 'bold',
    fontSize: 12
  }

});
