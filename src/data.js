// Edit products, prices and dishes here. Everything on the site updates from this file.
export const EMAIL = 'info@africhoicefoods.com';

const CURRENCY = '₦';
export const money = n => CURRENCY + n.toLocaleString('en-GB');

export const PRODUCTS = [
  { id: 'stockfish', name: 'Stockfish', price: 7300, was: 7500, w: 582, h: 836, note: 'Contains fish',
    text: 'Air-dried until firm, with a deep savoury flavour. Soak it, then let it simmer slowly in egusi, ogbono or efo riro.' },
  { id: 'ijebu-garri', name: 'Ijebu garri (white)', price: 3000, was: 3500, w: 648, h: 858, note: 'Made from cassava',
    text: 'Fine, crisp and pleasantly sour. Soak it in cold water with groundnuts, or turn it into smooth eba.' },
  { id: 'crayfish', name: 'Crayfish', price: 3500, was: 3700, w: 537, h: 796, note: 'Contains crustaceans',
    text: 'Small, smoky and full of flavour. Grind a spoonful into soups, stews, beans and moin moin.' },
  { id: 'dried-pepper', name: 'Dried pepper', price: 4900, was: 5000, w: 580, h: 813, note: 'Hot, start with a little',
    text: 'Ground red pepper with proper heat. For stew, suya, jollof and anything that tastes too quiet.' },
  { id: 'honey-beans', name: 'Honey beans', price: 5600, was: 6000, w: 576, h: 706, note: 'Pick over and rinse first',
    text: 'Oloyin, the naturally sweet brown bean. Cooks soft for ewa riro, beans porridge and akara.' },
];
export const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));

export const DISHES = [
  { name: 'Egusi soup', bags: ['stockfish', 'crayfish', 'dried-pepper'],
    text: 'Soften the stockfish first, then let it simmer in the pot. Crayfish and pepper go in with the egusi.' },
  { name: 'Eba and stew', bags: ['ijebu-garri', 'dried-pepper'],
    text: 'Stir garri into hot water until smooth. The pepper is for the stew beside it.' },
  { name: 'Beans porridge', bags: ['honey-beans', 'crayfish', 'dried-pepper'],
    text: 'Cook the beans until soft, then stir in palm oil, ground crayfish and pepper.' },
  { name: 'Moin moin', bags: ['honey-beans', 'dried-pepper', 'crayfish'],
    text: 'Peel and blend the beans with pepper and crayfish, then steam until set.' },
];
