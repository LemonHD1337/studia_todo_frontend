import type { Category, CategoryWithColor, CategoryColorMapping } from '../types';

const STORAGE_KEY = 'todo-category-colors';

const DEFAULT_COLORS = [
  '#FF6B6B', // Czerwony
  '#4ECDC4', // Turkusowy
  '#45B7D1', // Niebieski
  '#FFA07A', // Łososiowy
  '#98D8C8', // Miętowy
  '#F7DC6F', // Żółty
  '#BB8FCE', // Fioletowy
  '#85C1E2', // Jasnoniebieski
  '#F8B88B', // Pomarańczowy
  '#ABEBC6', // Zielony
  '#F1948A', // Różowy
  '#AED6F1', // Błękitny
];

function generateColorFromName(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % DEFAULT_COLORS.length;
  return DEFAULT_COLORS[index];
}

function getColorMapping(): CategoryColorMapping {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch (error) {
    console.error('Error loading category colors:', error);
    return {};
  }
}

function saveColorMapping(mapping: CategoryColorMapping): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mapping));
  } catch (error) {
    console.error('Error saving category colors:', error);
  }
}

export function getCategoryColor(category: Category): string {
  const mapping = getColorMapping();

  if (mapping[category.id]) {
    return mapping[category.id];
  }

  const color = generateColorFromName(category.name);

  mapping[category.id] = color;
  saveColorMapping(mapping);

  return color;
}

export function setCategoryColor(categoryId: string, color: string): void {
  const mapping = getColorMapping();
  mapping[categoryId] = color;
  saveColorMapping(mapping);
}

export function addColorToCategory(category: Category): CategoryWithColor {
  return {
    ...category,
    color: getCategoryColor(category),
  };
}

export function addColorsToCategories(categories: Category[]): CategoryWithColor[] {
  return categories.map(addColorToCategory);
}

export function getAvailableColors(): string[] {
  return [...DEFAULT_COLORS];
}

