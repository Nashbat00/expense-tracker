import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useExpenses } from '../context/ExpenseContext';
import { colors, categories } from '../theme/colors';

const showError = (msg) => {
  if (Platform.OS === 'web') window.alert(msg);
  else Alert.alert('Invalid input', msg);
};

const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export default function AddExpenseScreen({ navigation }) {
  const { addEntry } = useExpenses();
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [categoryId, setCategoryId] = useState('food');

  const onSave = async () => {
    const num = parseFloat(String(amount).replace(',', '.'));
    if (!amount || Number.isNaN(num) || num <= 0) {
      showError('Please enter a valid amount greater than 0.');
      return;
    }
    await addEntry({
      id: newId(),
      type,
      amount: num,
      category: type === 'income' ? 'salary' : categoryId,
      note: note.trim(),
      date: new Date().toISOString(),
    });
    navigation.goBack();
  };

  const visibleCategories = type === 'expense'
    ? categories.filter((c) => c.id !== 'salary')
    : categories.filter((c) => c.id === 'salary' || c.id === 'other');

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>New Transaction</Text>
          <Text style={styles.subtitle}>Track where your money goes.</Text>

          <View style={styles.toggle}>
            <TouchableOpacity
              style={[styles.toggleBtn, type === 'expense' && styles.toggleBtnActiveExp]}
              onPress={() => setType('expense')}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.toggleText,
                  type === 'expense' && { color: '#fff' },
                ]}
              >
                Expense
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.toggleBtn, type === 'income' && styles.toggleBtnActiveInc]}
              onPress={() => setType('income')}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.toggleText,
                  type === 'income' && { color: '#fff' },
                ]}
              >
                Income
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Amount</Text>
          <View style={styles.amountBox}>
            <Text style={styles.currency}>{'₺'}</Text>
            <TextInput
              style={styles.amountInput}
              value={amount}
              onChangeText={setAmount}
              keyboardType="decimal-pad"
              placeholder="0.00"
              placeholderTextColor={colors.textMuted}
            />
          </View>

          {type === 'expense' && (
            <>
              <Text style={styles.label}>Category</Text>
              <View style={styles.catGrid}>
                {visibleCategories.map((c) => {
                  const active = categoryId === c.id;
                  return (
                    <TouchableOpacity
                      key={c.id}
                      style={[
                        styles.catChip,
                        active && { backgroundColor: c.color, borderColor: c.color },
                      ]}
                      onPress={() => setCategoryId(c.id)}
                      activeOpacity={0.85}
                    >
                      <View
                        style={[
                          styles.catLetterBox,
                          active
                            ? { backgroundColor: 'rgba(255,255,255,0.25)' }
                            : { backgroundColor: c.color + '22' },
                        ]}
                      >
                        <Text
                          style={[
                            styles.catLetter,
                            { color: active ? '#fff' : c.color },
                          ]}
                        >
                          {c.label.charAt(0)}
                        </Text>
                      </View>
                      <Text style={[styles.catLabel, active && { color: '#fff' }]}>
                        {c.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </>
          )}

          <Text style={styles.label}>Note (optional)</Text>
          <TextInput
            style={styles.noteInput}
            value={note}
            onChangeText={setNote}
            placeholder="e.g. Lunch with friends"
            placeholderTextColor={colors.textMuted}
            maxLength={60}
          />

          <TouchableOpacity style={styles.saveBtn} onPress={onSave} activeOpacity={0.85}>
            <Text style={styles.saveBtnText}>Save Transaction</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
          >
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 26, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 14, color: colors.textSecondary, marginTop: 4, marginBottom: 22 },
  toggle: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 4,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: colors.border,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 10,
  },
  toggleBtnActiveExp: { backgroundColor: colors.expense },
  toggleBtnActiveInc: { backgroundColor: colors.income },
  toggleText: { fontSize: 14, fontWeight: '600', color: colors.textSecondary },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 8,
    marginTop: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  amountBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 18,
  },
  currency: { fontSize: 26, fontWeight: '700', color: colors.text, marginRight: 8 },
  amountInput: {
    flex: 1,
    fontSize: 26,
    fontWeight: '700',
    color: colors.text,
    paddingVertical: 16,
  },
  catGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
    marginHorizontal: -4,
  },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 10,
    paddingRight: 14,
    margin: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  catLetterBox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  catLetter: { fontSize: 13, fontWeight: '700' },
  catLabel: { fontSize: 13, fontWeight: '600', color: colors.text },
  noteInput: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 16,
    fontSize: 15,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 22,
  },
  saveBtn: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    marginBottom: 10,
  },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  cancelBtn: { padding: 14, alignItems: 'center' },
  cancelBtnText: { color: colors.textSecondary, fontSize: 14, fontWeight: '600' },
});
