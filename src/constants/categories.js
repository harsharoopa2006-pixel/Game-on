// Exact Category & Sub-item Definitions for Girl and Boy Divisions

export const GIRL_CATEGORIES = [
  {
    id: 'accommodation',
    name: 'Accommodation',
    emoji: '🏠',
    color: '#6366f1', // Indigo
    subItems: ['Hostel Rent', 'PG Rent', 'Maintenance/Electricity']
  },
  {
    id: 'health_wellness',
    name: 'Health & Wellness',
    emoji: '🌸',
    color: '#ec4899', // Pink
    subItems: ['Sanitary Products', 'Medicines', 'Hospital Bills', 'Private Girl Expenses']
  },
  {
    id: 'food_drinks',
    name: 'Food & Drinks',
    emoji: '🍱',
    color: '#f97316', // Orange
    subItems: ['Snacks', 'Fruits', 'Veggies', 'Drinks/Beverages', 'Mess/Canteen Meals']
  },
  {
    id: 'outings_social',
    name: 'Outings & Social',
    emoji: '✨',
    color: '#a855f7', // Purple
    subItems: ['Trips', 'Movie Nights', 'Parties', 'Cafe Hangouts']
  },
  {
    id: 'education',
    name: 'Education',
    emoji: '📚',
    color: '#06b6d4', // Cyan
    subItems: ['Monthly Courses', 'Online Certifications', 'College Projects', 'Books/Stationery']
  },
  {
    id: 'personal_spending',
    name: 'Personal Spending (Self-Care & Lifestyle)',
    emoji: '💄',
    color: '#f43f5e', // Rose
    subItems: ['Dresses/Clothing', 'Jewelry', 'Footwear', 'Skincare', 'Personal Healthcare']
  },
  {
    id: 'transportation',
    name: 'Transportation',
    emoji: '🚖',
    color: '#10b981', // Emerald
    subItems: ['Auto', 'Uber', 'Rapido', 'Taxi', 'Bus Fare', 'Metro']
  }
];

export const BOY_CATEGORIES = [
  {
    id: 'accommodation',
    name: 'Accommodation',
    emoji: '🏢',
    color: '#2563eb', // Blue
    subItems: ['Hostel Rent', 'PG Rent', 'Room Utilities']
  },
  {
    id: 'health_wellness',
    name: 'Health & Wellness',
    emoji: '💪',
    color: '#059669', // Emerald/Green
    subItems: ['Hospital Bills', 'Medicines', 'Personal Checkups', 'Gym/Fitness']
  },
  {
    id: 'food_drinks',
    name: 'Food & Drinks',
    emoji: '🍔',
    color: '#d97706', // Amber
    subItems: ['Drinks/Beverages', 'Snacks', 'Fruits', 'Vegetables', 'Mess/Tiffin']
  },
  {
    id: 'outings_social',
    name: 'Outings & Social',
    emoji: '🎉',
    color: '#7c3aed', // Violet
    subItems: ['Movies', 'Trips', 'Parties', 'Hangouts']
  },
  {
    id: 'education',
    name: 'Education',
    emoji: '💻',
    color: '#0284c7', // Sky
    subItems: ['Project Money', 'Monthly Courses', 'Study Materials/Books']
  },
  {
    id: 'personal_spending',
    name: 'Personal Spending (Gaming & Entertainment)',
    emoji: '🎮',
    color: '#ea580c', // Orange Red
    subItems: ['Online Games', 'Mall Gaming Zones (Strikers, Hammer King, Arcade)', 'Casino/Gaming Credits', 'Personal Gear']
  },
  {
    id: 'transportation',
    name: 'Transportation',
    emoji: '🛵',
    color: '#0d9488', // Teal
    subItems: ['Taxi', 'Rapido', 'Uber', 'Metro', 'Bus Fare', 'Auto']
  }
];

export const getCategoriesForRole = (role) => {
  return role === 'girl' ? GIRL_CATEGORIES : BOY_CATEGORIES;
};

export const getCategoryMeta = (categoryId, role) => {
  const categories = getCategoriesForRole(role);
  const found = categories.find((c) => c.id === categoryId);
  if (found) return found;

  return {
    id: categoryId,
    name: categoryId,
    emoji: '📌',
    color: '#64748b',
    subItems: []
  };
};
