export const DEFAULT_GIRL_BUDGET = 18000;
export const DEFAULT_GIRL_SAVINGS = 3000;

export const DEFAULT_BOY_BUDGET = 18000;
export const DEFAULT_BOY_SAVINGS = 3000;

export const SAMPLE_GIRL_EXPENSES = [
  {
    id: 'exp-g-1',
    categoryId: 'accommodation',
    categoryName: 'Accommodation',
    subItem: 'Hostel Rent',
    amount: 5500,
    date: '2026-11-02',
    note: 'College hostel monthly fee + electricity sharing'
  },
  {
    id: 'exp-g-2',
    categoryId: 'food_drinks',
    categoryName: 'Food & Drinks',
    subItem: 'Mess/Canteen Meals',
    amount: 3200,
    date: '2026-11-05',
    note: 'Monthly mess card renewal + healthy salads'
  },
  {
    id: 'exp-g-3',
    categoryId: 'health_wellness',
    categoryName: 'Health & Wellness',
    subItem: 'Sanitary Products',
    amount: 450,
    date: '2026-11-08',
    note: 'Monthly essentials & personal care'
  },
  {
    id: 'exp-g-4',
    categoryId: 'personal_spending',
    categoryName: 'Personal Spending (Self-Care & Lifestyle)',
    subItem: 'Skincare',
    amount: 1100,
    date: '2026-11-12',
    note: 'Sunscreen, moisturizer & face serum from Nykaa'
  },
  {
    id: 'exp-g-5',
    categoryId: 'outings_social',
    categoryName: 'Outings & Social',
    subItem: 'Cafe Hangouts',
    amount: 680,
    date: '2026-11-16',
    note: 'Blue Tokai cold brew & croissant with hostel squad'
  },
  {
    id: 'exp-g-6',
    categoryId: 'education',
    categoryName: 'Education',
    subItem: 'Books/Stationery',
    amount: 850,
    date: '2026-11-20',
    note: 'Architecture sketch pads & fine liner pens'
  },
  {
    id: 'exp-g-7',
    categoryId: 'transportation',
    categoryName: 'Transportation',
    subItem: 'Metro',
    amount: 500,
    date: '2026-11-24',
    note: 'Delhi Metro Smart Card auto-topup'
  }
];

export const SAMPLE_BOY_EXPENSES = [
  {
    id: 'exp-b-1',
    categoryId: 'accommodation',
    categoryName: 'Accommodation',
    subItem: 'PG Rent',
    amount: 6000,
    date: '2026-11-01',
    note: 'Shared double room PG rent near campus'
  },
  {
    id: 'exp-b-2',
    categoryId: 'food_drinks',
    categoryName: 'Food & Drinks',
    subItem: 'Mess/Tiffin',
    amount: 3000,
    date: '2026-11-04',
    note: 'Monthly North Indian tiffin service'
  },
  {
    id: 'exp-b-3',
    categoryId: 'health_wellness',
    categoryName: 'Health & Wellness',
    subItem: 'Gym/Fitness',
    amount: 1200,
    date: '2026-11-06',
    note: 'Campus gym monthly membership'
  },
  {
    id: 'exp-b-4',
    categoryId: 'personal_spending',
    categoryName: 'Personal Spending (Gaming & Entertainment)',
    subItem: 'Online Games',
    amount: 999,
    date: '2026-11-10',
    note: 'Steam sale game pass & Discord nitro'
  },
  {
    id: 'exp-b-5',
    categoryId: 'outings_social',
    categoryName: 'Outings & Social',
    subItem: 'Movies',
    amount: 750,
    date: '2026-11-15',
    note: 'IMAX weekend show + nachos combo with roommates'
  },
  {
    id: 'exp-b-6',
    categoryId: 'education',
    categoryName: 'Education',
    subItem: 'Project Money',
    amount: 1400,
    date: '2026-11-19',
    note: 'IoT sensor kit & Arduino components'
  },
  {
    id: 'exp-b-7',
    categoryId: 'transportation',
    categoryName: 'Transportation',
    subItem: 'Rapido',
    amount: 420,
    date: '2026-11-23',
    note: 'Bike rides to coaching & train station'
  }
];

export const getSampleDataForRole = (role) => {
  if (role === 'girl') {
    return {
      budget: DEFAULT_GIRL_BUDGET,
      savings: DEFAULT_GIRL_SAVINGS,
      expenses: SAMPLE_GIRL_EXPENSES
    };
  }
  return {
    budget: DEFAULT_BOY_BUDGET,
    savings: DEFAULT_BOY_SAVINGS,
    expenses: SAMPLE_BOY_EXPENSES
  };
};
