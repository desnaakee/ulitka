export type Dish = {
  name: string;
  weight?: string;
  desc?: string;
  price: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  note: string;
  noteBottom?: string;
  dishes: Dish[];
};

const placeholder = (name: string, desc: string): Dish => ({
  name,
  weight: "000",
  desc,
  price: "000.-",
});

export const menuCategories: MenuCategory[] = [
  {
    id: "starters",
    title: "Закуски",
    note: "на согласовании",
    dishes: Array.from({ length: 6 }, () =>
      placeholder("Название закуски", "Состав — на согласовании"),
    ),
  },
  {
    id: "salads",
    title: "Салаты",
    note: "на согласовании",
    dishes: Array.from({ length: 4 }, () =>
      placeholder("Название салата", "Состав — на согласовании"),
    ),
  },
  {
    id: "mains",
    title: "Основные блюда",
    note: "на согласовании",
    dishes: Array.from({ length: 4 }, () =>
      placeholder("Название основного блюда", "Состав — на согласовании"),
    ),
  },
  {
    id: "kids",
    title: "Детское меню",
    note: "заполнено для примера по дизайн-макету",
    noteBottom:
      "Позиции и цены этого раздела перенесены из печатного дизайн-макета ресторана — так сайт будет выглядеть с реальным наполнением. Остальные разделы заполняются после согласования.",
    dishes: [
      { name: "Тыквенный крем-суп", weight: "250", desc: "на кокосовом молоке", price: "335.-" },
      { name: "Суп-лапша", weight: "250", desc: "с курицей", price: "355.-" },
      { name: "Спагетти карбонара", weight: "170", desc: "—", price: "395.-" },
      { name: "Паста с курицей", weight: "170", desc: "в сливочном соусе", price: "435.-" },
      { name: "Паста с томатным соусом", weight: "170", desc: "«Кудряшка Сью»", price: "395.-" },
      { name: "Куриные котлетки", weight: "120/100", desc: "с картофельным пюре", price: "475.-" },
      { name: "Сырные палочки", weight: "100/40", desc: "с томатным / сырным соусом", price: "395.-" },
      { name: "Блинчики «Улитка»", weight: "170", desc: "с тёплой карамелью, фундуком и ноткой апельсина", price: "395.-" },
      { name: "Блинчики", weight: "120/40", desc: "со сгущёнкой / сметаной / карамелью / вишней", price: "355.-" },
      { name: "Сырники из творога", weight: "120/40", desc: "со сгущёнкой / сметаной", price: "395.-" },
      { name: "Батат фри", weight: "120", desc: "—", price: "295.-" },
      { name: "Картофель фри", weight: "120", desc: "—", price: "255.-" },
      { name: "Соус сырный / томатный", weight: "40", desc: "—", price: "65.-" },
      { name: "Молочный коктейль", weight: "250", desc: "—", price: "335.-" },
      { name: "Мороженое пломбир", weight: "50", desc: "—", price: "135.-" },
      { name: "Какао", weight: "300", desc: "—", price: "295.-" },
      { name: "Соки", weight: "250", desc: "в стекле, в ассортименте", price: "235.-" },
      { name: "Coca Cola", weight: "330", desc: "—", price: "325.-" },
    ],
  },
  {
    id: "desserts",
    title: "Десерты",
    note: "на согласовании",
    dishes: Array.from({ length: 3 }, () =>
      placeholder("Название десерта", "Состав — на согласовании"),
    ),
  },
  {
    id: "bar",
    title: "Барная карта",
    note: "на согласовании",
    dishes: [
      { name: "Вино / напиток", weight: "000", desc: "Категория, объём — на согласовании", price: "000.-" },
      { name: "Коктейль", weight: "000", desc: "Состав, объём — на согласовании", price: "000.-" },
      { name: "Кофе / чай", weight: "000", desc: "Объём — на согласовании", price: "000.-" },
      { name: "Лимонад / авторский напиток", weight: "000", desc: "Состав, объём — на согласовании", price: "000.-" },
    ],
  },
];
