// ===========================
// Products Data - Simulated API
// ===========================

const productsData = [
  {
    id: 1,
    name: "عطر الصندل الأصلي",
    price: 250,
    category: "خشبي",
    size: "100ml",
    description:
      "عطر خشبي فاخر يجمع بين نفحات الصندل الطبيعي والعنبر الدافئ. يمنحك إحساساً بالفخامة والأناقة طوال اليوم. مثالي للمناسبات الخاصة والسهرات.",
    image: "images/عطر الصندل الأصلي.jpg",
    rating: 4.8,
    inStock: true,
  },
  {
    id: 2,
    name: "عطر العنب الذهبي",
    price: 300,
    category: "فاكهي",
    size: "50ml",
    description:
      "عطر فاكهي منعش بنفحات العنب الذهبي الممزوجة بلمسات من المسك الأبيض. يتميز بثباته القوي ورائحته الجذابة التي تدوم لساعات طويلة.",
    image: "images/عطر العنب الذهبي.jpg",
    rating: 4.5,
    inStock: true,
  },
  {
    id: 3,
    name: "عطر الفانيليا الحلو",
    price: 200,
    category: "حلو",
    size: "75ml",
    description:
      "عطر حلو دافئ بنفحات الفانيليا الطبيعية والكراميل. يناسب الأجواء الشتوية والمسائية. رائحة لا تُقاوم تجذب الأنظار أينما ذهبت.",
    image: "images/عطر الفانيليا الحلو.jpg",
    rating: 4.7,
    inStock: true,
  },
  {
    id: 4,
    name: "عطر اللافندر النقي",
    price: 180,
    category: "زهري",
    size: "100ml",
    description:
      "عطر زهري هادئ ومنعش بنفحات اللافندر النقي والبرغموت. يمنحك شعوراً بالراحة والهدوء. مثالي للاستخدام اليومي وأوقات العمل.",
    image: "images/عطر اللافندر النقي.jpg",
    rating: 4.3,
    inStock: true,
  },
  {
    id: 5,
    name: "عطر الورد الملكي",
    price: 350,
    category: "زهري",
    size: "100ml",
    description:
      "عطر زهري فاخر بنفحات الورد الطائفي الملكي الممزوج بالعود الكمبودي. تركيبة حصرية تمنحك حضوراً مميزاً وأنيقاً في كل مكان.",
    image: "images/عطر الورد الملكي.webp",
    rating: 4.9,
    inStock: true,
  },
  {
    id: 6,
    name: "عطر الياسمين الأصلي",
    price: 280,
    category: "زهري",
    size: "75ml",
    description:
      "عطر الياسمين الأصلي بنفحات زهرية فريدة من نوعها. يتميز بتركيبة استثنائية من الياسمين العربي الأصيل مع لمسات من خشب الأرز.",
    image: "images/عطر الياسمين الأصلي.jpg",
    rating: 4.6,
    inStock: true,
  },
];

// Slider data for hero section
const sliderData = [
  {
    image: "images/Hero.jpg",
    title: "عطور الياسمين",
    subtitle: "اكتشف مجموعتنا الفريدة من العطور الفاخرة المصنوعة بعناية من أجود المكونات الطبيعية",
    btnText: "تسوق الآن",
    btnLink: "pages/products.html",
  },
  {
    image: "images/عطر الورد الملكي.webp",
    title: "عطر الورد الملكي",
    subtitle: "أناقة ملكية في كل قطرة - اكتشف أفخم عطورنا بنفحات الورد الطائفي والعود الكمبودي",
    btnText: "اطلب الآن",
    btnLink: "pages/product-details.html?id=5",
  },
  {
    image: "images/عطر الياسمين الأصلي.jpg",
    title: "عطر الياسمين الأصلي",
    subtitle: "عبير الياسمين العربي الأصيل يأخذك في رحلة عطرية لا تُنسى",
    btnText: "اكتشف المزيد",
    btnLink: "pages/product-details.html?id=6",
  },
];

// Categories
const categoriesData = [
  { name: "زهري", icon: "fas fa-spa", count: 3 },
  { name: "خشبي", icon: "fas fa-tree", count: 1 },
  { name: "فاكهي", icon: "fas fa-lemon", count: 1 },
  { name: "حلو", icon: "fas fa-candy-cane", count: 1 },
];

// Simulate API fetch with delay
const fetchProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...productsData]);
    }, 600);
  });
};

const fetchProductById = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const product = productsData.find((p) => p.id === parseInt(id));
      if (product) {
        resolve({ ...product });
      } else {
        reject(new Error("المنتج غير موجود"));
      }
    }, 400);
  });
};

const fetchCategories = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...categoriesData]);
    }, 300);
  });
};

export {
  productsData,
  sliderData,
  categoriesData,
  fetchProducts,
  fetchProductById,
  fetchCategories,
};
