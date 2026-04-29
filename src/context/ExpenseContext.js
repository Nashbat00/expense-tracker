import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  loadExpenses,
  saveExpenses,
  loadSettings,
  saveSettings,
  clearAllExpenses,
} from '../storage/expenseStorage';

const ExpenseContext = createContext(null);

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([]);
  const [settings, setSettings] = useState({ currency: 'TRY' });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      const [list, s] = await Promise.all([loadExpenses(), loadSettings()]);
      setExpenses(list);
      setSettings(s);
      setReady(true);
    })();
  }, []);

  const addEntry = useCallback(async (entry) => {
    const next = [entry, ...expenses];
    setExpenses(next);
    await saveExpenses(next);
  }, [expenses]);

  const removeEntry = useCallback(async (id) => {
    const next = expenses.filter((e) => e.id !== id);
    setExpenses(next);
    await saveExpenses(next);
  }, [expenses]);

  const clearAll = useCallback(async () => {
    setExpenses([]);
    await clearAllExpenses();
  }, []);

  const updateSettings = useCallback(async (patch) => {
    const next = { ...settings, ...patch };
    setSettings(next);
    await saveSettings(next);
  }, [settings]);

  const totals = computeTotals(expenses);

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        settings,
        ready,
        totals,
        addEntry,
        removeEntry,
        clearAll,
        updateSettings,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpenses = () => {
  const ctx = useContext(ExpenseContext);
  if (!ctx) throw new Error('useExpenses must be used inside ExpenseProvider');
  return ctx;
};

const computeTotals = (list) => {
  let income = 0;
  let expense = 0;
  for (const e of list) {
    if (e.type === 'income') income += Number(e.amount || 0);
    else expense += Number(e.amount || 0);
  }
  return {
    income,
    expense,
    balance: income - expense,
    count: list.length,
  };
};
