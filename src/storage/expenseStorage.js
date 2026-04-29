import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@expense_tracker_v1';
const SETTINGS_KEY = '@expense_tracker_settings_v1';

export const loadExpenses = async () => {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
};

export const saveExpenses = async (list) => {
  await AsyncStorage.setItem(KEY, JSON.stringify(list));
};

export const addExpense = async (entry) => {
  const list = await loadExpenses();
  const next = [entry, ...list];
  await saveExpenses(next);
  return next;
};

export const removeExpense = async (id) => {
  const list = await loadExpenses();
  const next = list.filter((e) => e.id !== id);
  await saveExpenses(next);
  return next;
};

export const clearAllExpenses = async () => {
  await AsyncStorage.removeItem(KEY);
};

export const loadSettings = async () => {
  try {
    const raw = await AsyncStorage.getItem(SETTINGS_KEY);
    if (!raw) return { currency: 'TRY' };
    return JSON.parse(raw);
  } catch (e) {
    return { currency: 'TRY' };
  }
};

export const saveSettings = async (settings) => {
  await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};

export const formatAmount = (n, currency = 'TRY') => {
  const symbols = { TRY: '₺', USD: '$', EUR: '€', GBP: '£' };
  const symbol = symbols[currency] || currency;
  const value = Number(n || 0).toFixed(2);
  return `${symbol}${value}`;
};
