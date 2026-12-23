
export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  image: string;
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
    image:
      "",
    description: "لحمة مدخنة بطعم غني ومميز",
  },
  {
    id: "2",
    name: "Brisket Sandwich",
    category: "سندويشات",
    price: 25,
    unit: "للحبة",
    image:
      "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=700",
    description: "سندويش لحمة شهي",
  },

  
  {
    id: "3",
    name: "Smoked Chicken",
    category: "لحوم مدخنة",
    price: 90,
    unit: "للكيلو",
    image:
      "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=700",
    description: "دجاج مدخن بنكهة رائعة",
  },
  {
    id: "4",
    name: "Premium Smoked Meat",
    category: "لحوم مدخنة",
    price: 99,
    unit: "للكيلو",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=700",
    description: "اختيار مميز لعشاق اللحوم",
  },
  {
    id: "5",
    name: "Smoked Shawarma",
    category: "لحوم مدخنة",
    price: 90,
    unit: "للكيلو",
    image:
      "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=700",
    description: "شاورما بنكهة التدخين",
  },


  {
    id: "8",
    name: "Cola",
    category: "مشروبات",
    price: 7,
    unit: "للحبة",
    image:
      "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=700",
    description: "مشروب غازي",
  },
  {
    id: "9",
    name: "Cola Zero",
    category: "مشروبات",
    price: 10,
    unit: "للحبة",
    image:
      "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=700",
    description: "مشروب غازي",
  },
  {
    id: "10",
    name: "Fanta",
    category: "مشروبات",
    price: 7,
    unit: "للحبة",
    image:
      "https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=700",
    description: "مشروب منعش",
  },
  {
    id: "11",
    name: "Sprite",
    category: "مشروبات",
    price: 7,
    unit: "للحبة",
    image:
      "https://images.unsplash.com/photo-1625772299848-391b6a6b7723?w=700",
    description: "مشروب منعش",
  },
   {
    id: "13",
    name: "Brisket Sandwich",
    category: "سندويشات",
    price: 25,
    unit: "للحبة",
    image:
      "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=700",
    description: "سندويش لحمة شهي",
  },
   {
    id: "14",
    name: "Red Bull",
    category: "مشروبات",
    price: 7,
    unit: "للحبة",
    image:
      "https://www.redbull.com/energydrink/v1/resources/storyblok/images/f/287059/528x1348/d52df1907a/us_sf-jb_250ml_the-sea-blue-edition-sugarfree_country_rgb_packrq-2269_cold_closed_front_com_full.png/m/352x0",
    description: "مشروب منعش",
  },



  
];
