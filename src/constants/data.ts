
import type { ImageSourcePropType } from 'react-native';

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  image: ImageSourcePropType;
  description: string;
};

export const categories = [
  "الكل",
  "لحوم مدخنة",
  "سندويشات",
  "مشروبات",
];

export const data: Product[] = [
  {
    id: "1",
    name: "Smoked Brisket",
    category: "لحوم مدخنة",
    price: 90,
    unit: "للكيلو",
    image: require('../../images/dishes/smoked-brisket.jpg'),
    description: "لحمة مدخنة بطعم غني ومميز",
  },
  {
    id: "2",
    name: "Brisket Sandwich",
    category: "سندويشات",
    price: 25,
    unit: "للحبة",
    image: require('../../images/dishes/brisket-sandwich.jpg'),
    description: "سندويش لحمة شهي",
  },

  
  {
    id: "3",
    name: "Smoked Chicken",
    category: "لحوم مدخنة",
    price: 90,
    unit: "للكيلو",
    image: require('../../images/dishes/smoked-chicken.jpg'),
    description: "دجاج مدخن بنكهة رائعة",
  },
  {
    id: "4",
    name: "Premium Smoked Meat",
    category: "لحوم مدخنة",
    price: 99,
    unit: "للكيلو",
    image: require('../../images/dishes/premium-smoked-meat.jpg'),
    description: "اختيار مميز لعشاق اللحوم",
  },
  {
    id: "5",
    name: "Smoked Shawarma",
    category: "لحوم مدخنة",
    price: 90,
    unit: "للكيلو",
    image: require('../../images/dishes/smoked-shawarma.jpg'),
    description: "شاورما بنكهة التدخين",
  },


  {
    id: "8",
    name: "Cola",
    category: "مشروبات",
    price: 7,
    unit: "للحبة",
    image: require('../../images/dishes/cola.jpg'),
    description: "مشروب غازي",
  },
  {
    id: "9",
    name: "Cola Zero",
    category: "مشروبات",
    price: 10,
    unit: "للحبة",
    image: require('../../images/dishes/cola-zero.jpg'),
    description: "مشروب غازي",
  },
  {
    id: "10",
    name: "Fanta",
    category: "مشروبات",
    price: 7,
    unit: "للحبة",
    image: require('../../images/dishes/fanta.jpg'),
    description: "مشروب منعش",
  },
  {
    id: "11",
    name: "Sprite",
    category: "مشروبات",
    price: 7,
    unit: "للحبة",
    image: require('../../images/dishes/sprite.jpg'),
    description: "مشروب منعش",
  },
   {
    id: "13",
    name: "Brisket Sandwich",
    category: "سندويشات",
    price: 25,
    unit: "للحبة",
    image: require('../../images/dishes/brisket-sandwich.jpg'),
    description: "سندويش لحمة شهي",
  },
   {
    id: "14",
    name: "Red Bull",
    category: "مشروبات",
    price: 7,
    unit: "للحبة",
    image: require('../../images/dishes/red-bull.webp'),
    description: "مشروب منعش",
  },



  
];
