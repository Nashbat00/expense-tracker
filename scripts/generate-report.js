const fs = require('fs');
const path = require('path');
const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Header,
  Footer,
  AlignmentType,
  HeadingLevel,
  LevelFormat,
  ImageRun,
  PageBreak,
  PageNumber,
  TabStopType,
  TabStopPosition,
  BorderStyle,
} = require('docx');

const SCREENSHOTS = path.join(__dirname, '..', 'screenshots');
const OUT = path.join(__dirname, '..', 'Mobile_App_Report.docx');

const FONT = 'Calibri';

const p = (text, opts = {}) =>
  new Paragraph({
    spacing: { before: 60, after: 120, line: 320 },
    alignment: opts.center ? AlignmentType.CENTER : AlignmentType.JUSTIFIED,
    ...opts.paragraph,
    children: [
      new TextRun({
        text,
        font: FONT,
        size: 22,
        bold: opts.bold,
        italics: opts.italic,
        ...opts.run,
      }),
    ],
  });

const richP = (parts, opts = {}) =>
  new Paragraph({
    spacing: { before: 60, after: 120, line: 320 },
    alignment: opts.center ? AlignmentType.CENTER : AlignmentType.JUSTIFIED,
    children: parts.map(
      (part) =>
        new TextRun({
          font: FONT,
          size: 22,
          ...part,
        })
    ),
  });

const h1 = (text) =>
  new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 180 },
    children: [
      new TextRun({ text, font: FONT, size: 32, bold: true, color: '1F2937' }),
    ],
  });

const h2 = (text) =>
  new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 120 },
    children: [
      new TextRun({ text, font: FONT, size: 26, bold: true, color: '1F4E79' }),
    ],
  });

const bullet = (text) =>
  new Paragraph({
    numbering: { reference: 'bullets', level: 0 },
    spacing: { before: 40, after: 40, line: 300 },
    children: [new TextRun({ text, font: FONT, size: 22 })],
  });

const placeholder = (label) =>
  new Paragraph({
    spacing: { before: 80, after: 80 },
    tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 6, color: '9CA3AF', space: 6 },
    },
    children: [
      new TextRun({ text: label, font: FONT, size: 22, bold: true }),
      new TextRun({ text: '\t', font: FONT, size: 22 }),
      new TextRun({ text: '________________________________', font: FONT, size: 22 }),
    ],
  });

const image = (filename, opts = {}) => {
  const buf = fs.readFileSync(path.join(SCREENSHOTS, filename));
  const w = opts.width || 280;
  const h = opts.height || Math.round(w * 2.16);
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 160, after: 80 },
    children: [
      new ImageRun({
        type: 'png',
        data: buf,
        transformation: { width: w, height: h },
        altText: {
          title: opts.title || filename,
          description: opts.description || filename,
          name: filename,
        },
      }),
    ],
  });
};

const caption = (text) =>
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 240 },
    children: [
      new TextRun({ text, font: FONT, size: 20, italics: true, color: '6B7280' }),
    ],
  });

const code = (text) =>
  new Paragraph({
    spacing: { before: 100, after: 100, line: 260 },
    shading: { type: 'clear', fill: 'F3F4F6' },
    border: {
      top: { style: BorderStyle.SINGLE, size: 4, color: 'D1D5DB' },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: 'D1D5DB' },
      left: { style: BorderStyle.SINGLE, size: 4, color: 'D1D5DB' },
      right: { style: BorderStyle.SINGLE, size: 4, color: 'D1D5DB' },
    },
    children: [
      new TextRun({ text, font: 'Consolas', size: 20, color: '0F172A' }),
    ],
  });

const blank = () =>
  new Paragraph({ spacing: { before: 0, after: 0 }, children: [new TextRun('')] });

const children = [];

// COVER PAGE
children.push(
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 1200, after: 200 },
    children: [
      new TextRun({ text: 'Altinbas University', font: FONT, size: 32, bold: true }),
    ],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 100 },
    children: [
      new TextRun({
        text: 'Department of Software Engineering',
        font: FONT,
        size: 26,
      }),
    ],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 600 },
    children: [
      new TextRun({
        text: 'Introduction to Mobile Application Development',
        font: FONT,
        size: 24,
        italics: true,
      }),
    ],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 600, after: 200 },
    children: [
      new TextRun({
        text: 'Mobile App Project Report',
        font: FONT,
        size: 44,
        bold: true,
        color: '1F4E79',
      }),
    ],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 800 },
    children: [
      new TextRun({
        text: 'My Wallet — A Personal Expense Tracker',
        font: FONT,
        size: 30,
        italics: true,
      }),
    ],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 200, after: 200 },
    children: [
      new TextRun({ text: 'Instructor: F. Kuzey Edes Huyal', font: FONT, size: 24 }),
    ],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 200 },
    children: [
      new TextRun({ text: 'Due Date: 29 April 2026', font: FONT, size: 24 }),
    ],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 800, after: 0 },
    children: [
      new TextRun({
        text: 'Submitted by:',
        font: FONT,
        size: 22,
        italics: true,
      }),
    ],
  }),
  placeholder('Student Name and Surname:'),
  placeholder('Student Number:'),
  placeholder('Signature:'),
  new Paragraph({ children: [new PageBreak()] })
);

// 1. INTRODUCTION
children.push(h1('1. Introduction'));
children.push(
  p(
    'This report describes the design and development of a personal mobile application that I built as my Mobile App Project for the Introduction to Mobile Application Development course. The application is called "My Wallet" and its purpose is to help an ordinary person keep track of their daily money flow — both the money they earn and the money they spend — directly from their phone, with no internet connection required and no account needed.'
  ),
  p(
    'Throughout this report I will explain how the idea was chosen, why I picked the technology I used, how I planned the screens, what each part of the source code actually does in my own words, the difficulties I ran into during development and how I fixed them, and finally what the finished application looks like. The goal is not just to present a working app but also to show the personal learning process behind it.'
  )
);

// 2. PROJECT IDEA
children.push(h1('2. Project Idea'));
children.push(
  p(
    'The first decision I had to make was the project idea itself. The assignment listed several reasonable starting points such as a To-Do List, a Notes App, an Expense Tracker, a Habit Tracker and a Water Reminder. After thinking about my own daily life as a student, I decided that an expense tracker would be the most genuinely useful application for me. As students we usually have a fairly tight monthly budget — between rent, food, transportation and the occasional cinema night, money disappears very quickly and it is often hard to remember at the end of the month where exactly it went.'
  ),
  p(
    'A simple expense tracker solves this very specific real-life problem. Every time the user spends or earns money, they tap a button, type the amount, pick a category and instantly see the impact on their balance. There is also a statistics page so that, after a few weeks of usage, the application can show clear patterns such as "you spend 50% of your money on bills" or "shopping is your second largest category". This kind of feedback is what turns a passive list of numbers into something that actually changes behaviour, and that was the part I found most interesting.'
  ),
  p(
    'I named the app "My Wallet" because I wanted the user to feel that the application is the digital twin of the wallet in their pocket. Everything they would normally count manually — receipts, salary, change — lives inside the app instead.'
  )
);

// 3. TECHNOLOGY CHOICE
children.push(h1('3. Technology Choice'));
children.push(
  p(
    'For the technology I chose React Native together with the Expo framework. The course allowed Kotlin, Flutter and React Native, and each of them has clear advantages, but I picked React Native for a few practical reasons.'
  ),
  bullet(
    'I am already comfortable with JavaScript from previous web courses, and React Native lets me reuse most of that knowledge. The mental model of "components and props" is the same as React on the web, so I could focus on mobile-specific concepts rather than learning a new language at the same time.'
  ),
  bullet(
    'Expo handles a huge amount of native configuration automatically. Without Expo I would have to install Android Studio, configure Gradle, manage signing keys and emulators just to see "Hello World". With Expo I just run `npx create-expo-app` and start coding. This was very important because the project deadline was short.'
  ),
  bullet(
    'The same source code runs on iOS, Android and the Web. I do not own a Mac, so being able to test the application in the browser during development saved me a lot of time. The screenshots in this report were also captured from the web build, but the code itself is real React Native code that can be deployed to a real Android phone with `npm run android`.'
  ),
  bullet(
    'The library ecosystem is very mature. For storage I used `@react-native-async-storage/async-storage`, for navigation I used the popular `@react-navigation` family, and both of them are extremely well documented.'
  ),
  p(
    'The exact stack I ended up using is: React Native 0.81, Expo SDK 54, React 19, React Navigation 7 (native stack + bottom tabs), AsyncStorage and React Native Web. The logic is written in modern JavaScript with React Hooks (useState, useEffect, useCallback, useMemo, useContext).'
  )
);

// 4. PLANNING STAGE
children.push(h1('4. Planning Stage'));
children.push(
  p(
    'Before writing a single line of code I drew rough sketches on paper of what the app should look like. From the rubric I could already tell that the project would be evaluated on user interface quality, navigation, data handling and code organisation, so I tried to plan a structure where each of these areas could be demonstrated clearly.'
  ),
  p('I decided on four screens, each with a single clear job:')
);
children.push(
  bullet(
    'Home — the main dashboard. It shows the current balance at the top in a big card, an "Add Transaction" button below it, and the most recent transactions underneath. This is the screen the user sees first when they open the app.'
  ),
  bullet(
    'Add Transaction — a focused form for entering a new income or expense entry. It has a type toggle (Expense / Income), an amount input, a category picker and an optional note field.'
  ),
  bullet(
    'Statistics — visual feedback. A bar chart of the last six months of spending and a category breakdown with horizontal progress bars.'
  ),
  bullet(
    'Settings — currency selection (Turkish Lira, US Dollar, Euro, British Pound), an "About" panel, and a destructive "Clear All Transactions" button.'
  )
);
children.push(
  p(
    'For navigation I planned a bottom tab bar between Home, Statistics and Settings (the three places the user might actually want to switch between often), while the Add Transaction screen would open as a modal stack pushed on top. This is a common pattern in real-world finance apps because the act of adding a transaction feels like a temporary "task" rather than a destination.'
  ),
  p(
    'For the colour palette I picked a calm indigo (#4F46E5) as the primary brand colour, a clean white-on-light-grey for the cards and backgrounds, green for income and red for expense. I assigned each category its own accent colour so that bars and icons in the Statistics screen stay visually consistent across the app.'
  )
);

// 5. DEVELOPMENT STAGE
children.push(h1('5. Development Stage'));

children.push(h2('5.1 Project Structure'));
children.push(
  p(
    'I organised the source files into a clear folder structure under `src/` rather than dumping everything into one big App.js file. The reason is that even in a small project, separating UI screens from data logic from theming makes the code much easier to navigate later when something needs to change.'
  )
);
children.push(
  code(
    'expense-tracker/\n  App.js\n  src/\n    screens/  (HomeScreen, AddExpenseScreen, StatsScreen, SettingsScreen)\n    context/  (ExpenseContext.js)\n    storage/  (expenseStorage.js)\n    theme/    (colors.js)\n  screenshots/'
  )
);

children.push(h2('5.2 Navigation in App.js'));
children.push(
  p(
    'The root file `App.js` is responsible for putting everything together. It wraps the whole tree inside a `SafeAreaProvider` (so the layout respects the notch on modern phones), then inside an `ExpenseProvider` (my own React Context that holds all the transaction data), then inside the React Navigation `NavigationContainer`. The top-level navigator is a native stack with two routes: a "Main" route that holds the bottom tab navigator, and an "AddExpense" route that is opened as a modal.'
  ),
  p(
    'The bottom tab navigator itself contains the three persistent tabs (Home, Stats, Settings) and uses a tiny custom `TabIcon` component instead of the default icon font, so that the tab bar looks consistent on every device including the web. I learned that React Navigation lets you completely replace the icon component, which is much more flexible than I expected at first.'
  )
);

children.push(h2('5.3 Global State with Context'));
children.push(
  p(
    'For state management I deliberately did not pull in Redux, MobX or any external library. The app is small enough that React\'s built-in Context API is more than enough. The file `src/context/ExpenseContext.js` exports a provider component that holds two pieces of state — the array of transactions and the user\'s settings — and exposes helper functions to add, remove or clear entries. Every screen that needs the data simply calls a custom hook called `useExpenses()` and gets back the current state plus the action functions.'
  ),
  p(
    'One detail I am proud of is that the provider also pre-computes a `totals` object (income, expense, balance, count) every time the transactions list changes. This way the Home screen and the Statistics screen do not need to repeat the same arithmetic; they just read the totals directly. I wrapped the action functions with `useCallback` so they keep a stable reference between renders, which prevents unnecessary re-renders of the children.'
  )
);

children.push(h2('5.4 Data Handling with AsyncStorage'));
children.push(
  p(
    'The file `src/storage/expenseStorage.js` is a thin wrapper around AsyncStorage. AsyncStorage is the React Native equivalent of localStorage on the web — it stores key/value strings on the device and survives between launches. My wrapper exposes `loadExpenses`, `saveExpenses`, `addExpense`, `removeExpense`, `clearAllExpenses`, plus matching functions for the settings.'
  ),
  p(
    'I used a single key, `@expense_tracker_v1`, and stored the whole array of transactions as JSON. For a real-world app with thousands of records this would not scale well — a real database such as SQLite would be better — but for an assignment with at most a few dozen entries, it keeps the code simple and easy to read. The `v1` suffix in the key name is something I added on purpose so that, if I ever change the data format, I can use a `v2` key without breaking older devices.'
  ),
  p(
    'The same file also exports a `formatAmount` helper which takes a number and a currency code and returns a properly formatted string such as "₺145.50". Centralising the formatting in one place means that if I want to change how amounts are displayed, I only need to edit one function.'
  )
);

children.push(h2('5.5 Home Screen'));
children.push(
  p(
    'The Home screen reads the totals from the context and renders them inside a big indigo card at the top. The balance is displayed in a large bold font, and below it two pill-shaped chips show income and expense separately. Below the card there is a black "Add Transaction" button that navigates to the modal Add screen. The rest of the screen is a list of the most recent thirty transactions, each rendered with a coloured icon box (using the first letter of the category name as the icon), the note text, the relative date and the amount with a "+" or "-" prefix.'
  ),
  p(
    'I added a small but useful interaction on the list rows: long-pressing a transaction asks the user for confirmation and then deletes it. On a phone the confirmation appears as a native `Alert.alert` dialog, but on the web build the `Alert` API does nothing. To keep the feature working everywhere I added a simple `Platform.OS === \'web\'` check that falls back to the browser\'s `window.confirm`. This was a small but important lesson — cross-platform code often needs platform-specific branches in a few places.'
  )
);
children.push(image('01-home-empty.png'), caption('Figure 1 — Home screen, empty state.'));
children.push(image('02-home-with-data.png'), caption('Figure 2 — Home screen with several recorded transactions.'));

children.push(h2('5.6 Add Transaction Screen'));
children.push(
  p(
    'The Add Transaction screen is a controlled form. Each input — type toggle, amount, category, note — is bound to a `useState` variable, and the "Save" button validates the amount, builds a transaction object with a unique id and the current ISO date, and calls the `addEntry` action from the context. The context updates the in-memory array AND writes it back to AsyncStorage in one step, so the data is automatically persisted.'
  ),
  p(
    'Designing the category picker turned out to be more interesting than I expected. The natural categories for an expense (food, transport, shopping, bills, fun, health, other) do not really make sense for an income — you would not categorise your salary as "shopping". So when the user toggles the type to "Income", I hide the expense categories and only show the relevant ones. The category state is also automatically set to "salary" when the user saves an income entry, regardless of what was selected before. This way the data stays clean and the statistics page can still group entries correctly.'
  ),
  p(
    'I also generate transaction IDs on the client using a tiny helper that combines the timestamp in base 36 with a few random characters. For an offline app with no server, this is plenty unique. The keyboard shows the decimal pad for the amount field on mobile, and the form is wrapped in a `KeyboardAvoidingView` so that the keyboard does not cover the "Save" button on iOS.'
  )
);
children.push(image('04-add-empty.png'), caption('Figure 3 — Add Transaction screen with the category picker.'));
children.push(image('05-add-typed.png'), caption('Figure 4 — Amount typed into the controlled input.'));

children.push(h2('5.7 Statistics Screen'));
children.push(
  p(
    'The Statistics screen does not use any external charting library. I wrote both visualisations from scratch with plain `<View>` components and dynamic styles, which forced me to actually think about the maths behind the charts.'
  ),
  p(
    'For the bar chart I build an array of the last six months and walk through every expense entry, bucketing it into the right month using a simple `${year}-${month}` key. Once I have the totals per month, I find the maximum value and use it to scale every bar to a fixed maximum height of 110 pixels. Each bar is just a plain `<View>` with a dynamic `height` style — there is no canvas drawing involved at all.'
  ),
  p(
    'For the category breakdown I use a similar approach: I sum each category, calculate its share of the total, and render a horizontal track with a coloured fill set to the share percentage. The result feels surprisingly close to a "real" chart library but with the advantage that I fully understand and control every line of code. Below the chart there is a small "Quick Stats" card that shows the total number of entries, the average expense amount and the top spending category, computed once with `useMemo` so the calculation does not run on every render.'
  )
);
children.push(image('07-stats-top.png'), caption('Figure 5 — Statistics screen, monthly bar chart and category breakdown.'));
children.push(image('08-stats-full.png'), caption('Figure 6 — Statistics screen, full page including Quick Stats.'));

children.push(h2('5.8 Settings Screen'));
children.push(
  p(
    'The Settings screen lets the user pick a display currency. The selected currency code is saved through the context and persisted to AsyncStorage with its own key, so the choice survives app restarts. Below the currency selector there is an "About" card that shows the app name, the version, the number of stored entries and the storage type, and a "Data" card with a destructive "Clear All Transactions" button. The destructive action shows a confirmation dialog before doing anything, again using the platform-aware confirm helper from earlier.'
  )
);
children.push(image('09-settings.png'), caption('Figure 7 — Settings screen with currency, About and Data sections.'));

children.push(h2('5.9 Theme File'));
children.push(
  p(
    'The file `src/theme/colors.js` is a tiny but very important file. It exports a `colors` object with the whole palette and an array of `categories` where each category has an id, a label, an accent colour and a single-letter "emoji" used in the icon boxes. Every screen reads from this file instead of hard-coding hex values, which means I can re-skin the entire app by changing one file. It is also the place where I would add a dark theme later, simply by swapping the values based on a setting.'
  )
);

// 6. FINAL VERSION
children.push(h1('6. Final Version'));
children.push(
  p(
    'The finished application has four working screens, persistent local storage, multi-currency display, both an empty state and a populated state, and a clean indigo design language that I am genuinely happy with. Long-press to delete works on every platform thanks to the platform-aware confirm helper. The Statistics screen updates immediately after every new transaction is saved, and the bottom tab navigation stays smooth even with several months of data.'
  ),
  p(
    'The application boots in well under a second on the web build and the same code base produces a real Android APK with `npx expo run:android`. All transactions are kept on the device — there is no account, no server and no tracking — which I consider a feature rather than a limitation for a personal finance app.'
  )
);

// 7. CHALLENGES AND SOLUTIONS
children.push(h1('7. Challenges and Solutions'));

children.push(h2('7.1 Cross-Platform Confirmation Dialogs'));
children.push(
  p(
    'The first real problem I hit was that the React Native `Alert.alert` API does absolutely nothing on the web. The first time I tried to delete a transaction in the browser, the dialog never appeared and the entry was never removed. After reading the React Native documentation I discovered the `Platform` module, which lets you check the current platform at runtime. My fix was to wrap the dialog logic in a small helper that uses `Alert.alert` on iOS and Android but falls back to the standard browser `window.confirm` when `Platform.OS === \'web\'`. This pattern is now used in two places — when deleting a single transaction and when clearing the entire history.'
  )
);

children.push(h2('7.2 Hot Module Reload Disrupting Screenshots'));
children.push(
  p(
    'When I tried to capture screenshots from the running development server, the page kept "blinking" because the Metro bundler was rebuilding modules in the background and triggering hot reloads. Some of the screenshots came out blank or half-rendered. The solution was to build a proper static export of the web version with `npx expo export --platform web`, then serve the resulting `dist/` folder with a simple static file server (`npx serve dist`). The static build has no Metro and no hot reload, so the page stays perfectly still and the screenshots come out clean every time. This was a useful detour because I learned the difference between a dev server and a production build, which I had only seen in theory before.'
  )
);

children.push(h2('7.3 Designing a Dual-Type Category System'));
children.push(
  p(
    'A subtle design problem was how to share the category system between expenses and income. My first version showed every category for both types, but a "shopping" income made no sense and visually polluted the form. After thinking about it I changed the picker so that selecting "Income" hides the expense-only categories and forces the saved category to "salary". This was a small change in code but it made the form much cleaner and the statistics chart much more honest.'
  )
);

children.push(h2('7.4 Avoiding Re-render Storms'));
children.push(
  p(
    'Once I started adding more transactions I noticed that scrolling the Home list felt slightly slow on the web build. The cause was that every action in the context was re-creating new function references on each render, which made every child component think it had to re-render too. I fixed this by wrapping the `addEntry`, `removeEntry`, `clearAll` and `updateSettings` functions with `useCallback` and memoising the totals object. The performance difference was clearly visible in the developer tools, and it taught me concretely why the React documentation insists on stable references for context values.'
  )
);

// 8. CONCLUSION
children.push(h1('8. Conclusion'));
children.push(
  p(
    'Building "My Wallet" was my first real mobile application and a very satisfying learning experience. By the end of the project I was no longer just typing JSX and hoping for the best — I was thinking about navigation patterns, persistent storage, cross-platform differences, render performance and visual hierarchy at the same time. I also have a much better appreciation for how much heavy lifting frameworks like Expo do for the developer.'
  ),
  p(
    'If I had more time, the next features I would add are a search bar on the Home screen, a date filter on the Statistics screen, a CSV export of all transactions and an optional cloud sync using a free Firebase project. But even in its current form, the application solves a real problem in my own life and reflects everything I learned during the course.'
  )
);

// 9. GITHUB INFORMATION
children.push(h1('9. GitHub Information'));
children.push(
  p(
    'The complete source code of the application, including all screens, the context provider, the storage layer, the theme file and the screenshots used in this report, is available on GitHub at the address below.'
  )
);
children.push(placeholder('GitHub Username:'));
children.push(placeholder('Repository URL:'));

// FINAL SIGNATURE BLOCK
children.push(blank(), blank(), h1('Declaration'));
children.push(
  p(
    'I hereby declare that this report and the accompanying source code are my own original work. I did not copy any part of this project from another student, and I am submitting both the printed copy and the GitHub repository as required by the assignment.'
  )
);
children.push(blank(), blank());
children.push(placeholder('Student Name and Surname:'));
children.push(placeholder('Student Number:'));
children.push(placeholder('Date:'));
children.push(placeholder('Signature:'));

// BUILD DOCUMENT
const doc = new Document({
  creator: 'Student',
  title: 'Mobile App Project Report — My Wallet',
  description: 'Altinbas University - Mobile App Project Report',
  styles: {
    default: { document: { run: { font: FONT, size: 22 } } },
    paragraphStyles: [
      {
        id: 'Heading1',
        name: 'Heading 1',
        basedOn: 'Normal',
        next: 'Normal',
        quickFormat: true,
        run: { size: 32, bold: true, font: FONT, color: '1F2937' },
        paragraph: { spacing: { before: 360, after: 180 }, outlineLevel: 0 },
      },
      {
        id: 'Heading2',
        name: 'Heading 2',
        basedOn: 'Normal',
        next: 'Normal',
        quickFormat: true,
        run: { size: 26, bold: true, font: FONT, color: '1F4E79' },
        paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 1 },
      },
    ],
  },
  numbering: {
    config: [
      {
        reference: 'bullets',
        levels: [
          {
            level: 0,
            format: LevelFormat.BULLET,
            text: '•',
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 720, hanging: 360 } } },
          },
        ],
      },
    ],
  },
  sections: [
    {
      properties: {
        page: {
          size: { width: 12240, height: 15840 },
          margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
        },
      },
      headers: {
        default: new Header({
          children: [
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [
                new TextRun({
                  text: 'Mobile App Project — My Wallet',
                  font: FONT,
                  size: 18,
                  italics: true,
                  color: '6B7280',
                }),
              ],
            }),
          ],
        }),
      },
      footers: {
        default: new Footer({
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [
                new TextRun({ text: 'Page ', font: FONT, size: 18, color: '6B7280' }),
                new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 18, color: '6B7280' }),
              ],
            }),
          ],
        }),
      },
      children,
    },
  ],
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync(OUT, buf);
  console.log('Wrote', OUT, '(' + buf.length + ' bytes)');
});
