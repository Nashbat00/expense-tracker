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
import { colors } from '../theme/colors';

const CURRENCIES = [
  { code: 'TRY', label: 'Turkish Lira', symbol: '₺' },
  { code: 'USD', label: 'US Dollar', symbol: '$' },
  { code: 'EUR', label: 'Euro', symbol: '€' },
  { code: 'GBP', label: 'British Pound', symbol: '£' },
];

const confirmClear = (onYes) => {
  if (Platform.OS === 'web') {
    if (window.confirm('Delete ALL transactions? This cannot be undone.')) onYes();
    return;
  }
  Alert.alert(
    'Clear all data?',
    'This will delete every transaction. This action cannot be undone.',
    [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete All', style: 'destructive', onPress: onYes },
    ]
  );
};

export default function SettingsScreen() {
  const { settings, updateSettings, clearAll, totals } = useExpenses();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Customize the app to your needs.</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Currency</Text>
          <Text style={styles.cardSub}>
            Choose how amounts are displayed across the app.
          </Text>
          <View style={styles.currencyGrid}>
            {CURRENCIES.map((c) => {
              const active = settings.currency === c.code;
              return (
                <TouchableOpacity
                  key={c.code}
                  style={[
                    styles.currencyChip,
                    active && {
                      backgroundColor: colors.primary,
                      borderColor: colors.primary,
                    },
                  ]}
                  onPress={() => updateSettings({ currency: c.code })}
                  activeOpacity={0.85}
                >
                  <Text
                    style={[
                      styles.currencySymbol,
                      active && { color: '#fff' },
                    ]}
                  >
                    {c.symbol}
                  </Text>
                  <View>
                    <Text
                      style={[styles.currencyCode, active && { color: '#fff' }]}
                    >
                      {c.code}
                    </Text>
                    <Text
                      style={[
                        styles.currencyLabel,
                        active && { color: '#E0E7FF' },
                      ]}
                    >
                      {c.label}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>About</Text>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>App name</Text>
            <Text style={styles.aboutValue}>My Wallet</Text>
          </View>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Version</Text>
            <Text style={styles.aboutValue}>1.0.0</Text>
          </View>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Total entries</Text>
            <Text style={styles.aboutValue}>{totals.count}</Text>
          </View>
          <View style={[styles.aboutRow, { borderBottomWidth: 0 }]}>
            <Text style={styles.aboutLabel}>Storage</Text>
            <Text style={styles.aboutValue}>On-device</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Data</Text>
          <Text style={styles.cardSub}>
            Reset the app to its initial state. All entries will be removed permanently.
          </Text>
          <TouchableOpacity
            style={styles.dangerBtn}
            onPress={() => confirmClear(clearAll)}
            activeOpacity={0.85}
          >
            <Text style={styles.dangerBtnText}>Clear All Transactions</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>Made for Mobile App Project · 2026</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 26, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 14, color: colors.textSecondary, marginTop: 4, marginBottom: 18 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: colors.text, marginBottom: 6 },
  cardSub: { fontSize: 13, color: colors.textSecondary, marginBottom: 14, lineHeight: 18 },
  currencyGrid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -4 },
  currencyChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: 12,
    margin: 4,
    borderWidth: 1,
    borderColor: colors.border,
    minWidth: 140,
  },
  currencySymbol: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginRight: 10,
  },
  currencyCode: { fontSize: 14, fontWeight: '700', color: colors.text },
  currencyLabel: { fontSize: 11, color: colors.textMuted },
  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  aboutLabel: { fontSize: 14, color: colors.textSecondary },
  aboutValue: { fontSize: 14, fontWeight: '600', color: colors.text },
  dangerBtn: {
    backgroundColor: colors.expenseLight,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  dangerBtnText: { color: colors.expense, fontSize: 14, fontWeight: '700' },
  footer: {
    textAlign: 'center',
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 12,
  },
});
