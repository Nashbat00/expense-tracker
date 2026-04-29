import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { useExpenses } from '../context/ExpenseContext';
import { colors, categories, getCategory } from '../theme/colors';
import { formatAmount } from '../storage/expenseStorage';

const buildBreakdown = (list) => {
  const map = {};
  let total = 0;
  for (const e of list) {
    if (e.type !== 'expense') continue;
    const id = e.category || 'other';
    const amt = Number(e.amount || 0);
    map[id] = (map[id] || 0) + amt;
    total += amt;
  }
  const rows = Object.entries(map)
    .map(([id, amount]) => ({ id, amount, share: total ? amount / total : 0 }))
    .sort((a, b) => b.amount - a.amount);
  return { rows, total };
};

const buildMonthly = (list) => {
  const now = new Date();
  const months = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push({
      key: `${d.getFullYear()}-${d.getMonth()}`,
      label: d.toLocaleString('en-US', { month: 'short' }),
      amount: 0,
    });
  }
  const idx = Object.fromEntries(months.map((m, i) => [m.key, i]));
  for (const e of list) {
    if (e.type !== 'expense') continue;
    const d = new Date(e.date);
    const k = `${d.getFullYear()}-${d.getMonth()}`;
    if (k in idx) months[idx[k]].amount += Number(e.amount || 0);
  }
  const max = Math.max(1, ...months.map((m) => m.amount));
  return { months, max };
};

export default function StatsScreen() {
  const { expenses, settings, totals } = useExpenses();
  const { rows, total } = useMemo(() => buildBreakdown(expenses), [expenses]);
  const { months, max } = useMemo(() => buildMonthly(expenses), [expenses]);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Statistics</Text>
        <Text style={styles.subtitle}>Track your spending patterns.</Text>

        <View style={styles.summaryRow}>
          <View style={[styles.summaryCard, { backgroundColor: colors.incomeLight }]}>
            <Text style={styles.summaryLabel}>Income</Text>
            <Text style={[styles.summaryValue, { color: colors.income }]}>
              {formatAmount(totals.income, settings.currency)}
            </Text>
          </View>
          <View style={[styles.summaryCard, { backgroundColor: colors.expenseLight }]}>
            <Text style={styles.summaryLabel}>Expense</Text>
            <Text style={[styles.summaryValue, { color: colors.expense }]}>
              {formatAmount(totals.expense, settings.currency)}
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Last 6 Months</Text>
          <View style={styles.chart}>
            {months.map((m) => {
              const h = (m.amount / max) * 110;
              return (
                <View key={m.key} style={styles.barCol}>
                  <View style={styles.barWrap}>
                    <View
                      style={[
                        styles.bar,
                        {
                          height: Math.max(4, h),
                          backgroundColor:
                            m.amount > 0 ? colors.primary : colors.border,
                        },
                      ]}
                    />
                  </View>
                  <Text style={styles.barLabel}>{m.label}</Text>
                </View>
              );
            })}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>By Category</Text>
          {rows.length === 0 ? (
            <Text style={styles.empty}>No expenses recorded yet.</Text>
          ) : (
            rows.map((row) => {
              const cat = getCategory(row.id);
              return (
                <View key={row.id} style={styles.catRow}>
                  <View style={styles.catRowHeader}>
                    <View style={[styles.catDot, { backgroundColor: cat.color }]} />
                    <Text style={styles.catName}>{cat.label}</Text>
                    <Text style={styles.catAmount}>
                      {formatAmount(row.amount, settings.currency)}
                    </Text>
                  </View>
                  <View style={styles.barTrack}>
                    <View
                      style={[
                        styles.barFill,
                        {
                          width: `${Math.max(4, row.share * 100)}%`,
                          backgroundColor: cat.color,
                        },
                      ]}
                    />
                  </View>
                  <Text style={styles.catShare}>
                    {(row.share * 100).toFixed(1)}% of total
                  </Text>
                </View>
              );
            })
          )}
        </View>

        <View style={[styles.card, { marginBottom: 30 }]}>
          <Text style={styles.cardTitle}>Quick Stats</Text>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Transactions</Text>
            <Text style={styles.statValue}>{totals.count}</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Average expense</Text>
            <Text style={styles.statValue}>
              {formatAmount(
                rows.length ? total / expenses.filter((e) => e.type === 'expense').length : 0,
                settings.currency
              )}
            </Text>
          </View>
          <View style={[styles.statRow, { borderBottomWidth: 0 }]}>
            <Text style={styles.statLabel}>Top category</Text>
            <Text style={styles.statValue}>
              {rows.length ? getCategory(rows[0].id).label : '-'}
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: 20 },
  title: { fontSize: 26, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 14, color: colors.textSecondary, marginTop: 4, marginBottom: 18 },
  summaryRow: { flexDirection: 'row', marginBottom: 16, marginHorizontal: -6 },
  summaryCard: {
    flex: 1,
    margin: 6,
    padding: 16,
    borderRadius: 14,
  },
  summaryLabel: { fontSize: 12, color: colors.textSecondary, marginBottom: 4 },
  summaryValue: { fontSize: 18, fontWeight: '700' },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: colors.text, marginBottom: 14 },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 140,
    paddingTop: 10,
  },
  barCol: { flex: 1, alignItems: 'center' },
  barWrap: { height: 110, justifyContent: 'flex-end', alignItems: 'center' },
  bar: { width: 22, borderRadius: 6 },
  barLabel: { fontSize: 11, color: colors.textMuted, marginTop: 6 },
  empty: { fontSize: 13, color: colors.textMuted, textAlign: 'center', paddingVertical: 16 },
  catRow: { marginBottom: 16 },
  catRowHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  catDot: { width: 10, height: 10, borderRadius: 5, marginRight: 8 },
  catName: { flex: 1, fontSize: 14, fontWeight: '600', color: colors.text },
  catAmount: { fontSize: 14, fontWeight: '700', color: colors.text },
  barTrack: {
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  barFill: { height: '100%', borderRadius: 4 },
  catShare: { fontSize: 11, color: colors.textMuted, marginTop: 4 },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  statLabel: { fontSize: 14, color: colors.textSecondary },
  statValue: { fontSize: 14, fontWeight: '700', color: colors.text },
});
