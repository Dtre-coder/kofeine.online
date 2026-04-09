export interface CafeTheme {
  primary: string;
  secondary: string;
  accent: string;
  bg: string;
  gradient: string;
  mood: string;
  textTone: string;
}

export interface CafeFact {
  id: string;
  emoji: string;
  title: string;
  text: string;
}

export interface CafeReview {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface Cafe {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  longDescription: string;
  address: string;
  coordinates: [number, number];
  rating: number;
  reviewCount: number;
  priceRange: string;
  cuisine: string[];
  workingHours: string;
  phone: string;
  website?: string;
  heroImage: string;
  galleryImages: string[];
  theme: CafeTheme;
  facts: CafeFact[];
  reviews: CafeReview[];
  popular: boolean;
  featured?: boolean;
  tryFirst: string[];
}

export const cafes: Cafe[] = [
  {
    id: 'simple-coffee',
    name: 'Simple Coffee',
    slug: 'simple-coffee',
    tagline: 'Просто хороший кофе. Каждый день.',
    description: 'Уютная сеть кофеен, где каждая чашка — маленький ритуал. Simple Coffee — про комфорт без лишнего, про завтраки с душой и кофе, который всегда попадает в настроение.',
    longDescription: 'Simple Coffee начинался как одна маленькая точка на карте Екатеринбурга. Сегодня это сеть, которую узнают по тёплой атмосфере, фирменным сырникам и аромату свежеобжаренного зерна. Здесь не торопят — здесь наслаждаются моментом. Каждое утро команда обжарщиков проверяет зерно, бариста калибрует помол, а кухня готовит завтраки из локальных продуктов.',
    address: 'ул. Малышева, 42',
    coordinates: [56.8380, 60.5975],
    rating: 4.8,
    reviewCount: 342,
    priceRange: '₽₽',
    cuisine: ['Кофе', 'Завтраки', 'Десерты', 'Выпечка'],
    workingHours: '07:00 — 22:00',
    phone: '+7 (343) 200-00-01',
    heroImage: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&h=600&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&h=400&fit=crop',
    ],
    theme: {
      primary: '#D4956A',
      secondary: '#F9ECE6',
      accent: '#A66036',
      bg: '#FDF8F6',
      gradient: 'linear-gradient(135deg, #FDF8F6 0%, #F9ECE6 100%)',
      mood: 'warm',
      textTone: 'Тёплый, домашний, приветливый',
    },
    facts: [
      { id: 'f1', emoji: '☕', title: 'Первая чашка', text: 'Первый Simple Coffee открылся в 2017 году на Малышева — тогда в зале было всего 6 столиков' },
      { id: 'f2', emoji: '🫘', title: 'Своя обжарка', text: 'Зерно обжаривают на собственном ростере каждое утро перед открытием' },
      { id: 'f3', emoji: '🥇', title: 'Хит #1', text: 'Капучино на овсяном молоке — самый заказываемый напиток уже 3 года подряд' },
      { id: 'f4', emoji: '🧁', title: 'Фирменный десерт', text: 'Сырники Simple готовят по рецепту бабушки основателя — с добавлением рикотты' },
    ],
    reviews: [
      { id: 'r1', author: 'Мария К.', rating: 5, text: 'Лучшие завтраки в городе. Сырники божественные!', date: '2024-01-15' },
      { id: 'r2', author: 'Дмитрий В.', rating: 5, text: 'Атмосфера как дома, но кофе лучше.', date: '2024-02-03' },
      { id: 'r3', author: 'Анна С.', rating: 4, text: 'Уютно, вкусно, не торопят. Идеально для работы.', date: '2024-01-28' },
    ],
    popular: true,
    featured: true,
    tryFirst: ['Капучино на овсяном', 'Сырники Simple', 'Круассан с лососем'],
  },
  {
    id: 'duo-coffee',
    name: 'DÜO Coffee',
    slug: 'duo-coffee',
    tagline: 'Всё дело в людях и вкусе.',
    description: 'DÜO — это гастрономический кофейный проект, где specialty-кофе встречается с авторской кухней. Минимализм в подаче, максимализм во вкусе.',
    longDescription: 'DÜO Coffee родился из идеи, что кофейня может быть гастрономическим пространством. Здесь каждый напиток продуман как блюдо, а каждое блюдо — как сочетание с кофе. Бейглы пекут на месте, боулы собирают из сезонных продуктов, а specialty-зерно подбирают под настроение сезона. DÜO — это про баланс между крафтом и технологичностью.',
    address: 'ул. Ленина, 24',
    coordinates: [56.8375, 60.6050],
    rating: 4.9,
    reviewCount: 287,
    priceRange: '₽₽₽',
    cuisine: ['Specialty кофе', 'Бейглы', 'Боулы', 'Десерты'],
    workingHours: '08:00 — 22:00',
    phone: '+7 (343) 200-00-02',
    heroImage: 'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=1200&h=600&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&h=400&fit=crop',
    ],
    theme: {
      primary: '#2C3E6B',
      secondary: '#E8EDF5',
      accent: '#4A6FA5',
      bg: '#F5F7FA',
      gradient: 'linear-gradient(135deg, #F5F7FA 0%, #E8EDF5 100%)',
      mood: 'refined',
      textTone: 'Строгий, элегантный, уверенный',
    },
    facts: [
      { id: 'f1', emoji: '🎯', title: 'Микролоты', text: 'DÜO работает только с микролотами — партии зерна до 50 кг из одного фермерского хозяйства' },
      { id: 'f2', emoji: '🥯', title: 'Бейглы с нуля', text: 'Тесто для бейглов готовят за 24 часа — долгая ферментация даёт тот самый вкус' },
      { id: 'f3', emoji: '🏆', title: 'Признание', text: 'Вошли в топ-10 кофеен Урала по версии Coffee Review в 2023 году' },
      { id: 'f4', emoji: '🌡️', title: 'Точность', text: 'Каждый напиток готовится при контролируемой температуре ±0.5°C' },
    ],
    reviews: [
      { id: 'r1', author: 'Алексей П.', rating: 5, text: 'Лучший specialty в городе. Бариста знает историю каждого зерна.', date: '2024-02-10' },
      { id: 'r2', author: 'Ольга Н.', rating: 5, text: 'Бейглы — отдельный вид искусства. Прихожу сюда каждое утро.', date: '2024-01-20' },
      { id: 'r3', author: 'Игорь М.', rating: 4, text: 'Дорого, но каждый рубль оправдан. Качество на высоте.', date: '2024-02-01' },
    ],
    popular: true,
    featured: true,
    tryFirst: ['Фильтр-кофе дня', 'Бейгл с лососем', 'Матча-латте'],
  },
  {
    id: 'drinkit',
    name: 'Drinkit',
    slug: 'drinkit',
    tagline: 'Цифровая кофейня. Быстро. Точно. Вкусно.',
    description: 'Drinkit — технологичная кофейня нового формата. Заказ в приложении, кастомизация до мелочей, никаких очередей. Кофе, который удобно выбирать.',
    longDescription: 'Drinkit переизобрёл кофейный опыт, убрав всё лишнее. Никаких очередей у кассы — заказ через приложение или на сайте. Кастомизация каждого напитка: от типа молока до количества льда. Это кофейня для тех, кто ценит время и знает, чего хочет. Технология не заменяет вкус — она его усиливает.',
    address: 'ул. 8 Марта, 46',
    coordinates: [56.8310, 60.6010],
    rating: 4.7,
    reviewCount: 521,
    priceRange: '₽₽',
    cuisine: ['Кофе', 'Авторские напитки', 'Снеки', 'Матча'],
    workingHours: '06:30 — 23:00',
    phone: '+7 (343) 200-00-03',
    heroImage: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&h=600&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&h=400&fit=crop',
    ],
    theme: {
      primary: '#1A1A2E',
      secondary: '#E0E0E8',
      accent: '#6C63FF',
      bg: '#F8F8FC',
      gradient: 'linear-gradient(135deg, #F8F8FC 0%, #EEEEF5 100%)',
      mood: 'tech',
      textTone: 'Чёткий, современный, динамичный',
    },
    facts: [
      { id: 'f1', emoji: '⚡', title: 'Скорость', text: 'Средний заказ готовится за 2 минуты 15 секунд — мы засекаем' },
      { id: 'f2', emoji: '📱', title: 'Digital first', text: '87% заказов оформляются через приложение, минуя кассу' },
      { id: 'f3', emoji: '🎨', title: '1000+ комбинаций', text: 'Система кастомизации позволяет собрать более 1000 уникальных напитков' },
      { id: 'f4', emoji: '♻️', title: 'Эко-подход', text: 'Скидка 15% на каждый заказ в свою кружку — заботимся о городе' },
    ],
    reviews: [
      { id: 'r1', author: 'Кирилл Д.', rating: 5, text: 'Самый быстрый кофе в городе. Приложение — огонь!', date: '2024-02-12' },
      { id: 'r2', author: 'Наталья Ш.', rating: 4, text: 'Удобно заказывать. Авторские напитки каждый сезон новые.', date: '2024-01-18' },
      { id: 'r3', author: 'Виктор Л.', rating: 5, text: 'Мой утренний ритуал: заказ в пути, забираю готовый.', date: '2024-02-05' },
    ],
    popular: true,
    tryFirst: ['Флэт уайт', 'Матча-тоник', 'Карамельный раф'],
  },
  {
    id: 'biblioteka',
    name: 'Кофейня «Библиотека»',
    slug: 'biblioteka',
    tagline: 'Между строк — аромат кофе.',
    description: 'Камерная кофейня в центре города, где книжные полки соседствуют с кофейным баром. Идеальное место для тех, кто любит вдумчивость и тишину.',
    longDescription: '«Библиотека» — кофейня для интровертов и книголюбов. Здесь приглушённый свет, настоящие книги на полках, деревянные столы и кофе, сваренный с уважением к зерну. Это место, где можно провести два часа за книгой, не чувствуя, что пора уходить. Десерты готовят по авторским рецептам кондитера, а чайная карта насчитывает 24 сорта.',
    address: 'ул. Первомайская, 15',
    coordinates: [56.8420, 60.5920],
    rating: 4.6,
    reviewCount: 186,
    priceRange: '₽₽',
    cuisine: ['Кофе', 'Чай', 'Авторские десерты', 'Лёгкая кухня'],
    workingHours: '09:00 — 21:00',
    phone: '+7 (343) 200-00-04',
    heroImage: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=1200&h=600&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop',
    ],
    theme: {
      primary: '#5C4033',
      secondary: '#F5EDE4',
      accent: '#8B6914',
      bg: '#FAF7F2',
      gradient: 'linear-gradient(135deg, #FAF7F2 0%, #F5EDE4 100%)',
      mood: 'cozy',
      textTone: 'Тёплый, вдумчивый, литературный',
    },
    facts: [
      { id: 'f1', emoji: '📚', title: '2000+ книг', text: 'На полках — более 2000 книг, и каждую можно взять почитать за кофе' },
      { id: 'f2', emoji: '🍵', title: 'Чайная карта', text: '24 сорта чая, включая редкие улуны из провинции Фуцзянь' },
      { id: 'f3', emoji: '🤫', title: 'Тихие часы', text: 'С 14:00 до 16:00 — «тихие часы» без музыки, только шёпот страниц' },
      { id: 'f4', emoji: '📖', title: 'Книжный клуб', text: 'Каждую субботу в 18:00 — встреча книжного клуба с кофе за счёт заведения' },
    ],
    reviews: [
      { id: 'r1', author: 'Елена Т.', rating: 5, text: 'Моё любимое место для чтения. Тихо, уютно, кофе прекрасный.', date: '2024-01-22' },
      { id: 'r2', author: 'Павел Р.', rating: 4, text: 'Атмосфера потрясающая. Десерты — шедевры.', date: '2024-02-08' },
    ],
    popular: false,
    tryFirst: ['V60 Эфиопия', 'Медовик «Библиотека»', 'Чай Да Хун Пао'],
  },
  {
    id: 'bushido',
    name: 'BUSHIDO Coffee',
    slug: 'bushido',
    tagline: 'Энергия города в каждом глотке.',
    description: 'Urban coffee spot на пересечении стиля и скорости. BUSHIDO — для тех, кто берёт кофе с собой и не останавливается.',
    longDescription: 'BUSHIDO — кофейня с характером. Здесь минимум декора и максимум энергии. Тёмные стены, бетон, неон и музыка, которая держит ритм. Кофе здесь крепкий, как городской дух, а холодные напитки смешивают как коктейли. BUSHIDO не про то, чтобы сидеть — это про то, чтобы заряжаться и двигаться дальше.',
    address: 'пр. Ленина, 50',
    coordinates: [56.8355, 60.6125],
    rating: 4.5,
    reviewCount: 234,
    priceRange: '₽₽',
    cuisine: ['Кофе', 'Холодные напитки', 'Стрит-фуд', 'Энергетики'],
    workingHours: '07:00 — 23:00',
    phone: '+7 (343) 200-00-05',
    heroImage: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=1200&h=600&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefda?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1504630083234-14187a9df0f5?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1485182708500-e8f1f318ba72?w=600&h=400&fit=crop',
    ],
    theme: {
      primary: '#1A1A1A',
      secondary: '#2D2D2D',
      accent: '#FF4D4D',
      bg: '#F5F5F5',
      gradient: 'linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 100%)',
      mood: 'urban',
      textTone: 'Дерзкий, энергичный, городской',
    },
    facts: [
      { id: 'f1', emoji: '🔥', title: 'Dark roast', text: 'Фирменная тёмная обжарка — зерно обжаривают до второго крека для максимальной плотности' },
      { id: 'f2', emoji: '🧊', title: 'Cold brew 18h', text: 'Cold brew настаивается 18 часов при температуре 4°C — никакой горечи, только вкус' },
      { id: 'f3', emoji: '🏙️', title: 'Город на стенах', text: 'Интерьер меняется каждый сезон — стрит-арт от локальных художников Екатеринбурга' },
      { id: 'f4', emoji: '💪', title: 'Double shot стандарт', text: 'Все напитки по умолчанию идут с двойным шотом — и это включено в цену' },
    ],
    reviews: [
      { id: 'r1', author: 'Максим Г.', rating: 5, text: 'Лучший cold brew в городе. Точка.', date: '2024-02-15' },
      { id: 'r2', author: 'Артём К.', rating: 4, text: 'Крутой вайб, крепкий кофе. Мой маст-хэв по утрам.', date: '2024-01-30' },
    ],
    popular: true,
    tryFirst: ['Double espresso', 'Cold brew classic', 'Раф «Бушидо»'],
  },
];

export const getCafeById = (id: string): Cafe | undefined => cafes.find(c => c.id === id);
export const getCafeBySlug = (slug: string): Cafe | undefined => cafes.find(c => c.slug === slug);
export const getPopularCafes = (): Cafe[] => cafes.filter(c => c.popular);
export const getFeaturedCafes = (): Cafe[] => cafes.filter(c => c.featured);
