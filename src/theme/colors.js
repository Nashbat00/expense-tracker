export const colors = {
  primary: '#4F46E5',
  primaryDark: '#3730A3',
  primaryLight: '#EEF2FF',
  background: '#F8FAFC',
  card: '#FFFFFF',
  text: '#0F172A',
  textSecondary: '#64748B',
  textMuted: '#94A3B8',
  border: '#E2E8F0',
  income: '#10B981',
  incomeLight: '#D1FAE5',
  expense: '#EF4444',
  expenseLight: '#FEE2E2',
  warning: '#F59E0B',
  shadow: 'rgba(15, 23, 42, 0.08)',
};

export const categories = [
  { id: 'food', label: 'Food', icon: 'restaurant', color: '#F97316', emoji: 'F' },
  { id: 'transport', label: 'Transport', icon: 'car', color: '#3B82F6', emoji: 'T' },
  { id: 'shopping', label: 'Shopping', icon: 'bag', color: '#EC4899', emoji: 'S' },
  { id: 'bills', label: 'Bills', icon: 'document', color: '#8B5CF6', emoji: 'B' },
  { id: 'entertainment', label: 'Fun', icon: 'film', color: '#06B6D4', emoji: 'E' },
  { id: 'health', label: 'Health', icon: 'medkit', color: '#10B981', emoji: 'H' },
  { id: 'salary', label: 'Salary', icon: 'cash', color: '#22C55E', emoji: 'I' },
  { id: 'other', label: 'Other', icon: 'ellipsis-horizontal', color: '#64748B', emoji: 'O' },
];

export const getCategory = (id) => categories.find((c) => c.id === id) || categories[7];
