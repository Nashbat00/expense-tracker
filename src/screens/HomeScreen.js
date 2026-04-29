import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  Platform,
} from 'react-native';
import { useExpenses } from '../context/ExpenseContext';
import { colors, getCategory } from '../theme/colors';
import { formatAmount } from '../storage/expenseStorage';

const formatDate = (iso) => {
  const d = new Date(iso);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (d.toDateString() === today.toDateString()) return 'Today';
  if (d.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
};

const confirmDelete = (onConfirm) => {
  if (Platform.OS === 'web') {
    if (window.confirm('Delete this transaction?')) onConfirm();
    return;
  }
  Alert.alert('Delete transaction', 'Are you sure you want to delete this entry?', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Delete', style: 'destructive', onPress: onConfirm },
  ]);
};

export default function HomeScreen({ navigation }) {
  const { expenses, totals, settings, removeEntry } = useExpenses();
  const recent = expenses.slice(0, 30);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Good day</Text>
          <Text style={styles.title}>My Wallet</Text>
        </View>

        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Total Balance</Text>
          <Text style={styles.balanceValue}>
            {formatAmount(totals.balance, settings.currency)}
          </Text>
          <View style={styles.balanceRow}>
            <View style={styles.balancePill}>
              <View style={[styles.dot, { backgroundColor: '#86EFAC' }]} />
              <View>
                <Text style={styles.pillLabel}>Income</Text>
                <Text style={styles.pillValue}>
                  {formatAmount(totals.income, settings.currency)}
                </Text>
              </View>
            </View>
            <View style={styles.balancePill}>
              <View style={[styles.dot, { backgroundColor: '#FCA5A5' }]} />
              <View>
                <Text style={styles.pillLabel}>Expense</Text>
                <Text style={styles.pillValue}>
                  {formatAmount(totals.expense, settings.currency)}
                </Text>
              </View>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate('AddExpense')}
          activeOpacity={0.85}
        >
          <Text style={styles.addBtnPlus}>+</Text>
          <Text style={styles.addBtnText}>Add Transaction</Text>
        </TouchableOpacity>

        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <Text style={styles.sectionCount}>{totals.count} entries</Text>
        </View>

        {recent.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyEmoji}>=</Text>
            <Text style={styles.emptyTitle}>No transactions yet</Text>
            <Text style={styles.emptyText}>
              Tap the button above to add your first transaction.
            </Text>
          </View>
        ) : (
          <View style={styles.list}>
            {recent.map((item) => {
              const cat = getCategory(item.category);
              const isIncome = item.type === 'income';
              return (
                <TouchableOpacity
                  key={item.id}
                  style={styles.row}
                  onLongPress={() => confirmDelete(() => removeEntry(item.id))}
                  activeOpacity={0.7}
                >
                  <View style={[styles.iconBox, { backgroundColor: cat.color + '22' }]}>
                    <Text style={[styles.iconLetter, { color: cat.color }]}>
                      {cat.label.charAt(0)}
                    </Text>
                  </View>
                  <View style={styles.rowMain}>
                    <Text style={styles.rowTitle} numberOfLines={1}>
                      {item.note || cat.label}
                    </Text>
                    <Text style={styles.rowSub}>
                      {cat.label} {String.fromCharCode(183)} {formatDate(item.date)}
                    </Text>
                  </View>
                  <Text
                    style={[
                      styles.rowAmount,
                      { color: isIncome ? colors.income : colors.expense },
                    ]}
                  >
                    {isIncome ? '+' : '-'}
                    {formatAmount(item.amount, settings.currency)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        <Text style={styles.hint}>Long-press a transaction to delete it.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: 20, paddingBottom: 40 },
  header: { marginBottom: 18 },
  greeting: { fontSize: 14, color: colors.textSecondary, marginBottom: 2 },
  title: { fontSize: 28, fontWeight: '700', color: colors.text },
  balanceCard: {
    backgroundColor: colors.primary,
    borderRadius: 22,
    padding: 22,
    marginBottom: 18,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 6,
  },
  balanceLabel: { color: '#C7D2FE', fontSize: 13, marginBottom: 4 },
  balanceValue: { color: '#FFFFFF', fontSize: 36, fontWeight: '800', marginBottom: 18 },
  balanceRow: { flexDirection: 'row', justifyContent: 'space-between' },
  balancePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 14,
    flex: 1,
    marginHorizontal: 4,
  },
  dot: { width: 10, height: 10, borderRadius: 5, marginRight: 10 },
  pillLabel: { color: '#E0E7FF', fontSize: 11 },
  pillValue: { fontSize: 14, fontWeight: '700', color: '#fff' },
  addBtn: {
    backgroundColor: colors.text,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  addBtnPlus: { color: '#fff', fontSize: 22, fontWeight: '600', marginRight: 8 },
  addBtnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: colors.text },
  sectionCount: { fontSize: 13, color: colors.textMuted },
  list: { gap: 10 },
  row: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconLetter: { fontSize: 18, fontWeight: '700' },
  rowMain: { flex: 1, marginRight: 12 },
  rowTitle: { fontSize: 15, fontWeight: '600', color: colors.text, marginBottom: 2 },
  rowSub: { fontSize: 12, color: colors.textMuted },
  rowAmount: { fontSize: 15, fontWeight: '700' },
  emptyCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  emptyEmoji: { fontSize: 36, marginBottom: 8, color: colors.textMuted },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: colors.text, marginBottom: 4 },
  emptyText: { fontSize: 13, color: colors.textSecondary, textAlign: 'center' },
  hint: {
    textAlign: 'center',
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 18,
  },
});
