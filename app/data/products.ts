import type { Product } from '~/types/product'
import Iphone16ProImage from '~/assets/images/Apple-iphone-16-pro-natural-titanium-1Tb-Front-Back-View.webp'

export const products: Product[] = [
  // --- iPHONE ---
  {
    id: 1,
    slug: 'iphone-16-pro-256gb-natural-titanium',
    title: 'iPhone 16 Pro',
    characteristicsTitle: 'Створений для Apple Intelligence',
    recommended: true,
    category: 'iphone',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '256 GB',
    color: 'Natural Titanium',
    price: 54999,
    oldPrice: 58999,
    availability: 'in_stock',
    condition: 'new',
    badge: 'Хіт продажу',
    description: 'На вересневій презентації Тім Кук назвав цей смартфон «найпрогресивнішим iPhone в історії». Його корпус виготовлено з титану Grade 5 з новим мікроструминним обробленням, що робить його неймовірно міцним та легким. Інноваційна кнопка Camera Control відкриває сенсорний доступ до налаштувань кадру за долі секунди, а чип A18 Pro перетворює пристрій на персональну систему штучного інтелекту.',
    colors: [
      { id: 'natural-titanium', name: 'Natural Titanium', hex: '#B6AA99' },
      { id: 'black-titanium', name: 'Black Titanium', hex: '#3C3B3D' },
      { id: 'white-titanium', name: 'White Titanium', hex: '#F2F1EC' },
      { id: 'desert-titanium', name: 'Desert Titanium', hex: '#C2A38E' }
    ],
    memories: [
      { id: '128', label: '128 GB', price: 49999, oldPrice: 53999 },
      { id: '256', label: '256 GB', price: 54999, oldPrice: 58999 },
      { id: '512', label: '512 GB', price: 64999 },
      { id: '1tb', label: '1 TB', price: 74999 }
    ],
    characteristics: [
      { label: 'Дисплей', value: '6.3" Super Retina XDR OLED (2622x1206), ProMotion 120 Гц' },
      { label: 'Процесор', value: 'Apple A18 Pro (6 ядер CPU, 6 ядер GPU, 16 ядер Neural Engine)' },
      { label: 'Основна камера', value: 'Потрійна: 48 МП Fusion + 48 МП Ультраширококутна + 12 МП Телефото (5x)' },
      { label: 'Фронтальна камера', value: '12 МП TrueDepth з автофокусом' },
      { label: 'Вбудована пам\'ять', value: '256 GB' },
      { label: 'Матеріал корпусу', value: 'Титан, матове скло' },
      { label: 'Захист від пилу та води', value: 'IP68 (занурення до 6 м на 30 хв)' },
      { label: 'Біометрія', value: 'Face ID' },
      { label: 'Бездротові технології', value: 'Wi-Fi 7, Bluetooth 5.3, NFC, Ultra Wideband 2' },
      { label: 'Роз\'єм', value: 'USB-C (з підтримкою USB 3 до 10 Гб/с)' },
      { label: 'Зарядка', value: 'Швидка зарядка, MagSafe до 25 Вт, Qi2' },
      { label: 'Автономність', value: 'До 27 годин відтворення відео' },
      { label: 'Габарити та вага', value: '149.6 x 71.5 x 8.25 мм, 199 г' }
    ]
  },
  {
    id: 2,
    slug: 'iphone-15-128gb-black-used',
    title: 'iPhone 15',
    characteristicsTitle: 'Надійність, перевірена часом',
    recommended: false,
    category: 'iphone',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '128 GB',
    color: 'Black',
    price: 27999,
    oldPrice: 30999,
    availability: 'in_stock',
    condition: 'used',
    conditionLabel: 'Відмінний стан',
    batteryHealth: 89,
    badge: 'Б/У',
    description: 'Модель, яка змінила уявлення про базові смартфони завдяки інтеграції Dynamic Island та переходу на універсальний кабель USB-C. Під час анонсу інженери Apple наголосили на технології профарбовування заднього скла в масі, що надає йому розкішного матового відтінку. Цей пристрій пройшов повну діагностику та зберег 89% ємності оригінального акумулятора.',
    colors: [
      { id: 'black', name: 'Black', hex: '#35393B' },
      { id: 'blue', name: 'Blue', hex: '#D3E0EA' },
      { id: 'green', name: 'Green', hex: '#D2E3D6' },
      { id: 'yellow', name: 'Yellow', hex: '#FBE8A6' },
      { id: 'pink', name: 'Pink', hex: '#E3C8D0' }
    ],
    memories: [
      { id: '128', label: '128 GB', price: 27999, oldPrice: 30999 },
      { id: '256', label: '256 GB', price: 31999 },
      { id: '512', label: '512 GB', price: 37999 }
    ],
    characteristics: [
      { label: 'Стан пристрою', value: 'Відмінний' },
      { label: 'Стан акумулятора', value: '89%' },
      { label: 'Дисплей', value: '6.1" Super Retina XDR OLED (2556x1179), Dynamic Island' },
      { label: 'Процесор', value: 'Apple A16 Bionic' },
      { label: 'Основна камера', value: 'Подвійна: 48 МП Основна + 12 МП Ультраширококутна' },
      { label: 'Фронтальна камера', value: '12 МП TrueDepth' },
      { label: 'Вбудована пам\'ять', value: '128 GB' },
      { label: 'Матеріал корпусу', value: 'Алюміній, підфарбоване заднє скло' },
      { label: 'Захист від пилу та води', value: 'IP68' },
      { label: 'Біометрія', value: 'Face ID' },
      { label: 'Бездротові технології', value: 'Wi-Fi 6, Bluetooth 5.3, NFC' },
      { label: 'Роз\'єм', value: 'USB-C (USB 2)' },
      { label: 'Зарядка', value: 'MagSafe, Qi' },
      { label: 'Габарити та вага', value: '147.6 x 71.6 x 7.8 мм, 171 г' }
    ]
  },
  {
    id: 9,
    slug: 'iphone-16-pro-max-256gb-desert-titanium',
    title: 'iPhone 16 Pro Max',
    characteristicsTitle: 'Найбільший та найпотужніший дисплей',
    recommended: true,
    category: 'iphone',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '256 GB',
    color: 'Desert Titanium',
    price: 61999,
    availability: 'in_stock',
    condition: 'new',
    badge: 'Топ продажів',
    description: 'Абсолютний флагман із рекордним 6.9-дюймовим дисплеєм та найтоншими рамками за всю історію Apple. Завдяки оптимізованій внутрішній архітектурі та чипу A18 Pro, iPhone 16 Pro Max забезпечує рекордний час автономної роботи серед усіх iPhone — до 33 годин перегляду відео. Модель оснащено новим кольором Desert Titanium, що нагадує елегантні золотоносні піски.',
    colors: [
      { id: 'desert-titanium', name: 'Desert Titanium', hex: '#C2A38E' },
      { id: 'natural-titanium', name: 'Natural Titanium', hex: '#B6AA99' },
      { id: 'black-titanium', name: 'Black Titanium', hex: '#3C3B3D' },
      { id: 'white-titanium', name: 'White Titanium', hex: '#F2F1EC' }
    ],
    memories: [
      { id: '256', label: '256 GB', price: 61999 },
      { id: '512', label: '512 GB', price: 71999 },
      { id: '1tb', label: '1 TB', price: 81999 }
    ],
    characteristics: [
      { label: 'Дисплей', value: '6.9" Super Retina XDR OLED (2868x1320), ProMotion 120 Гц' },
      { label: 'Процесор', value: 'Apple A18 Pro (6 ядер CPU, 6 ядер GPU, 16 ядер Neural Engine)' },
      { label: 'Основна камера', value: 'Потрійна: 48 МП Fusion + 48 МП Ultra Wide + 12 МП Telephoto 5x' },
      { label: 'Фронтальна камера', value: '12 МП TrueDepth з автофокусом' },
      { label: 'Вбудована пам\'ять', value: '256 GB' },
      { label: 'Матеріал корпусу', value: 'Титан, матове скло' },
      { label: 'Захист від пилу та води', value: 'IP68' },
      { label: 'Біометрія', value: 'Face ID' },
      { label: 'Бездротові технології', value: 'Wi-Fi 7, Bluetooth 5.3, NFC, Thread' },
      { label: 'Роз\'єм', value: 'USB-C (USB 3)' },
      { label: 'Автономність', value: 'До 33 годин відео' },
      { label: 'Габарити та вага', value: '163.0 x 77.6 x 8.25 мм, 227 г' }
    ]
  },
  {
    id: 10,
    slug: 'iphone-16-128gb-ultramarine',
    title: 'iPhone 16',
    characteristicsTitle: 'Яскравий еволюційний стрибок',
    recommended: false,
    category: 'iphone',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '128 GB',
    color: 'Ultramarine',
    price: 39999,
    availability: 'in_stock',
    condition: 'new',
    badge: 'Новинка',
    description: 'Оновлена базова версія, що отримала флагманську кнопка Action Button та абсолютно нову кнопка Camera Control. Вертикальне розташування камер дозволяє знімати просторове відео (Spatial Video) для Apple Vision Pro. Насичений колір Ultramarine створено за допомогою передової технології впровадження пігменту безпосередньо в структуру скла.',
    colors: [
      { id: 'ultramarine', name: 'Ultramarine', hex: '#4B6382' },
      { id: 'teal', name: 'Teal', hex: '#A3C8C4' },
      { id: 'pink', name: 'Pink', hex: '#E2B2C2' },
      { id: 'white', name: 'White', hex: '#F2F1EC' },
      { id: 'black', name: 'Black', hex: '#35393B' }
    ],
    memories: [
      { id: '128', label: '128 GB', price: 39999 },
      { id: '256', label: '256 GB', price: 44999 },
      { id: '512', label: '512 GB', price: 54999 }
    ],
    characteristics: [
      { label: 'Дисплей', value: '6.1" Super Retina XDR OLED (2556x1179), Dynamic Island' },
      { label: 'Процесор', value: 'Apple A18 (6 ядер CPU, 5 ядер GPU, 16 ядер Neural Engine)' },
      { label: 'Основна камера', value: 'Подвійна: 48 МП Fusion + 12 МП Ультраширококутна' },
      { label: 'Фронтальна камера', value: '12 МП TrueDepth' },
      { label: 'Вбудована пам\'ять', value: '128 GB' },
      { label: 'Матеріал корпусу', value: 'Алюміній, скляна панель' },
      { label: 'Захист від пилу та води', value: 'IP68' },
      { label: 'Біометрія', value: 'Face ID' },
      { label: 'Роз\'єм', value: 'USB-C' },
      { label: 'Автономність', value: 'До 22 годин відтворення відео' },
      { label: 'Габарити та вага', value: '147.6 x 71.6 x 7.8 мм, 170 г' }
    ]
  },
  {
    id: 11,
    slug: 'iphone-15-pro-128gb-natural-titanium-used',
    title: 'iPhone 15 Pro',
    characteristicsTitle: 'Перший iPhone з аерокосмічного титану',
    recommended: false,
    category: 'iphone',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '128 GB',
    color: 'Natural Titanium',
    price: 38999,
    oldPrice: 42999,
    availability: 'in_stock',
    condition: 'used',
    conditionLabel: 'Чудовий стан',
    batteryHealth: 91,
    badge: 'Б/У',
    description: 'Смартфон, що вперше в історії компанії запровадив титановий сплав, використовуваний у марсоходах NASA. Саме тут дебютував революційний чип A17 Pro з апаратною підтримкою трасування променів у консольних іграх на кшталт Resident Evil Village. Пристрій у чудовому технічному та косметичному стані.',
    colors: [
      { id: 'natural-titanium', name: 'Natural Titanium', hex: '#B6AA99' },
      { id: 'black-titanium', name: 'Black Titanium', hex: '#3C3B3D' },
      { id: 'blue-titanium', name: 'Blue Titanium', hex: '#2B3340' }
    ],
    memories: [
      { id: '128', label: '128 GB', price: 38999, oldPrice: 42999 },
      { id: '256', label: '256 GB', price: 42999 },
      { id: '512', label: '512 GB', price: 48999 }
    ],
    characteristics: [
      { label: 'Стан пристрою', value: 'Відмінний' },
      { label: 'Стан акумулятора', value: '91%' },
      { label: 'Дисплей', value: '6.1" Super Retina XDR OLED, ProMotion 120 Гц' },
      { label: 'Процесор', value: 'Apple A17 Pro' },
      { label: 'Основна камера', value: 'Потрійна: 48 МП + 12 МП + 12 МП Телефото (3x)' },
      { label: 'Матеріал корпусу', value: 'Титан, матове скло' },
      { label: 'Захист від пилу та води', value: 'IP68' },
      { label: 'Роз\'єм', value: 'USB-C (USB 3)' },
      { label: 'Габарити та вага', value: '146.6 x 70.6 x 8.25 мм, 187 г' }
    ]
  },
  {
    id: 12,
    slug: 'iphone-14-128gb-midnight',
    title: 'iPhone 14',
    characteristicsTitle: 'Перевірена часом ергономіка',
    recommended: false,
    category: 'iphone',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '128 GB',
    color: 'Midnight',
    price: 26999,
    availability: 'in_stock',
    condition: 'new',
    description: 'Надійний та перевірений iPhone із запасом потужності на роки вперед. У цьому поколінні Apple впровадила функцію Crash Detection (виявлення автомобільних аварій) та оптимізувала внутрішній захист від перегріву. Ідеальний вибір для тих, хто цінує класичний дизайн та стабільність iOS.',
    colors: [
      { id: 'midnight', name: 'Midnight', hex: '#2C353F' },
      { id: 'starlight', name: 'Starlight', hex: '#E6E1D3' },
      { id: 'blue', name: 'Blue', hex: '#A0B2C6' },
      { id: 'purple', name: 'Purple', hex: '#E5D9F2' }
    ],
    memories: [
      { id: '128', label: '128 GB', price: 26999 },
      { id: '256', label: '256 GB', price: 30999 }
    ],
    characteristics: [
      { label: 'Дисплей', value: '6.1" Super Retina XDR OLED (2532x1170)' },
      { label: 'Процесор', value: 'Apple A15 Bionic (5 ядер GPU)' },
      { label: 'Основна камера', value: 'Подвійна 12 МП з режимом Action mode' },
      { label: 'Вбудована пам\'ять', value: '128 GB' },
      { label: 'Матеріал корпусу', value: 'Алюміній, Ceramic Shield' },
      { label: 'Біометрія', value: 'Face ID' },
      { label: 'Роз\'єм', value: 'Lightning' },
      { label: 'Автономність', value: 'До 20 годин відтворення відео' }
    ]
  },
  {
    id: 13,
    slug: 'iphone-13-128gb-starlight-used',
    title: 'iPhone 13',
    characteristicsTitle: 'Народний улюбленець з автономністю',
    recommended: false,
    category: 'iphone',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '128 GB',
    color: 'Starlight',
    price: 20999,
    oldPrice: 22999,
    availability: 'in_stock',
    condition: 'used',
    conditionLabel: 'Чудовий стан',
    batteryHealth: 86,
    badge: 'Б/У',
    description: 'Смартфон, що став справжнім бестселером завдяки діагональному розташуванню камер, зменшеному вирізу екрана та сенсаційному збільшенню часу автономної роботи. Пройшов ретельне передпродажне тестування та повністю готовий до щоденного використання.',
    colors: [
      { id: 'starlight', name: 'Starlight', hex: '#E6E1D3' },
      { id: 'midnight', name: 'Midnight', hex: '#2C353F' },
      { id: 'pink', name: 'Pink', hex: '#E3C8D0' }
    ],
    memories: [
      { id: '128', label: '128 GB', price: 20999, oldPrice: 22999 },
      { id: '256', label: '256 GB', price: 23999 }
    ],
    characteristics: [
      { label: 'Стан пристрою', value: 'Відмінний' },
      { label: 'Стан акумулятора', value: '86%' },
      { label: 'Дисплей', value: '6.1" Super Retina XDR OLED' },
      { label: 'Процесор', value: 'Apple A15 Bionic' },
      { label: 'Камера', value: 'Подвійна 12 МП із матричним зміщенням оптичної стабілізації' },
      { label: 'Матеріал корпусу', value: 'Алюміній, скло' },
      { label: 'Роз\'єм', value: 'Lightning' }
    ]
  },
  {
    id: 14,
    slug: 'iphone-se-3-64gb-midnight',
    title: 'iPhone SE (3rd Gen)',
    characteristicsTitle: 'Класичний дизайн із потужністю A15 Bionic',
    recommended: false,
    category: 'iphone',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '64 GB',
    color: 'Midnight',
    price: 18499,
    availability: 'in_stock',
    condition: 'new',
    description: 'Поєднання впізнаваного компактного корпусу з кнопкою Home та сканером Touch ID із надпотужним чипом A15 Bionic. На презентації Apple підкреслила, що цей SE оснащено найміцнішим склом на лицьовій та задній панелі серед усіх компактних смартфонів компанії.',
    colors: [
      { id: 'midnight', name: 'Midnight', hex: '#2C353F' },
      { id: 'starlight', name: 'Starlight', hex: '#E6E1D3' },
      { id: 'red', name: '(PRODUCT)RED', hex: '#B90014' }
    ],
    memories: [
      { id: '64', label: '64 GB', price: 18499 },
      { id: '128', label: '128 GB', price: 20499 }
    ],
    characteristics: [
      { label: 'Дисплей', value: '4.7" Retina HD (1334x750)' },
      { label: 'Процесор', value: 'Apple A15 Bionic' },
      { label: 'Основна камера', value: '12 МП Wide, Smart HDR 4' },
      { label: 'Біометрія', value: 'Touch ID' },
      { label: 'Захист', value: 'IP67' },
      { label: 'Роз\'єм', value: 'Lightning' }
    ]
  },

  // --- MAC ---
  {
    id: 3,
    slug: 'macbook-pro-14-m3-pro-18gb-512gb-space-black',
    title: 'MacBook Pro 14" M3 Pro',
    characteristicsTitle: 'Неймовірна потужність для професіоналів',
    recommended: true,
    category: 'mac',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '18 GB / 512 GB',
    color: 'Space Black',
    price: 84999,
    availability: 'in_stock',
    condition: 'new',
    badge: 'Для профі',
    description: 'Під час події «Scary Fast» Apple представила цей ноутбук у глибокому темному кольорі Space Black із застосуванням анодованого покриття, яке практично не збирає відбитки пальців. Чип M3 Pro розроблений за 3-нанометровим техпроцесом і пропонує апаратне прискорення сітчастого затінення та трасування променів.',
    colors: [
      { id: 'space-black', name: 'Space Black', hex: '#2E2F31' },
      { id: 'silver', name: 'Silver', hex: '#E2E3E5' }
    ],
    memories: [
      { id: '18-512', label: '18 GB / 512 GB', price: 84999 },
      { id: '18-1tb', label: '18 GB / 1 TB', price: 96999 },
      { id: '36-1tb', label: '36 GB / 1 TB', price: 114999 }
    ],
    characteristics: [
      { label: 'Дисплей', value: '14.2" Liquid Retina XDR (3024x1964), Mini-LED, ProMotion 120 Гц' },
      { label: 'Процесор', value: 'Apple M3 Pro (11 ядер CPU, 14 ядер GPU, 16 ядер Neural Engine)' },
      { label: 'Оперативна пам\'ять', value: '18 GB об\'єднаної пам\'яті' },
      { label: 'Накопичувач', value: '512 GB SSD' },
      { label: 'Камера', value: '1080p FaceTime HD' },
      { label: 'Аудіосистема', value: '6 динаміків із просторовим аудіо, 3 мікрофони студійної якості' },
      { label: 'Порти', value: '3x Thunderbolt 4 (USB-C), HDMI, SDXC, MagSafe 3, 3.5 мм audio' },
      { label: 'Бездротові технології', value: 'Wi-Fi 6E, Bluetooth 5.3' },
      { label: 'Біометрія', value: 'Touch ID' },
      { label: 'Автономність', value: 'До 18 годин відтворення фільмів' },
      { label: 'Матеріал корпусу', value: 'Перероблений алюміній' },
      { label: 'Вага', value: '1.61 кг' }
    ]
  },
  {
    id: 4,
    slug: 'macbook-air-13-m2-8gb-256gb-starlight-used',
    title: 'MacBook Air 13" M2',
    characteristicsTitle: 'Невагома досконалість',
    recommended: false,
    category: 'mac',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '8 GB / 256 GB',
    color: 'Starlight',
    price: 36999,
    oldPrice: 39999,
    availability: 'in_stock',
    condition: 'used',
    conditionLabel: 'Відмінний стан',
    batteryHealth: 92,
    badge: 'Б/У',
    description: 'Ноутбук, який кардинально змінив дизайн серії Air, відмовившись від клиноподібного корпусу на користь плаского суцільнометалевого профілю товщиною всього 11.3 мм. Джонні Тернус підкреслював, що цей пристрій працює абсолютно безшумно за рахунок відсутності кулерів, залишаючись при цьому неймовірно швидким.',
    colors: [
      { id: 'starlight', name: 'Starlight', hex: '#E6E1D3' },
      { id: 'space-gray', name: 'Space Gray', hex: '#68696B' },
      { id: 'silver', name: 'Silver', hex: '#E2E3E5' },
      { id: 'midnight', name: 'Midnight', hex: '#2C353F' }
    ],
    memories: [
      { id: '8-256', label: '8 GB / 256 GB', price: 36999, oldPrice: 39999 },
      { id: '16-256', label: '16 GB / 256 GB', price: 42999 },
      { id: '16-512', label: '16 GB / 512 GB', price: 48999 }
    ],
    characteristics: [
      { label: 'Стан пристрою', value: 'Відмінний' },
      { label: 'Стан акумулятора', value: '92%' },
      { label: 'Дисплей', value: '13.6" Liquid Retina (2560x1664), 500 ніт, True Tone' },
      { label: 'Процесор', value: 'Apple M2 (8 ядер CPU, 8 ядер GPU)' },
      { label: 'Оперативна пам\'ять', value: '8 GB' },
      { label: 'Накопичувач', value: '256 GB SSD' },
      { label: 'Порти', value: '2x Thunderbolt / USB 4, MagSafe 3, 3.5 мм jack' },
      { label: 'Камера', value: '1080p FaceTime HD' },
      { label: 'Бездротові технології', value: 'Wi-Fi 6, Bluetooth 5.3' },
      { label: 'Біометрія', value: 'Touch ID' },
      { label: 'Автономність', value: 'До 18 годин роботи' },
      { label: 'Вага', value: '1.24 кг' }
    ]
  },
  {
    id: 15,
    slug: 'macbook-air-15-m3-16gb-512gb-midnight',
    title: 'MacBook Air 15" M3',
    characteristicsTitle: 'Більший екран для великих ідей',
    recommended: true,
    category: 'mac',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '16 GB / 512 GB',
    color: 'Midnight',
    price: 64999,
    availability: 'in_stock',
    condition: 'new',
    badge: 'Рекомендуємо',
    description: 'Ідеальне поєднання великого 15.3-дюймового Liquid Retina дисплея та ультратонкого корпусу. Чип M3 додає підтримку підключення двох зовнішніх моніторів при закритій кришці та Wi-Fi 6E. Акустична система із 6 динаміків із примусовим пригніченням резонансу забезпечує об\'ємний звук дописи улюблених треків.',
    colors: [
      { id: 'midnight', name: 'Midnight', hex: '#2C353F' },
      { id: 'starlight', name: 'Starlight', hex: '#E6E1D3' },
      { id: 'space-gray', name: 'Space Gray', hex: '#68696B' },
      { id: 'silver', name: 'Silver', hex: '#E2E3E5' }
    ],
    memories: [
      { id: '8-256', label: '8 GB / 256 GB', price: 54999 },
      { id: '16-512', label: '16 GB / 512 GB', price: 64999 },
      { id: '24-512', label: '24 GB / 512 GB', price: 74999 }
    ],
    characteristics: [
      { label: 'Дисплей', value: '15.3" Liquid Retina (2880x1864), 500 ніт' },
      { label: 'Процесор', value: 'Apple M3 (8 ядер CPU, 10 ядер GPU)' },
      { label: 'Оперативна пам\'ять', value: '16 GB' },
      { label: 'Накопичувач', value: '512 GB SSD' },
      { label: 'Порти', value: '2x Thunderbolt 4, MagSafe 3, 3.5 мм jack' },
      { label: 'Автономність', value: 'До 18 годин' },
      { label: 'Вага', value: '1.51 кг' }
    ]
  },
  {
    id: 16,
    slug: 'macbook-pro-16-m3-max-36gb-1tb-space-black',
    title: 'MacBook Pro 16" M3 Max',
    characteristicsTitle: 'Абсолютна безкомпромісність',
    recommended: true,
    category: 'mac',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '36 GB / 1 TB',
    color: 'Space Black',
    price: 149999,
    availability: 'in_stock',
    condition: 'new',
    badge: 'Топ продуктивність',
    description: 'Монстр продуктивності для 3D-рендерингу, кодування складних алгоритмів штучного інтелекту та обробки кількох потоків 8K ProRes відео. На презентації Apple заявила, що M3 Max у розрахункових завданнях перевершує найшвидші Intel-аналоги у понад 11 разів, зберігаючи тривалість роботи від батареї до 22 годин.',
    colors: [
      { id: 'space-black', name: 'Space Black', hex: '#2E2F31' },
      { id: 'silver', name: 'Silver', hex: '#E2E3E5' }
    ],
    memories: [
      { id: '36-1tb', label: '36 GB / 1 TB', price: 149999 },
      { id: '48-1tb', label: '48 GB / 1 TB', price: 169999 },
      { id: '128-2tb', label: '128 GB / 2 TB', price: 219999 }
    ],
    characteristics: [
      { label: 'Дисплей', value: '16.2" Liquid Retina XDR (3456x2234), Mini-LED, 120 Гц' },
      { label: 'Процесор', value: 'Apple M3 Max (14 ядер CPU, 30 ядер GPU)' },
      { label: 'Оперативна пам\'ять', value: '36 GB об\'єднаної пам\'яті' },
      { label: 'Накопичувач', value: '1 TB SSD' },
      { label: 'Порти', value: '3x Thunderbolt 4, HDMI (до 8K), SDXC, MagSafe 3' },
      { label: 'Автономність', value: 'До 22 годин' },
      { label: 'Вага', value: '2.14 кг' }
    ]
  },
  {
    id: 17,
    slug: 'mac-mini-m3-8gb-256gb',
    title: 'Mac mini M3',
    characteristicsTitle: 'Компактний гігант продуктивності',
    recommended: false,
    category: 'mac',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '8 GB / 256 GB',
    color: 'Silver',
    price: 26999,
    availability: 'in_stock',
    condition: 'new',
    description: 'Настільний комп\'ютер, який поміщається у долоні. Завдяки чіпу M3 цей настільний малюк здатен трансформувати будь-яке робоче місце на студію монтажу або станцію розробника. Мінімалістичний корпус із цільного шматка алюмінію став символом екологічного підходу Apple.',
    colors: [
      { id: 'silver', name: 'Silver', hex: '#E2E3E5' }
    ],
    memories: [
      { id: '8-256', label: '8 GB / 256 GB', price: 26999 },
      { id: '16-512', label: '16 GB / 512 GB', price: 38999 }
    ],
    characteristics: [
      { label: 'Процесор', value: 'Apple M3 (8 ядер CPU, 10 ядер GPU)' },
      { label: 'Оперативна пам\'ять', value: '8 GB' },
      { label: 'Накопичувач', value: '256 GB SSD' },
      { label: 'Порти', value: '2x Thunderbolt 4, 2x USB-A, HDMI, Gigabit Ethernet, 3.5mm' },
      { label: 'Бездротові мережі', value: 'Wi-Fi 6E, Bluetooth 5.3' },
      { label: 'Вага', value: '1.18 кг' }
    ]
  },
  {
    id: 18,
    slug: 'imac-24-m3-8gb-256gb-blue',
    title: 'iMac 24" M3',
    characteristicsTitle: 'Все-в-одному для натхнення',
    recommended: false,
    category: 'mac',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '8 GB / 256 GB',
    color: 'Blue',
    price: 58999,
    availability: 'in_stock',
    condition: 'new',
    description: 'Легендарний комп\'ютер «все-в-одному» завтовшки лише 11.5 мм. Барвистий 24-дюймовий дисплей Retina 4.5K розгортає понад 11.3 мільйона пікселів, а камера FaceTime 1080p разом із мікрофонами студійної якості гарантує, що ви виглядаєте та звучите ідеально на кожній зустрічі.',
    colors: [
      { id: 'blue', name: 'Blue', hex: '#4B6382' },
      { id: 'green', name: 'Green', hex: '#A3C8C4' },
      { id: 'pink', name: 'Pink', hex: '#E2B2C2' },
      { id: 'silver', name: 'Silver', hex: '#E2E3E5' }
    ],
    memories: [
      { id: '8-256', label: '8 GB / 256 GB', price: 58999 },
      { id: '16-512', label: '16 GB / 512 GB', price: 71999 }
    ],
    characteristics: [
      { label: 'Дисплей', value: '23.5" 4.5K Retina (4480x2520), 500 ніт' },
      { label: 'Процесор', value: 'Apple M3 (8 ядер CPU, 8 ядер GPU)' },
      { label: 'Пам\'ять', value: '8 GB / 256 GB SSD' },
      { label: 'Комплектація', value: 'Magic Keyboard, Magic Mouse під колір корпусу' }
    ]
  },
  {
    id: 19,
    slug: 'mac-studio-m2-max-32gb-512gb',
    title: 'Mac Studio M2 Max',
    characteristicsTitle: 'Епіцентр творчої сили',
    recommended: false,
    category: 'mac',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '32 GB / 512 GB',
    color: 'Silver',
    price: 94999,
    availability: 'in_stock',
    condition: 'new',
    description: 'Настільний комп\'ютер, створений спеціально для архітекторів, композиторів та відеомейкерів. Ефективна система охолодження прокачує повітря через двосторонні вентилятори практично безшумно, дозволяючи тримати екстремальні навантаження годинами без скидання частот.',
    colors: [
      { id: 'silver', name: 'Silver', hex: '#E2E3E5' }
    ],
    memories: [
      { id: '32-512', label: '32 GB / 512 GB', price: 94999 },
      { id: '64-1tb', label: '64 GB / 1 TB', price: 119999 }
    ],
    characteristics: [
      { label: 'Процесор', value: 'Apple M2 Max (12 ядер CPU, 30 ядер GPU)' },
      { label: 'Пам\'ять', value: '32 GB об\'єднаної пам\'яті' },
      { label: 'Накопичувач', value: '512 GB SSD' },
      { label: 'Порти спереду', value: '2x USB-C (до 10Гб/с), SDXC кардрідер' },
      { label: 'Порти ззаду', value: '4x Thunderbolt 4, 10Gb Ethernet, HDMI, 2x USB-A' }
    ]
  },

  // --- iPAD ---
  {
    id: 5,
    slug: 'ipad-air-11-m2-128gb-space-gray',
    title: 'iPad Air 11" M2',
    characteristicsTitle: 'Свіжий подих продуктивності',
    recommended: false,
    category: 'ipad',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '128 GB',
    color: 'Space Gray',
    price: 28999,
    availability: 'in_stock',
    condition: 'new',
    badge: 'Новинка',
    description: 'Універсальний планшет із потужним чипом M2 та перенесеною на довгу грань фронтальною камерою, що робить відеодзвінки в альбомі набагато природнішими. Apple презентувала цю модель разом із підтримкою стилуса Apple Pencil Pro, що розпізнає стискання пальцями та обертання.',
    colors: [
      { id: 'space-gray', name: 'Space Gray', hex: '#68696B' },
      { id: 'starlight', name: 'Starlight', hex: '#E6E1D3' },
      { id: 'purple', name: 'Purple', hex: '#D1CDDA' },
      { id: 'blue', name: 'Blue', hex: '#C1D5E0' }
    ],
    memories: [
      { id: '128', label: '128 GB', price: 28999 },
      { id: '256', label: '256 GB', price: 33999 },
      { id: '512', label: '512 GB', price: 43999 },
      { id: '1tb', label: '1 TB', price: 53999 }
    ],
    characteristics: [
      { label: 'Дисплей', value: '11" Liquid Retina IPS (2360x1640), 500 ніт, True Tone' },
      { label: 'Процесор', value: 'Apple M2 (8 ядер CPU, 9 ядер GPU, 16 ядер Neural Engine)' },
      { label: 'Вбудована пам\'ять', value: '128 GB' },
      { label: 'Основна камера', value: '12 МП Ширококутна (f/1.8), 4K відео' },
      { label: 'Фронтальна камера', value: '12 МП Ультраширококутна горизонтальна з Centre Stage' },
      { label: 'Підтримка стилуса', value: 'Apple Pencil Pro, Apple Pencil (USB-C)' },
      { label: 'Біометрія', value: 'Touch ID у верхній кнопці' },
      { label: 'Порт', value: 'USB-C (до 10 Гб/с)' },
      { label: 'Аудіо', value: 'Стереодинаміки у горизонтальній орієнтації' },
      { label: 'Бездротові технології', value: 'Wi-Fi 6E, Bluetooth 5.3' },
      { label: 'Автономність', value: 'До 10 годин роботи в інтернеті по Wi-Fi' },
      { label: 'Вага', value: '462 г' }
    ]
  },
  {
    id: 20,
    slug: 'ipad-pro-13-m4-256gb-space-black',
    title: 'iPad Pro 13" M4',
    characteristicsTitle: 'Найтонший продукт за всю історію Apple',
    recommended: true,
    category: 'ipad',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '256 GB',
    color: 'Space Black',
    price: 63999,
    availability: 'in_stock',
    condition: 'new',
    badge: 'Топ технології',
    description: 'Планшет із товщиною корпуса лише 5.1 мм — він тонший навіть за класичний iPod nano! Головна інновація — революційний дисплей Ultra Retina XDR, створений за технологією Tandem OLED з двома випромінюючими шарами для досягнення пікової яскравості 1600 ніт. А чип M4 містить найшвидший нейронний двигун з здатністю виконувати 38 трильйонів операцій за секунду.',
    colors: [
      { id: 'space-black', name: 'Space Black', hex: '#2E2F31' },
      { id: 'silver', name: 'Silver', hex: '#E2E3E5' }
    ],
    memories: [
      { id: '256', label: '256 GB', price: 63999 },
      { id: '512', label: '512 GB', price: 73999 },
      { id: '1tb', label: '1 TB', price: 93999 },
      { id: '2tb', label: '2 TB', price: 113999 }
    ],
    characteristics: [
      { label: 'Дисплей', value: '13" Tandem OLED Ultra Retina XDR (2752x2064), ProMotion 120 Гц' },
      { label: 'Процесор', value: 'Apple M4 (9/10 ядер CPU, 10 ядер GPU, Ray Tracing)' },
      { label: 'Оперативна пам\'ять', value: '8 GB (256/512GB) або 16 GB (1/2TB)' },
      { label: 'Порти', value: 'Thunderbolt / USB 4' },
      { label: 'Аксесуари', value: 'Підтримка Apple Pencil Pro та Magic Keyboard M4' },
      { label: 'Товщина та вага', value: '5.1 мм, 579 г' }
    ]
  },
  {
    id: 21,
    slug: 'ipad-10-64gb-blue',
    title: 'iPad 10.9" (10th Gen)',
    characteristicsTitle: 'Яскравий помічник для кожного',
    recommended: false,
    category: 'ipad',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '64 GB',
    color: 'Blue',
    price: 17999,
    availability: 'in_stock',
    condition: 'new',
    description: 'Повноформатне оновлення базового iPad у ретельно розробленому безрамочному дизайні. Дисплей Liquid Retina діагоналлю 10.9 дюйма пропонує чудове полотно для навчання, ігор та сімейного перегляду контенту. Роз\'єм USB-C гарантує універсальне підключення периферії.',
    colors: [
      { id: 'blue', name: 'Blue', hex: '#4B6382' },
      { id: 'pink', name: 'Pink', hex: '#E2B2C2' },
      { id: 'yellow', name: 'Yellow', hex: '#FBE8A6' },
      { id: 'silver', name: 'Silver', hex: '#E2E3E5' }
    ],
    memories: [
      { id: '64', label: '64 GB', price: 17999 },
      { id: '256', label: '256 GB', price: 23999 }
    ],
    characteristics: [
      { label: 'Дисплей', value: '10.9" Liquid Retina IPS (2360x1640)' },
      { label: 'Процесор', value: 'Apple A14 Bionic' },
      { label: 'Камери', value: '12 МП Основна / 12 МП Фронтальна горизонтальна' },
      { label: 'Біометрія', value: 'Touch ID' },
      { label: 'Порт', value: 'USB-C' }
    ]
  },
  {
    id: 22,
    slug: 'ipad-mini-6-64gb-purple-used',
    title: 'iPad mini 6',
    characteristicsTitle: 'Велетенська потужність у кишеньковому форматі',
    recommended: false,
    category: 'ipad',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '64 GB',
    color: 'Purple',
    price: 18499,
    oldPrice: 20999,
    availability: 'in_stock',
    condition: 'used',
    conditionLabel: 'Відмінний стан',
    batteryHealth: 90,
    badge: 'Б/У',
    description: 'Унікальний формат 8.3-дюймового планшета, який легко поміщається в одній руці або кишені куртки. Оснащений потужним чипом A15 Bionic та підтримкою Apple Pencil 2-го покоління, що прикріплюється до бічної грані за допомогою магнітів.',
    colors: [
      { id: 'purple', name: 'Purple', hex: '#D1CDDA' },
      { id: 'space-gray', name: 'Space Gray', hex: '#68696B' },
      { id: 'starlight', name: 'Starlight', hex: '#E6E1D3' },
      { id: 'pink', name: 'Pink', hex: '#E2B2C2' }
    ],
    memories: [
      { id: '64', label: '64 GB', price: 18499, oldPrice: 20999 },
      { id: '256', label: '256 GB', price: 23999 }
    ],
    characteristics: [
      { label: 'Стан пристрою', value: 'Відмінний' },
      { label: 'Стан акумулятора', value: '90%' },
      { label: 'Дисплей', value: '8.3" Liquid Retina (2266x1488)' },
      { label: 'Процесор', value: 'Apple A15 Bionic' },
      { label: 'Порт', value: 'USB-C' },
      { label: 'Вага', value: '293 г' }
    ]
  },
  {
    id: 23,
    slug: 'ipad-air-13-m2-256gb-starlight',
    title: 'iPad Air 13" M2',
    characteristicsTitle: 'Простір для творчості без меж',
    recommended: false,
    category: 'ipad',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '256 GB',
    color: 'Starlight',
    price: 39999,
    availability: 'in_stock',
    condition: 'new',
    description: 'Уперше в історії серії Air Apple випустила великий 13-дюймовий формат. Дисплей має на 30% більше площі порівняно з 11-дюймовою версією, що робить його ідеальним для роботи у режимі Split View з кількома додатками одночасно.',
    colors: [
      { id: 'starlight', name: 'Starlight', hex: '#E6E1D3' },
      { id: 'space-gray', name: 'Space Gray', hex: '#68696B' },
      { id: 'blue', name: 'Blue', hex: '#C1D5E0' }
    ],
    memories: [
      { id: '128', label: '128 GB', price: 34999 },
      { id: '256', label: '256 GB', price: 39999 },
      { id: '512', label: '512 GB', price: 49999 }
    ],
    characteristics: [
      { label: 'Дисплей', value: '13" Liquid Retina IPS (2732x2048), 600 ніт' },
      { label: 'Процесор', value: 'Apple M2 (8 ядер CPU, 10 ядер GPU)' },
      { label: 'Пам\'ять', value: '256 GB' },
      { label: 'Аудіо', value: 'Стереодинаміки із подвоєними басами' }
    ]
  },

  // --- APPLE WATCH ---
  {
    id: 6,
    slug: 'apple-watch-series-10-46mm-jet-black',
    title: 'Apple Watch Series 10',
    characteristicsTitle: 'Ювілейна тонкість та елегантність',
    recommended: true,
    category: 'watch',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '46 mm',
    color: 'Jet Black',
    price: 18999,
    oldPrice: 19999,
    availability: 'in_stock',
    condition: 'new',
    badge: 'Новинка',
    description: 'На честь 10-річчя лінійки Apple створила найтонший годинник з найширшим ширококутним OLED-дисплеєм, який на 40% яскравіший під кутом. Оновлене глянцеве покриття Jet Black повертається у полірованому алюмінієвому виконанні. Динамік пристрою тепер вміє відтворювати музику та подкасти напряму.',
    colors: [
      { id: 'jet-black', name: 'Jet Black', hex: '#1C1D21' },
      { id: 'rose-gold', name: 'Rose Gold', hex: '#E8C5B8' },
      { id: 'silver', name: 'Silver', hex: '#E2E3E5' }
    ],
    memories: [
      { id: '42mm', label: '42 mm', price: 17499 },
      { id: '46mm', label: '46 mm', price: 18999, oldPrice: 19999 }
    ],
    characteristics: [
      { label: 'Розмір корпусу', value: '46 мм' },
      { label: 'Матеріал корпусу', value: 'Алюміній' },
      { label: 'Дисплей', value: 'Завжди увімкнений Wide-angle OLED Retina, до 2000 ніт' },
      { label: 'Процесор', value: 'Apple S10 SiP з 4-ядерним Neural Engine' },
      { label: 'Датчики', value: 'ЕКГ, пульсометр, датчик кисню в крові, сенсор температури, глибиномір' },
      { label: 'Захист від води', value: '50 м (WR50), підходить для плавання, занурення до 6 м' },
      { label: 'Навігація', value: 'GPS / GNSS, компас, висотомір' },
      { label: 'Бездротові технології', value: 'Wi-Fi, Bluetooth 5.3, Ultra Wideband 2' },
      { label: 'Автономність', value: 'До 18 годин (до 36 годин у режимі економії)' },
      { label: 'Зарядка', value: 'Швидка магнітна зарядка (80% за ~30 хв)' }
    ]
  },
  {
    id: 24,
    slug: 'apple-watch-ultra-2-49mm-black-titanium',
    title: 'Apple Watch Ultra 2',
    characteristicsTitle: 'Непереможний у найсуворіших умовах',
    recommended: true,
    category: 'watch',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '49 mm',
    color: 'Black Titanium',
    price: 36999,
    availability: 'in_stock',
    condition: 'new',
    badge: 'Топ екстрим',
    description: 'Пристрій, випробуваний у найекстремальніших умовах: від засніжених вершин на висоті 9000 метрів до занурень у глибини океану на 40 метрів. Чорне титанове покриття нанесено за спеціальною PVD-технологією для стійкості до подряпин, а дисплей має вражаючу пікову яскравість 3000 ніт.',
    colors: [
      { id: 'black-titanium', name: 'Black Titanium', hex: '#3C3B3D' },
      { id: 'natural-titanium', name: 'Natural Titanium', hex: '#B6AA99' }
    ],
    memories: [
      { id: '49mm', label: '49 mm', price: 36999 }
    ],
    characteristics: [
      { label: 'Корпус', value: 'Титан Grade 5, сапфірове скло, 49 мм' },
      { label: 'Дисплей', value: 'Always-On Retina OLED, 3000 ніт' },
      { label: 'Процесор', value: 'Apple S9 SiP з Double Tap жест' },
      { label: 'Захист від води', value: '100 м (EN13319 дайвінг)' },
      { label: 'Автономність', value: 'До 36 годин (до 72 годин у режимі економії)' },
      { label: 'Навігація', value: 'Двочастотний точний GPS (L1 та L5)' }
    ]
  },
  {
    id: 25,
    slug: 'apple-watch-se-2-44mm-midnight',
    title: 'Apple Watch SE (2nd Gen)',
    characteristicsTitle: 'Усе необхідне за розумну ціну',
    recommended: false,
    category: 'watch',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '44 mm',
    color: 'Midnight',
    price: 11999,
    availability: 'in_stock',
    condition: 'new',
    description: 'Смарт-годинник, що поєднує всі основні функції відстеження активності, сну та серцевого ритму. Задня панель з нейлонового композитного матеріалу повністю відповідає кольору корпусу, суттєво зменшуючи вагу пристрою.',
    colors: [
      { id: 'midnight', name: 'Midnight', hex: '#2C353F' },
      { id: 'starlight', name: 'Starlight', hex: '#E6E1D3' },
      { id: 'silver', name: 'Silver', hex: '#E2E3E5' }
    ],
    memories: [
      { id: '40mm', label: '40 mm', price: 10499 },
      { id: '44mm', label: '44 mm', price: 11999 }
    ],
    characteristics: [
      { label: 'Розмір корпусу', value: '44 мм' },
      { label: 'Процесор', value: 'Apple S8 SiP' },
      { label: 'Захист від води', value: '50 м' },
      { label: 'Безпека', value: 'Виявлення падіння, Crash Detection' }
    ]
  },
  {
    id: 26,
    slug: 'apple-watch-series-9-45mm-starlight-used',
    title: 'Apple Watch Series 9',
    characteristicsTitle: 'Магія керування подвійним дотиком',
    recommended: false,
    category: 'watch',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    memory: '45 mm',
    color: 'Starlight',
    price: 13999,
    oldPrice: 15999,
    availability: 'in_stock',
    condition: 'used',
    conditionLabel: 'Відмінний стан',
    batteryHealth: 94,
    badge: 'Б/У',
    description: 'У цій моделі дебютував потужний чип S9 та чарівний жест Double Tap, що дозволяє відповідати на дзвінки чи зупиняти таймер просто подвійним зведенням вказувального та великого пальців без торкання екрана.',
    colors: [
      { id: 'starlight', name: 'Starlight', hex: '#E6E1D3' },
      { id: 'midnight', name: 'Midnight', hex: '#2C353F' },
      { id: 'pink', name: 'Pink', hex: '#E2B2C2' }
    ],
    memories: [
      { id: '41mm', label: '41 mm', price: 12499 },
      { id: '45mm', label: '45 mm', price: 13999, oldPrice: 15999 }
    ],
    characteristics: [
      { label: 'Стан пристрою', value: 'Відмінний' },
      { label: 'Стан акумулятора', value: '94%' },
      { label: 'Корпус', value: '45 мм алюміній' },
      { label: 'Дисплей', value: 'Always-On Retina (до 2000 ніт)' },
      { label: 'Особливості', value: 'Пошук iPhone з Precision Finding' }
    ]
  },

  // --- AIRPODS ---
  {
    id: 7,
    slug: 'airpods-pro-2-magsafe-usb-c',
    title: 'AirPods Pro 2 (USB-C)',
    characteristicsTitle: 'Акустична магія нового рівня',
    recommended: true,
    category: 'airpods',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'White',
    price: 9999,
    oldPrice: 10999,
    availability: 'in_stock',
    condition: 'new',
    badge: 'Топ звук',
    description: 'Навушники, розроблені на базі передового чипа Apple H2, який забезпечує у два рази ефективніше активне шумозаглушення проти минулого покоління. Режим Адаптивного аудіо динамічно змішує прозорість та ANC відповідно до оточення, приглушуючи лише небажаний гуркіт.',
    colors: [
      { id: 'white', name: 'White', hex: '#FFFFFF' }
    ],
    characteristics: [
      { label: 'Процесор', value: 'Apple H2 (у навушниках), Apple U1/U2 (у кейсі)' },
      { label: 'Шумозаглушення', value: 'Активне шумозаглушення (ANC) + Адаптивний режим' },
      { label: 'Аудіотехнології', value: 'Просторове аудіо (Spatial Audio) з динамічним відстеженням голови' },
      { label: 'Захист', value: 'IP54 (навушники та кейс захищені від пилу й води)' },
      { label: 'Автономність навушників', value: 'До 6 годин з увімкненим ANC' },
      { label: 'Загальна автономність', value: 'До 30 годин із зарядним кейсом' },
      { label: 'Кейс та зарядка', value: 'MagSafe Charging Case (USB-C) зі динаміком та петлею для шнурка' },
      { label: 'Бездротові технології', value: 'Bluetooth 5.3' }
    ]
  },
  {
    id: 27,
    slug: 'airpods-max-usb-c-space-gray',
    title: 'AirPods Max (USB-C)',
    characteristicsTitle: 'Симфонія високої чіткості',
    recommended: true,
    category: 'airpods',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'Space Gray',
    price: 24999,
    availability: 'in_stock',
    condition: 'new',
    badge: 'Преміум аудіо',
    description: 'Повнорозмірні навушники преміум-класу, що поєднують розкішні матеріали із власною розробкою динамічних драйверів Apple. Чашки з анодованого алюмінію закріплені на телескопічних дужках із дихаючої сітки. Версія з USB-C підтримує аудіо високої роздільної здатності без втрат якості.',
    colors: [
      { id: 'space-gray', name: 'Space Gray', hex: '#3C3B3D' },
      { id: 'starlight', name: 'Starlight', hex: '#E6E1D3' },
      { id: 'blue', name: 'Blue', hex: '#4B6382' },
      { id: 'purple', name: 'Purple', hex: '#D1CDDA' },
      { id: 'orange', name: 'Orange', hex: '#D06040' }
    ],
    characteristics: [
      { label: 'Драйвер', value: '40-мм динамічний драйвер Apple' },
      { label: 'Процесор', value: 'Apple H1 в кожній чашці' },
      { label: 'Шумозаглушення', value: 'Активне з 8 мікрофонами' },
      { label: 'Матеріали', value: 'Нержавіюча сталь, алюміній, сітчастий текстиль' },
      { label: 'Автономність', value: 'До 20 годин з ANC' },
      { label: 'Порт', value: 'USB-C' }
    ]
  },
  {
    id: 28,
    slug: 'airpods-4-active-noise-cancellation',
    title: 'AirPods 4 з ANC',
    characteristicsTitle: 'Прорив у відкритому форматі',
    recommended: false,
    category: 'airpods',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'White',
    price: 74999,
    availability: 'in_stock',
    condition: 'new',
    badge: 'Новинка',
    description: 'Перші у світі вкладиші відкритого типу з підтримкою Активного шумозаглушення. Для створення анатомічної форми Apple проаналізувала 50 мільйонів точок даних вушних раковин користувачів. Зарядний кейс став найкомпактнішим у галузі та отримав вбудований динамік Локатора.',
    colors: [
      { id: 'white', name: 'White', hex: '#FFFFFF' }
    ],
    characteristics: [
      { label: 'Дизайн', value: 'Відкритий вкладиш з покращеною акустичною архітектурою' },
      { label: 'Процесор', value: 'Apple H2' },
      { label: 'Шумозаглушення', value: 'ANC, Режим прозорості, Адаптивне аудіо' },
      { label: 'Кейс', value: 'Зарядка USB-C + бездротова Qi / Apple Watch charger' },
      { label: 'Автономність', value: 'До 30 годин із кейсом' }
    ]
  },
  {
    id: 29,
    slug: 'airpods-3-magsafe-used',
    title: 'AirPods 3',
    characteristicsTitle: 'Улюблена класика у просторовому звуці',
    recommended: false,
    category: 'airpods',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'White',
    price: 5299,
    oldPrice: 6199,
    availability: 'in_stock',
    condition: 'used',
    conditionLabel: 'Відмінний стан',
    badge: 'Б/У',
    description: 'Ергономічні навушники з короткими ніжками, що оснащені датчиком натискання та адаптивним еквалайзером Adaptive EQ, який налаштовує звучання в реальному часі залежно від геометрії вуха.',
    colors: [
      { id: 'white', name: 'White', hex: '#FFFFFF' }
    ],
    characteristics: [
      { label: 'Стан пристрою', value: 'Відмінний' },
      { label: 'Звук', value: 'Просторове аудіо, Adaptive EQ' },
      { label: 'Захист', value: 'IPX4 від поту та води' },
      { label: 'Автономність', value: 'До 6 годин від одного заряду' }
    ]
  },

  // --- ACCESSORIES ---
  {
    id: 8,
    slug: 'magsafe-charger-1m',
    title: 'Зарядний пристрій Apple MagSafe Charger (1m)',
    characteristicsTitle: 'Ідеальне магнітне вирівнювання',
    recommended: false,
    category: 'accessories',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'White',
    price: 1899,
    availability: 'in_stock',
    condition: 'new',
    description: 'Оригінальний магнітний бездротовий зарядний пристрій Apple для швидкого та зручного заряджання iPhone та AirPods. Завдяки точній фіксації магнітів зарядка центрується за долі секунди.',
    colors: [
      { id: 'white', name: 'White', hex: '#FFFFFF' }
    ],
    characteristics: [
      { label: 'Тип аксессуара', value: 'Бездротовий зарядний пристрій' },
      { label: 'Сумісність', value: 'iPhone 12 і новіше, AirPods з кейсом MagSafe' },
      { label: 'Потужність заряджання', value: 'До 15 Вт' },
      { label: 'Інтерфейс підключення', value: 'USB-C' },
      { label: 'Довжина кабелю', value: '1 метр' }
    ]
  },
  {
    id: 30,
    slug: 'apple-pencil-pro',
    title: 'Стилус Apple Pencil Pro',
    characteristicsTitle: 'Магія безмежної творчості',
    recommended: true,
    category: 'accessories',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'White',
    price: 5999,
    availability: 'in_stock',
    condition: 'new',
    badge: 'Новинка',
    description: 'Найдосконаліший інструмент для художників та дизайнерів. Вбудований датчик стискання розгортає палітру інструментів прямо під кінчиком, а вбудований гіроскоп дозволяє обертати перо для зміни орієнтації фігурних пензлів. Уперше підтримується пошук через додаток Локатор.',
    colors: [
      { id: 'white', name: 'White', hex: '#FFFFFF' }
    ],
    characteristics: [
      { label: 'Датчики', value: 'Стискання (Squeeze), обертання (Barrel roll), тактильний відгук' },
      { label: 'Підключення', value: 'Bluetooth, магнітна фіксація та зарядка' },
      { label: 'Сумісність', value: 'iPad Pro M4, iPad Air M2' }
    ]
  },
  {
    id: 31,
    slug: 'apple-polishing-cloth',
    title: 'Серветка для полірування Apple Polishing Cloth',
    characteristicsTitle: 'М\'який догляд за легендарними дисплеями',
    recommended: false,
    category: 'accessories',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'White',
    price: 999,
    availability: 'in_stock',
    condition: 'new',
    description: 'Серветка з м\'якого нетканого матеріалу, розроблена Apple для безпечного очищення поверхонь скла з нанотекстурою (Nano-texture glass) та звичайних екранів пристроїв Apple без загрози виникнення мікроподряпин.',
    colors: [
      { id: 'white', name: 'White', hex: '#F2F1EC' }
    ],
    characteristics: [
      { label: 'Матеріал', value: 'Запатентний фірмовий м\'який мікрофібровий матеріал' },
      { label: 'Призначення', value: 'Безпечне очищення поверхонь з Nano-texture glass та OLED/LCD екранів' }
    ]
  },
  {
    id: 32,
    slug: 'apple-airtag-4-pack',
    title: 'Пошуковий трекер Apple AirTag (4 Pack)',
    characteristicsTitle: 'Знаходьте свої речі з легкістю',
    recommended: false,
    category: 'accessories',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'White',
    price: 4999,
    availability: 'in_stock',
    condition: 'new',
    description: 'Набір із чотирьох компактних пошукових міток, які інтегруються у глобальну мережу Локатор (Find My). Завдяки чипу Ultra Wideband функція Precision Finding показує точний напрямок та відстань до загубленого ключа чи багажу.',
    colors: [
      { id: 'white', name: 'White', hex: '#FFFFFF' }
    ],
    characteristics: [
      { label: 'Технології', value: 'Bluetooth, Ultra Wideband (U1), NFC' },
      { label: 'Захист', value: 'IP67 (стандарт захисту від пилу та води)' },
      { label: 'Живлення', value: 'Замінна батарейка CR2032 (понад рік роботи)' }
    ]
  },
  {
    id: 33,
    slug: 'magic-keyboard-ipad-pro-13-m4-black',
    title: 'Клавіатура Magic Keyboard для iPad Pro 13" (M4)',
    characteristicsTitle: 'Ноутбучний комфорт у металевому виконанні',
    recommended: false,
    category: 'accessories',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'Black',
    price: 16999,
    availability: 'in_stock',
    condition: 'new',
    description: 'Повністю перероблена клавіатура з алюмінієвою подладонною панеллю, скляним трекпадом із тактильним відгуком та новим рядом із 14 функціональних клавіш для швидкого регулювання яскравості та гучності.',
    colors: [
      { id: 'black', name: 'Black', hex: '#2E2F31' },
      { id: 'white', name: 'White', hex: '#F2F1EC' }
    ],
    characteristics: [
      { label: 'Конструкція', value: 'Консольна консоль з регулюванням кута нахилу' },
      { label: 'Трекпад', value: 'Збільшений скляний з тактильним зворотом Haptic' },
      { label: 'Порт', value: 'USB-C для наскрізного заряджання iPad Pro' }
    ]
  },
  {
    id: 34,
    slug: 'iphone-16-pro-clear-case-magsafe',
    title: 'Прозорий чохол Clear Case з MagSafe для iPhone 16 Pro',
    characteristicsTitle: 'Надійний захист та кришталева прозорість',
    recommended: false,
    category: 'accessories',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'Clear',
    price: 2299,
    availability: 'in_stock',
    condition: 'new',
    description: 'Чохол виготовлено з комбінації оптично прозорого полікарбонату та гнучких матеріалів. Спеціальне покриття стійке до подряпин як із зовнішньої, так і з внутрішньої сторони та захищає чохол від пожовтіння з часом.',
    colors: [
      { id: 'clear', name: 'Clear', hex: '#FFFFFF' }
    ],
    characteristics: [
      { label: 'Матеріал', value: 'Полікарбонат, термополіуретан' },
      { label: 'Магніти', value: 'Вбудовані магніти MagSafe для швидкої зарядки' },
      { label: 'Особливість', value: 'Сапфірове скло на вирізі кнопки Camera Control' }
    ]
  },
  {
    id: 35,
    slug: 'apple-20w-usb-c-power-adapter',
    title: 'Адаптер живлення Apple 20W USB-C',
    characteristicsTitle: 'Швидка та безпечна зарядка',
    recommended: false,
    category: 'accessories',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'White',
    price: 999,
    availability: 'in_stock',
    condition: 'new',
    description: 'Оригінальний компактний мережевий адаптер живлення потужністю 20 Вт гарантує найшвидшу та найбезпечнішу зарядку вашого iPhone або iPad із захистом від перепадів напруги.',
    colors: [
      { id: 'white', name: 'White', hex: '#FFFFFF' }
    ],
    characteristics: [
      { label: 'Потужність', value: '20 Вт' },
      { label: 'Вихідний порт', value: 'USB-C' },
      { label: 'Сумісність', value: 'Усі пристрої з підтримкою USB Power Delivery' }
    ]
  },
  {
    id: 36,
    slug: 'iphone-16-pro-max-silicone-case-plum',
    title: 'Силіконовий чохол Silicone Case з MagSafe для iPhone 16 Pro Max',
    characteristicsTitle: 'Приємний на дотик витончений захист',
    recommended: false,
    category: 'accessories',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'Plum',
    price: 2499,
    availability: 'in_stock',
    condition: 'new',
    description: 'Зовнішня шовковиста силіконова поверхня чудово лежить у руці, а внутрішня підкладка з м\'якої мікрофібри забезпечує додатковий захист корпусу вашого флагмана.',
    colors: [
      { id: 'plum', name: 'Plum', hex: '#4A2E35' },
      { id: 'black', name: 'Black', hex: '#2C353F' },
      { id: 'stone-gray', name: 'Stone Gray', hex: '#8E8D8A' }
    ],
    characteristics: [
      { label: 'Матеріал', value: 'Силікон, підкладка з мікрофібри' },
      { label: 'Сумісність', value: 'MagSafe зарядні пристрої та аксесуари' }
    ]
  },
  {
    id: 37,
    slug: 'apple-magsafe-finewoven-wallet-black',
    title: 'Гаманець FineWoven з MagSafe для iPhone',
    characteristicsTitle: 'Елегантний стиль на вашому iPhone',
    recommended: false,
    category: 'accessories',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'Black',
    price: 2999,
    availability: 'in_stock',
    condition: 'new',
    description: 'Стильний та функціональний аксесуар виготовлено з міцного мікротвілу, що за відчуттями нагадує м\'яку замшу. Гаманець підтримує функцію Локатор, сповіщаючи про останнє місце, де його було від\'єднано від смартфона.',
    colors: [
      { id: 'black', name: 'Black', hex: '#2C353F' },
      { id: 'pacific-blue', name: 'Pacific Blue', hex: '#2B3340' }
    ],
    characteristics: [
      { label: 'Матеріал', value: 'Екологічний матеріал FineWoven з переробленої сировини' },
      { label: 'Місткість', value: 'До 3 банківських карт із екрануванням від розмагнічування' }
    ]
  },
  {
    id: 38,
    slug: 'apple-watch-46mm-black-solo-loop',
    title: 'Монобраслет Solo Loop 46mm',
    characteristicsTitle: 'Неперевершений комфорт без застібок',
    recommended: false,
    category: 'accessories',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'Black',
    price: 2299,
    availability: 'in_stock',
    condition: 'new',
    description: 'Унікальний суцільний ремінець із рідкого силіконового каучуку без застібок та пряжок. Надзвичайно комфортний для цілодобового носіння та тренувань, стійкий до впливу води та поту.',
    colors: [
      { id: 'black', name: 'Black', hex: '#1C1D21' },
      { id: 'light-blush', name: 'Light Blush', hex: '#E8C5B8' }
    ],
    characteristics: [
      { label: 'Матеріал', value: 'Рідкий силіконовий каучук' },
      { label: 'Сумісність', value: 'Apple Watch 44mm, 45mm, 46mm, Ultra 49mm' }
    ]
  },
  {
    id: 39,
    slug: 'apple-dual-usb-c-35w-power-adapter',
    title: 'Компактний адаптер живлення Apple 35W Dual USB-C',
    characteristicsTitle: 'Подвійна швидкість у компактному корпусі',
    recommended: false,
    category: 'accessories',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'White',
    price: 2699,
    availability: 'in_stock',
    condition: 'new',
    description: 'Дозволяє одночасно заряджати два пристрої — наприклад, MacBook Air та iPhone або Apple Watch. Завдяки складаним вилкам адаптер ідеально підходить для подорожей.',
    colors: [
      { id: 'white', name: 'White', hex: '#FFFFFF' }
    ],
    characteristics: [
      { label: 'Сумарна потужність', value: '35 Вт' },
      { label: 'Порти', value: '2x USB-C з інтелектуальним розподілом струму' }
    ]
  },
  {
    id: 40,
    slug: 'apple-watch-ultra-ocean-band-yellow',
    title: 'Ремінець Ocean Band для Apple Watch Ultra 49mm',
    characteristicsTitle: 'Створений для підводних стихій',
    recommended: false,
    category: 'accessories',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'Yellow',
    price: 4299,
    availability: 'in_stock',
    condition: 'new',
    description: 'Відлитий з високопродуктивного еластомеру з трубчастою геометрією, що дозволяє йому розтягуватися для ідеальної посадки навіть поверх гідрокостюма. Титанова застібка надійно фіксує годинник під час швидкісних водних видів спорту.',
    colors: [
      { id: 'yellow', name: 'Yellow', hex: '#FBE8A6' },
      { id: 'black', name: 'Black', hex: '#1C1D21' }
    ],
    characteristics: [
      { label: 'Матеріал', value: 'Фтореластомер, титанова пряжка' },
      { label: 'Призначення', value: 'Водні види спорту, дайвінг' }
    ]
  },
  {
    id: 41,
    slug: 'apple-thunderbolt-4-pro-cable-1m',
    title: 'Кабель Apple Thunderbolt 4 Pro (1 м)',
    characteristicsTitle: 'Професійна швидкість передачі даних',
    recommended: false,
    category: 'accessories',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'Black',
    price: 3499,
    availability: 'in_stock',
    condition: 'new',
    description: 'Преміальний чорний кабель у плетеному обплетенні, який не сплутується. Підтримує передачу даних Thunderbolt 3/4 до 40 Гб/с, відеовихід DisplayPort та заряджання потужністю до 100 Вт.',
    colors: [
      { id: 'black', name: 'Black', hex: '#1C1D21' }
    ],
    characteristics: [
      { label: 'Швидкість', value: 'До 40 Гб/с (Thunderbolt 4)' },
      { label: 'Зарядка', value: 'До 100 Вт (Power Delivery)' },
      { label: 'Довжина', value: '1 метр' }
    ]
  },
  {
    id: 42,
    slug: 'apple-magic-mouse-black',
    title: 'Миша Apple Magic Mouse (USB-C)',
    characteristicsTitle: 'Бездротова плавність та Multi-Touch',
    recommended: false,
    category: 'accessories',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'Black',
    price: 4299,
    availability: 'in_stock',
    condition: 'new',
    description: 'Акумуляторна миша з оптимізованими ніжками для гладкого ковзання по столу. Поверхня Multi-Touch дозволяє виконувати прості жести: свайпати між веб-сторінками та прокручувати документи.',
    colors: [
      { id: 'black', name: 'Black', hex: '#2E2F31' },
      { id: 'white', name: 'White', hex: '#FFFFFF' }
    ],
    characteristics: [
      { label: 'Керування', value: 'Сенсорна поверхня Multi-Touch' },
      { label: 'Зарядний порт', value: 'USB-C' }
    ]
  },
  {
    id: 43,
    slug: 'apple-magic-trackpad-black',
    title: 'Трекпад Apple Magic Trackpad (USB-C)',
    characteristicsTitle: 'Усі жести macOS на вашому столі',
    recommended: false,
    category: 'accessories',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'Black',
    price: 6299,
    availability: 'in_stock',
    condition: 'new',
    description: 'Бездротовий трекпад зі скляною поверхнею від краю до краю. Підтримує повний набір жестів Multi-Touch та технологію Force Touch, яка розпізнає сили натискання.',
    colors: [
      { id: 'black', name: 'Black', hex: '#2E2F31' },
      { id: 'white', name: 'White', hex: '#FFFFFF' }
    ],
    characteristics: [
      { label: 'Технології', value: 'Force Touch, Multi-Touch' },
      { label: 'Порт', value: 'USB-C' }
    ]
  },
  {
    id: 44,
    slug: 'apple-magsafe-battery-pack-used',
    title: 'Акумулятор Apple MagSafe Battery Pack',
    characteristicsTitle: 'Портативна енергія в один клік',
    recommended: false,
    category: 'accessories',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'White',
    price: 3299,
    oldPrice: 4199,
    availability: 'in_stock',
    condition: 'used',
    conditionLabel: 'Відмінний стан',
    badge: 'Б/У',
    description: 'Зручний зовнішній акумулятор, що миттєво фіксується на спинці iPhone за допомогою магнітів, забезпечуючи безпечну бездротову зарядку на ходу без необхідності вмикати кнопки.',
    colors: [
      { id: 'white', name: 'White', hex: '#FFFFFF' }
    ],
    characteristics: [
      { label: 'Стан пристрою', value: 'Відмінний' },
      { label: 'Тип фіксації', value: 'Магнітна система MagSafe' }
    ]
  },
  {
    id: 45,
    slug: 'apple-usb-c-to-headphone-jack-adapter',
    title: 'Адаптер Apple USB-C до 3.5 мм',
    characteristicsTitle: 'Універсальний міст для класичного звуку',
    recommended: false,
    category: 'accessories',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'White',
    price: 499,
    availability: 'in_stock',
    condition: 'new',
    description: 'Дозволяє підключати стандартні аудіопристрої зі штекером 3.5 мм — такі як навушники чи колонки — до пристроїв із портом USB-C.',
    colors: [
      { id: 'white', name: 'White', hex: '#FFFFFF' }
    ],
    characteristics: [
      { label: 'Интерфейсы', value: 'USB-C to 3.5mm Headphone Jack' }
    ]
  },
  {
    id: 46,
    slug: 'apple-tv-4k-128gb-ethernet',
    title: 'Медіаплеєр Apple TV 4K 128GB (Wi-Fi + Ethernet)',
    characteristicsTitle: 'Кінематографічний центр вашого дому',
    recommended: false,
    category: 'accessories',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'Black',
    price: 7999,
    availability: 'in_stock',
    condition: 'new',
    description: 'Пристрій, що об\'єднує найкращі серіали, фільми та ігри у форматі 4K Dolby Vision та HDR10+. Пульт Siri Remote з сенсорним клікпадом гарантує максимально зручне керування вашим розумним будинком.',
    colors: [
      { id: 'black', name: 'Black', hex: '#1C1D21' }
    ],
    characteristics: [
      { label: 'Процесор', value: 'Apple A15 Bionic' },
      { label: 'Пам\'ять', value: '128 GB' },
      { label: 'Мережа', value: 'Gigabit Ethernet, Wi-Fi 6, Thread' }
    ]
  },
  {
    id: 47,
    slug: 'homepod-2nd-gen-midnight',
    title: 'Розумна колонка Apple HomePod (2nd Gen)',
    characteristicsTitle: 'Акустична досконалість із глибоким басом',
    recommended: false,
    category: 'accessories',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'Midnight',
    price: 15999,
    availability: 'in_stock',
    condition: 'new',
    description: 'Повнорозмірна акустична система з насиченими басами та кришталевими високими частотами. Автоматично аналізує акустику приміщення та адаптує звук у реальному часі.',
    colors: [
      { id: 'midnight', name: 'Midnight', hex: '#2C353F' },
      { id: 'white', name: 'White', hex: '#FFFFFF' }
    ],
    characteristics: [
      { label: 'Аудіотехнології', value: 'Високочастотний динамік, 5 ВЧ-динаміків, Просторове аудіо' },
      { label: 'Датчики', value: 'Температури та вологості' }
    ]
  },
  {
    id: 48,
    slug: 'homepod-mini-orange',
    title: 'Розумна колонка Apple HomePod mini',
    characteristicsTitle: 'Яскравий звук у компактному розмірі',
    recommended: false,
    category: 'accessories',
    image: Iphone16ProImage,
    images: [Iphone16ProImage],
    color: 'Orange',
    price: 5299,
    availability: 'in_stock',
    condition: 'new',
    description: 'Компактна колонка висотою лише 8.4 см, яка наповнює всю кімнату об\'ємним звуком на 360 градусів. Легко об\'єднується у стереопару та слугує хабом для розумного будинку HomeKit.',
    colors: [
      { id: 'orange', name: 'Orange', hex: '#D06040' },
      { id: 'blue', name: 'Blue', hex: '#4B6382' },
      { id: 'yellow', name: 'Yellow', hex: '#FBE8A6' },
      { id: 'midnight', name: 'Midnight', hex: '#2C353F' },
      { id: 'white', name: 'White', hex: '#FFFFFF' }
    ],
    characteristics: [
      { label: 'Звук', value: 'Повнодіапазонний динамік та подвійні пасивні випромінювачі (360°)' },
      { label: 'Процесор', value: 'Apple S5' }
    ]
  }
]