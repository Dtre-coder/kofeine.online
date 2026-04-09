export interface CustomizationOption {
  id: string;
  label: string;
  options: { value: string; label: string; priceAdd: number }[];
}

export interface MenuItem {
  id: string;
  cafeId: string;
  name: string;
  description: string;
  price: number;
  category: string;
  subcategory?: string;
  image: string;
  popular: boolean;
  tags: string[];
  customizations: CustomizationOption[];
}

export interface MenuCategory {
  id: string;
  cafeId: string;
  name: string;
  icon: string;
  itemCount: number;
}

const defaultDrinkCustomizations: CustomizationOption[] = [
  {
    id: 'size',
    label: 'Объём',
    options: [
      { value: 'S', label: 'S · 250 мл', priceAdd: 0 },
      { value: 'M', label: 'M · 350 мл', priceAdd: 50 },
      { value: 'L', label: 'L · 450 мл', priceAdd: 90 },
    ],
  },
  {
    id: 'milk',
    label: 'Молоко',
    options: [
      { value: 'classic', label: 'Классическое', priceAdd: 0 },
      { value: 'oat', label: 'Овсяное', priceAdd: 70 },
      { value: 'coconut', label: 'Кокосовое', priceAdd: 70 },
      { value: 'almond', label: 'Миндальное', priceAdd: 80 },
      { value: 'soy', label: 'Соевое', priceAdd: 60 },
      { value: 'lactose-free', label: 'Безлактозное', priceAdd: 50 },
    ],
  },
  {
    id: 'syrup',
    label: 'Сироп',
    options: [
      { value: 'none', label: 'Без сиропа', priceAdd: 0 },
      { value: 'vanilla', label: 'Ваниль', priceAdd: 50 },
      { value: 'caramel', label: 'Карамель', priceAdd: 50 },
      { value: 'hazelnut', label: 'Лесной орех', priceAdd: 50 },
      { value: 'lavender', label: 'Лаванда', priceAdd: 60 },
      { value: 'coconut', label: 'Кокос', priceAdd: 50 },
    ],
  },
  {
    id: 'sugar',
    label: 'Сахар',
    options: [
      { value: 'none', label: 'Без сахара', priceAdd: 0 },
      { value: '1', label: '1 ложка', priceAdd: 0 },
      { value: '2', label: '2 ложки', priceAdd: 0 },
    ],
  },
  {
    id: 'extra-shot',
    label: 'Доп. шот',
    options: [
      { value: 'none', label: 'Без доп. шота', priceAdd: 0 },
      { value: '1', label: '+ 1 шот', priceAdd: 80 },
      { value: '2', label: '+ 2 шота', priceAdd: 150 },
    ],
  },
  {
    id: 'temperature',
    label: 'Температура',
    options: [
      { value: 'hot', label: 'Горячий', priceAdd: 0 },
      { value: 'iced', label: 'Холодный', priceAdd: 0 },
    ],
  },
];

const lightFoodCustomizations: CustomizationOption[] = [
  {
    id: 'size',
    label: 'Порция',
    options: [
      { value: 'standard', label: 'Стандартная', priceAdd: 0 },
      { value: 'large', label: 'Большая', priceAdd: 120 },
    ],
  },
];

export const menuItems: MenuItem[] = [
  // ─── SIMPLE COFFEE ─────────────────────────────
  // Кофе
  { id: 'sc-espresso', cafeId: 'simple-coffee', name: 'Эспрессо', description: 'Классический двойной эспрессо из зерна собственной обжарки', price: 180, category: 'Кофе', subcategory: 'Эспрессо', image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&h=400&fit=crop', popular: true, tags: ['хит', 'классика'], customizations: defaultDrinkCustomizations },
  { id: 'sc-cappuccino', cafeId: 'simple-coffee', name: 'Капучино', description: 'Бархатная молочная пенка и насыщенный эспрессо', price: 250, category: 'Кофе', subcategory: 'Капучино', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=400&fit=crop', popular: true, tags: ['хит', 'молочный'], customizations: defaultDrinkCustomizations },
  { id: 'sc-latte', cafeId: 'simple-coffee', name: 'Латте', description: 'Нежный баланс эспрессо и тёплого молока', price: 270, category: 'Кофе', subcategory: 'Латте', image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&h=400&fit=crop', popular: true, tags: ['молочный', 'мягкий'], customizations: defaultDrinkCustomizations },
  { id: 'sc-flat-white', cafeId: 'simple-coffee', name: 'Флэт уайт', description: 'Плотный, бархатистый, с выраженным кофейным вкусом', price: 290, category: 'Кофе', subcategory: 'Эспрессо', image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=400&h=400&fit=crop', popular: false, tags: ['крепкий'], customizations: defaultDrinkCustomizations },
  { id: 'sc-americano', cafeId: 'simple-coffee', name: 'Американо', description: 'Эспрессо с горячей водой — чистый кофейный вкус', price: 200, category: 'Кофе', subcategory: 'Чёрный кофе', image: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?w=400&h=400&fit=crop', popular: false, tags: ['чёрный', 'классика'], customizations: defaultDrinkCustomizations },
  { id: 'sc-raf', cafeId: 'simple-coffee', name: 'Раф ванильный', description: 'Сливочный кофейный напиток с ванилью', price: 310, category: 'Кофе', subcategory: 'Коктейли', image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=400&fit=crop', popular: true, tags: ['сладкий', 'хит'], customizations: defaultDrinkCustomizations },
  { id: 'sc-cocoa', cafeId: 'simple-coffee', name: 'Какао', description: 'Горячий какао на молоке с зефиркой маршмеллоу', price: 240, category: 'Кофе', subcategory: 'Какао', image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&h=400&fit=crop', popular: false, tags: ['сладкий', 'без кофеина'], customizations: defaultDrinkCustomizations },

  // Чай и не-кофе
  { id: 'sc-matcha', cafeId: 'simple-coffee', name: 'Матча-латте', description: 'Японский матча на овсяном молоке', price: 320, category: 'Чай и напитки', image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400&h=400&fit=crop', popular: true, tags: ['матча', 'хит'], customizations: defaultDrinkCustomizations },
  { id: 'sc-tea-sea-buckthorn', cafeId: 'simple-coffee', name: 'Облепиховый чай', description: 'Согревающий чай с облепихой, мёдом и имбирём', price: 260, category: 'Чай и напитки', image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400&h=400&fit=crop', popular: false, tags: ['согревающий', 'ягодный'], customizations: [] },
  { id: 'sc-smoothie-berry', cafeId: 'simple-coffee', name: 'Смузи ягодный', description: 'Микс из малины, черники и банана', price: 340, category: 'Чай и напитки', image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=400&fit=crop', popular: false, tags: ['холодный', 'фруктовый'], customizations: [] },

  // Завтраки
  { id: 'sc-syrniki', cafeId: 'simple-coffee', name: 'Сырники Simple', description: 'Фирменные сырники с рикоттой, подаются со сметаной и ягодами', price: 350, category: 'Завтраки', image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&h=400&fit=crop', popular: true, tags: ['хит', 'фирменное'], customizations: lightFoodCustomizations },
  { id: 'sc-oatmeal', cafeId: 'simple-coffee', name: 'Каша овсяная', description: 'Овсяная каша на молоке с орехами, ягодами и мёдом', price: 280, category: 'Завтраки', image: 'https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=400&h=400&fit=crop', popular: false, tags: ['завтрак', 'полезное'], customizations: lightFoodCustomizations },
  { id: 'sc-croissant-salmon', cafeId: 'simple-coffee', name: 'Круассан с лососем', description: 'Хрустящий круассан, слабосолёный лосось, крем-чиз, каперсы', price: 420, category: 'Завтраки', image: 'https://images.unsplash.com/photo-1549903072-7e6e0bedb7bc?w=400&h=400&fit=crop', popular: true, tags: ['хит', 'выпечка'], customizations: lightFoodCustomizations },

  // Десерты
  { id: 'sc-cheesecake', cafeId: 'simple-coffee', name: 'Чизкейк', description: 'Классический нью-йоркский чизкейк', price: 340, category: 'Десерты', image: 'https://images.unsplash.com/photo-1524351199432-d330df15f286?w=400&h=400&fit=crop', popular: true, tags: ['десерт', 'классика'], customizations: [] },
  { id: 'sc-croissant-almond', cafeId: 'simple-coffee', name: 'Круассан миндальный', description: 'Хрустящий круассан с миндальным кремом', price: 280, category: 'Десерты', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=400&h=400&fit=crop', popular: false, tags: ['выпечка', 'сладкое'], customizations: [] },
  { id: 'sc-cookie', cafeId: 'simple-coffee', name: 'Печенье с шоколадом', description: 'Мягкое cookie с кусочками тёмного шоколада', price: 190, category: 'Десерты', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=400&fit=crop', popular: false, tags: ['десерт', 'шоколад'], customizations: [] },

  // Еда
  { id: 'sc-sandwich-chicken', cafeId: 'simple-coffee', name: 'Сэндвич с курицей', description: 'Чиабатта, куриная грудка, песто, томаты, руккола', price: 380, category: 'Еда', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=400&fit=crop', popular: false, tags: ['сытное', 'обед'], customizations: lightFoodCustomizations },
  { id: 'sc-wrap-veggie', cafeId: 'simple-coffee', name: 'Рап овощной', description: 'Тортилья с хумусом, авокадо, овощами гриль и микрозеленью', price: 360, category: 'Еда', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=400&fit=crop', popular: false, tags: ['веган', 'лёгкое'], customizations: lightFoodCustomizations },

  // ─── DÜO COFFEE ─────────────────────────────
  // Кофе
  { id: 'duo-filter', cafeId: 'duo-coffee', name: 'Фильтр-кофе дня', description: 'Микролот, меняется каждую неделю. Спросите бариста о текущем зерне', price: 250, category: 'Кофе', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop', popular: true, tags: ['specialty', 'хит'], customizations: defaultDrinkCustomizations },
  { id: 'duo-cappuccino', cafeId: 'duo-coffee', name: 'Капучино', description: 'Specialty-зерно, идеальная текстура молочной пенки', price: 280, category: 'Кофе', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=400&fit=crop', popular: true, tags: ['классика', 'молочный'], customizations: defaultDrinkCustomizations },
  { id: 'duo-espresso', cafeId: 'duo-coffee', name: 'Эспрессо', description: 'Двойной шот из сезонной смеси', price: 200, category: 'Кофе', image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&h=400&fit=crop', popular: false, tags: ['крепкий', 'классика'], customizations: defaultDrinkCustomizations },
  { id: 'duo-flat-white', cafeId: 'duo-coffee', name: 'Флэт уайт', description: 'Бархатистый, плотный, с фруктовыми нотами зерна', price: 310, category: 'Кофе', image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=400&h=400&fit=crop', popular: false, tags: ['specialty'], customizations: defaultDrinkCustomizations },

  // Не-кофе
  { id: 'duo-matcha', cafeId: 'duo-coffee', name: 'Матча-латте', description: 'Церемониальный матча из Удзи на миндальном молоке', price: 350, category: 'Не-кофе', image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400&h=400&fit=crop', popular: true, tags: ['матча', 'хит'], customizations: defaultDrinkCustomizations },
  { id: 'duo-cocoa', cafeId: 'duo-coffee', name: 'Какао DÜO', description: 'Горячий шоколад из бельгийского какао с маршмеллоу', price: 290, category: 'Не-кофе', image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&h=400&fit=crop', popular: false, tags: ['сладкий'], customizations: defaultDrinkCustomizations },

  // Еда
  { id: 'duo-bagel-salmon', cafeId: 'duo-coffee', name: 'Бейгл с лососем', description: 'Свежий бейгл, крем-чиз, слабосолёный лосось, каперсы, укроп', price: 450, category: 'Еда', image: 'https://images.unsplash.com/photo-1592415486689-125cbbfcbee2?w=400&h=400&fit=crop', popular: true, tags: ['хит', 'фирменное'], customizations: lightFoodCustomizations },
  { id: 'duo-bagel-avocado', cafeId: 'duo-coffee', name: 'Бейгл с авокадо', description: 'Бейгл, авокадо, яйцо пашот, микрозелень, чили-флейкс', price: 420, category: 'Еда', image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=400&fit=crop', popular: true, tags: ['завтрак', 'хит'], customizations: lightFoodCustomizations },
  { id: 'duo-bowl-grain', cafeId: 'duo-coffee', name: 'Грейн-боул', description: 'Киноа, авокадо, эдамаме, тахини-дрессинг, микрозелень', price: 480, category: 'Еда', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=400&fit=crop', popular: false, tags: ['полезное', 'боул'], customizations: lightFoodCustomizations },
  { id: 'duo-eggs-benedict', cafeId: 'duo-coffee', name: 'Яйца Бенедикт', description: 'Два яйца пашот, голландский соус, бекон, маффин', price: 460, category: 'Еда', image: 'https://images.unsplash.com/photo-1608039829572-9b0175abdf3e?w=400&h=400&fit=crop', popular: false, tags: ['завтрак', 'классика'], customizations: lightFoodCustomizations },

  // Десерты
  { id: 'duo-tiramisu', cafeId: 'duo-coffee', name: 'Тирамису DÜO', description: 'Авторское тирамису на маскарпоне с эспрессо собственной обжарки', price: 380, category: 'Десерты', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=400&fit=crop', popular: true, tags: ['фирменное', 'десерт'], customizations: [] },
  { id: 'duo-croissant', cafeId: 'duo-coffee', name: 'Круассан классический', description: 'Слоёный круассан из французского масла, выпечка каждое утро', price: 220, category: 'Десерты', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=400&h=400&fit=crop', popular: false, tags: ['выпечка'], customizations: [] },

  // ─── DRINKIT ─────────────────────────────
  // Кофе
  { id: 'dr-flat-white', cafeId: 'drinkit', name: 'Флэт уайт', description: 'Двойной эспрессо с бархатистым молоком — наш бестселлер', price: 290, category: 'Классический кофе', image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=400&h=400&fit=crop', popular: true, tags: ['хит', '#1'], customizations: defaultDrinkCustomizations },
  { id: 'dr-cappuccino', cafeId: 'drinkit', name: 'Капучино', description: 'Идеальные пропорции, стабильный вкус каждый раз', price: 250, category: 'Классический кофе', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=400&fit=crop', popular: true, tags: ['классика'], customizations: defaultDrinkCustomizations },
  { id: 'dr-latte', cafeId: 'drinkit', name: 'Латте', description: 'Мягкий и нежный, с лёгкой сладостью молока', price: 270, category: 'Классический кофе', image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&h=400&fit=crop', popular: false, tags: ['молочный'], customizations: defaultDrinkCustomizations },
  { id: 'dr-americano', cafeId: 'drinkit', name: 'Американо', description: 'Чистый вкус кофе, без лишнего', price: 190, category: 'Классический кофе', image: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?w=400&h=400&fit=crop', popular: false, tags: ['чёрный'], customizations: defaultDrinkCustomizations },

  // Авторские
  { id: 'dr-caramel-raf', cafeId: 'drinkit', name: 'Карамельный раф', description: 'Фирменный раф с солёной карамелью и сливками', price: 340, category: 'Авторские напитки', image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=400&fit=crop', popular: true, tags: ['хит', 'авторское'], customizations: defaultDrinkCustomizations },
  { id: 'dr-lavender-latte', cafeId: 'drinkit', name: 'Лавандовый латте', description: 'Латте с лавандовым сиропом и нотой ванили', price: 320, category: 'Авторские напитки', image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&h=400&fit=crop', popular: false, tags: ['авторское', 'цветочный'], customizations: defaultDrinkCustomizations },
  { id: 'dr-bumble', cafeId: 'drinkit', name: 'Бамбл', description: 'Эспрессо, апельсиновый сок, карамель — бодрость и свежесть', price: 310, category: 'Авторские напитки', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=400&fit=crop', popular: true, tags: ['холодный', 'цитрус'], customizations: defaultDrinkCustomizations },

  // Матча
  { id: 'dr-matcha-latte', cafeId: 'drinkit', name: 'Матча-латте', description: 'Классический матча на вспененном молоке', price: 310, category: 'Матча', image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400&h=400&fit=crop', popular: true, tags: ['матча', 'хит'], customizations: defaultDrinkCustomizations },
  { id: 'dr-matcha-tonic', cafeId: 'drinkit', name: 'Матча-тоник', description: 'Холодный матча с тоником и лаймом', price: 330, category: 'Матча', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=400&fit=crop', popular: true, tags: ['холодный', 'матча'], customizations: [] },

  // Cold drinks
  { id: 'dr-cold-brew', cafeId: 'drinkit', name: 'Cold Brew', description: 'Кофе холодного заваривания, 12 часов экстракции', price: 280, category: 'Cold drinks', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=400&fit=crop', popular: false, tags: ['холодный', 'чёрный'], customizations: defaultDrinkCustomizations },
  { id: 'dr-ice-latte', cafeId: 'drinkit', name: 'Айс-латте', description: 'Охлаждённый латте со льдом', price: 280, category: 'Cold drinks', image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400&h=400&fit=crop', popular: false, tags: ['холодный', 'молочный'], customizations: defaultDrinkCustomizations },

  // Еда
  { id: 'dr-sandwich', cafeId: 'drinkit', name: 'Сэндвич с индейкой', description: 'Чиабатта, индейка, томат, руккола, медово-горчичный соус', price: 360, category: 'Еда', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=400&fit=crop', popular: false, tags: ['сытное'], customizations: lightFoodCustomizations },
  { id: 'dr-syrniki', cafeId: 'drinkit', name: 'Сырники', description: 'Творожные сырники с ягодным соусом и сметаной', price: 320, category: 'Еда', image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&h=400&fit=crop', popular: false, tags: ['завтрак'], customizations: lightFoodCustomizations },
  { id: 'dr-cookie', cafeId: 'drinkit', name: 'Cookie шоколадный', description: 'Мягкое печенье с кусочками шоколада', price: 180, category: 'Еда', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=400&fit=crop', popular: false, tags: ['десерт'], customizations: [] },

  // ─── БИБЛИОТЕКА ─────────────────────────────
  { id: 'bib-v60', cafeId: 'biblioteka', name: 'V60 Эфиопия', description: 'Воронка V60, зерно Эфиопия Иргачеффе — цветочные и цитрусовые ноты', price: 300, category: 'Кофе', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop', popular: true, tags: ['specialty', 'альтернатива'], customizations: defaultDrinkCustomizations },
  { id: 'bib-cappuccino', cafeId: 'biblioteka', name: 'Капучино', description: 'Мягкий капучино для неспешного чтения', price: 260, category: 'Кофе', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=400&fit=crop', popular: true, tags: ['классика'], customizations: defaultDrinkCustomizations },
  { id: 'bib-dahongpao', cafeId: 'biblioteka', name: 'Да Хун Пао', description: 'Знаменитый утёсный улун с медовыми и карамельными нотами', price: 320, category: 'Чай', image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400&h=400&fit=crop', popular: true, tags: ['чай', 'premium'], customizations: [] },
  { id: 'bib-jasmine', cafeId: 'biblioteka', name: 'Жасминовый зелёный', description: 'Лёгкий зелёный чай с цветками жасмина', price: 240, category: 'Чай', image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400&h=400&fit=crop', popular: false, tags: ['чай', 'лёгкий'], customizations: [] },
  { id: 'bib-medovik', cafeId: 'biblioteka', name: 'Медовик «Библиотека»', description: 'Авторский медовик: 12 тончайших коржей, крем из маскарпоне', price: 380, category: 'Десерты', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=400&fit=crop', popular: true, tags: ['фирменное', 'хит'], customizations: [] },
  { id: 'bib-napoleon', cafeId: 'biblioteka', name: 'Наполеон', description: 'Классический наполеон с заварным кремом', price: 340, category: 'Десерты', image: 'https://images.unsplash.com/photo-1524351199432-d330df15f286?w=400&h=400&fit=crop', popular: false, tags: ['десерт', 'классика'], customizations: [] },
  { id: 'bib-quiche', cafeId: 'biblioteka', name: 'Киш с лососем', description: 'Открытый пирог с лососем, шпинатом и сливочной заливкой', price: 400, category: 'Еда', image: 'https://images.unsplash.com/photo-1519996529931-28324d5a630e?w=400&h=400&fit=crop', popular: false, tags: ['сытное', 'обед'], customizations: lightFoodCustomizations },

  // ─── BUSHIDO ─────────────────────────────
  { id: 'bu-double-espresso', cafeId: 'bushido', name: 'Double Espresso', description: 'Двойной шот тёмной обжарки — заряд на весь день', price: 200, category: 'Кофе', image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&h=400&fit=crop', popular: true, tags: ['крепкий', 'хит'], customizations: defaultDrinkCustomizations },
  { id: 'bu-cold-brew', cafeId: 'bushido', name: 'Cold Brew Classic', description: 'Холодное заваривание 18 часов, подача со льдом', price: 300, category: 'Кофе', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=400&fit=crop', popular: true, tags: ['хит', 'холодный'], customizations: defaultDrinkCustomizations },
  { id: 'bu-raf-bushido', cafeId: 'bushido', name: 'Раф «Бушидо»', description: 'Фирменный раф с карамелью, корицей и щепоткой чили', price: 350, category: 'Кофе', image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=400&fit=crop', popular: true, tags: ['фирменное', 'авторское'], customizations: defaultDrinkCustomizations },
  { id: 'bu-cappuccino', cafeId: 'bushido', name: 'Капучино', description: 'Капучино на двойном шоте — насыщенный и бодрящий', price: 270, category: 'Кофе', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=400&fit=crop', popular: false, tags: ['крепкий'], customizations: defaultDrinkCustomizations },
  { id: 'bu-lemonade-espresso', cafeId: 'bushido', name: 'Эспрессо-лимонад', description: 'Двойной эспрессо, лимонад, лёд — urban refreshment', price: 320, category: 'Холодные напитки', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=400&fit=crop', popular: false, tags: ['холодный', 'авторское'], customizations: [] },
  { id: 'bu-tonic-espresso', cafeId: 'bushido', name: 'Эспрессо-тоник', description: 'Эспрессо + тоник + апельсиновая цедра', price: 310, category: 'Холодные напитки', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=400&fit=crop', popular: true, tags: ['холодный', 'хит'], customizations: [] },
  { id: 'bu-hotdog', cafeId: 'bushido', name: 'Хот-дог Urban', description: 'Фирменный хот-дог с карамелизированным луком и горчицей', price: 320, category: 'Стрит-фуд', image: 'https://images.unsplash.com/photo-1612392062126-a3b0f0dbed44?w=400&h=400&fit=crop', popular: false, tags: ['стрит-фуд', 'сытное'], customizations: lightFoodCustomizations },
  { id: 'bu-fries', cafeId: 'bushido', name: 'Картофель фри', description: 'Хрустящий фри с трюфельным маслом и пармезаном', price: 280, category: 'Стрит-фуд', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=400&fit=crop', popular: false, tags: ['стрит-фуд'], customizations: lightFoodCustomizations },
];

export const getMenuForCafe = (cafeId: string): MenuItem[] =>
  menuItems.filter(item => item.cafeId === cafeId);

export const getCategoriesForCafe = (cafeId: string): string[] => {
  const items = getMenuForCafe(cafeId);
  return [...new Set(items.map(item => item.category))];
};

export const getPopularItemsForCafe = (cafeId: string): MenuItem[] =>
  menuItems.filter(item => item.cafeId === cafeId && item.popular);

export const getMenuItemById = (id: string): MenuItem | undefined =>
  menuItems.find(item => item.id === id);
