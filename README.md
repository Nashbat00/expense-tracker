# My Wallet — Personal Expense Tracker

A simple cross-platform mobile application built with **React Native** and **Expo**
that helps users keep track of their daily income and expenses.

## Features

- **Home dashboard** with total balance, income vs expense summary and a list of recent transactions.
- **Add transaction** screen with type toggle (Expense / Income), amount input, category picker and an optional note.
- **Statistics** screen showing the last 6 months of spending as a bar chart and a breakdown by category with progress bars.
- **Settings** screen for changing the display currency (TRY / USD / EUR / GBP) and clearing all data.
- **Persistent storage** using AsyncStorage – the data stays on the device between launches.
- **Cross-platform**: runs on Android, iOS and Web from a single codebase.

## Tech stack

- React Native 0.81
- Expo SDK 54
- React Navigation (native stack + bottom tabs)
- @react-native-async-storage/async-storage
- React Native Web (used for the screenshots in the report)

## Project structure

```
expense-tracker/
  App.js                    # Root component, navigation tree
  src/
    screens/
      HomeScreen.js         # Balance card, transactions list
      AddExpenseScreen.js   # New transaction form
      StatsScreen.js        # Charts and category breakdown
      SettingsScreen.js     # Currency, about, data reset
    context/
      ExpenseContext.js     # Global state with React Context
    storage/
      expenseStorage.js     # AsyncStorage CRUD wrappers
    theme/
      colors.js             # Colour palette and category list
  screenshots/              # Screenshots used in the report
  scripts/
    capture.js              # Helper script that drives a headless browser
                            # and saves screenshots used in the report
  app.json                  # Expo configuration
  package.json
```

## How to run

Install dependencies once:

```bash
npm install
```

Run on Android (requires Expo Go on the phone or an Android emulator):

```bash
npm run android
```

Run on iOS (macOS only):

```bash
npm run ios
```

Run in the browser (used for development on Windows):

```bash
npm run web
```

## Building a static web version

```bash
npx expo export --platform web
```

The output is written to `dist/` and can be served with any static
file server, e.g.:

```bash
npx serve dist
```

## License

Educational project, free to use and modify.
