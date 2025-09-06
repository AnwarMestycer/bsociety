export interface Product {
  id: string
  name: string
  nameAr: string
  price: number
  description: string
  descriptionAr: string
  image: string
  category: "drinks" | "cakes" | "sandwiches"
  featured?: boolean
}

export const menuData: Product[] = [
  // Drinks
  {
    id: "drink-1",
    name: "Berry Smoothie",
    nameAr: "عصير التوت",
    price: 45,
    description: "Fresh mixed berries blended with yogurt and honey",
    descriptionAr: "توت طازج مخلوط مع الزبادي والعسل",
    image: "/assets/drinks/drink1.jpeg",
    category: "drinks",
    featured: true,
  },
  {
    id: "drink-2",
    name: "Tropical Mango",
    nameAr: "مانجو استوائية",
    price: 40,
    description: "Refreshing mango drink with a tropical twist",
    descriptionAr: "مشروب المانجو المنعش بلمسة استوائية",
    image: "/assets/drinks/drink2.jpeg",
    category: "drinks",
  },
  {
    id: "drink-3",
    name: "Espresso",
    nameAr: "إسبريسو",
    price: 25,
    description: "Rich and bold espresso shot",
    descriptionAr: "جرعة إسبريسو غنية وقوية",
    image: "/assets/drinks/drink3.jpeg",
    category: "drinks",
  },
  {
    id: "drink-4",
    name: "Cappuccino",
    nameAr: "كابتشينو",
    price: 35,
    description: "Classic cappuccino with steamed milk foam",
    descriptionAr: "كابتشينو كلاسيكي مع رغوة الحليب المبخر",
    image: "/assets/drinks/drink4.jpeg",
    category: "drinks",
  },
  {
    id: "drink-5",
    name: "Iced Latte",
    nameAr: "لاتيه مثلج",
    price: 38,
    description: "Smooth iced latte with premium coffee beans",
    descriptionAr: "لاتيه مثلج ناعم مع حبوب القهوة المميزة",
    image: "/assets/drinks/drink5.jpeg",
    category: "drinks",
  },

  // Cakes
  {
    id: "cake-1",
    name: "Chocolate Bundt Cake",
    nameAr: "كيكة الشوكولاتة",
    price: 65,
    description: "Rich chocolate bundt cake served with vanilla ice cream",
    descriptionAr: "كيكة شوكولاتة غنية تقدم مع آيس كريم الفانيليا",
    image: "/assets/cakes/cake1.jpeg",
    category: "cakes",
    featured: true,
  },
  {
    id: "cake-2",
    name: "Strawberry Tart",
    nameAr: "تارت الفراولة",
    price: 55,
    description: "Delicate pastry tart topped with fresh strawberry jam",
    descriptionAr: "تارت معجنات رقيقة مغطاة بمربى الفراولة الطازجة",
    image: "/assets/cakes/cake2.jpeg",
    category: "cakes",
  },
  {
    id: "cake-3",
    name: "Cheesecake",
    nameAr: "تشيز كيك",
    price: 60,
    description: "Creamy New York style cheesecake",
    descriptionAr: "تشيز كيك كريمي على طريقة نيويورك",
    image: "/assets/cakes/cake3.jpeg",
    category: "cakes",
  },
  {
    id: "cake-4",
    name: "Tiramisu",
    nameAr: "تيراميسو",
    price: 70,
    description: "Classic Italian tiramisu with coffee-soaked ladyfingers",
    descriptionAr: "تيراميسو إيطالي كلاسيكي مع أصابع السيدة المنقوعة بالقهوة",
    image: "/assets/cakes/cake4.jpeg",
    category: "cakes",
  },

  // Sandwiches
  {
    id: "sandwich-1",
    name: "Club Sandwich",
    nameAr: "ساندويتش كلوب",
    price: 85,
    description: "Triple-layered sandwich with turkey, bacon, lettuce and tomato",
    descriptionAr: "ساندويتش ثلاثي الطبقات مع الديك الرومي والبيكون والخس والطماطم",
    image: "/assets/sandwiches/sandwich1.jpeg",
    category: "sandwiches",
  },
  {
    id: "sandwich-2",
    name: "Grilled Chicken",
    nameAr: "دجاج مشوي",
    price: 75,
    description: "Grilled chicken breast with fresh vegetables",
    descriptionAr: "صدر دجاج مشوي مع الخضار الطازجة",
    image: "/assets/sandwiches/sandwich2.jpeg",
    category: "sandwiches",
  },
  {
    id: "sandwich-3",
    name: "Tuna Melt",
    nameAr: "تونة ذائبة",
    price: 70,
    description: "Tuna salad sandwich with melted cheese",
    descriptionAr: "ساندويتش سلطة التونة مع الجبن الذائب",
    image: "/assets/sandwiches/sandwich3.jpeg",
    category: "sandwiches",
  },
  {
    id: "sandwich-4",
    name: "Veggie Delight",
    nameAr: "متعة الخضار",
    price: 65,
    description: "Fresh vegetables with hummus and avocado",
    descriptionAr: "خضار طازجة مع الحمص والأفوكادو",
    image: "/assets/drinks/drink6.jpeg",
    category: "sandwiches",
  },
]

export const categories = [
  { id: "all", name: "All Items", nameAr: "جميع العناصر" },
  { id: "drinks", name: "Drinks", nameAr: "المشروبات" },
  { id: "cakes", name: "Cakes", nameAr: "الكيك" },
  { id: "sandwiches", name: "Sandwiches", nameAr: "الساندويتشات" },
]
