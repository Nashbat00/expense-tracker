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
  ShadingType,
  Table,
  TableRow,
  TableCell,
  WidthType,
  VerticalAlign,
  TableOfContents,
} = require('docx');

const SCREENSHOTS = path.join(__dirname, '..', 'screenshots');
const OUT_DESKTOP = path.join('C:', 'Users', 'EXCALİBUR', 'Desktop', 'Mobile_App_Report.docx');
const OUT_REPO = path.join(__dirname, '..', 'Mobile_App_Report.docx');

const BODY = 'Georgia';
const HEAD = 'Verdana';
const ACCENT = '0F766E';
const ACCENT_DARK = '134E4A';
const MUTED = '64748B';
const PALE = 'ECFDF5';

const body = (text, opts = {}) =>
  new Paragraph({
    spacing: { before: 80, after: 140, line: 320 },
    alignment: opts.center ? AlignmentType.CENTER : AlignmentType.JUSTIFIED,
    children: [
      new TextRun({
        text,
        font: BODY,
        size: 22,
        bold: opts.bold,
        italics: opts.italic,
        color: opts.color,
      }),
    ],
  });

const pull = (text) =>
  new Paragraph({
    spacing: { before: 240, after: 240 },
    indent: { left: 720, right: 360 },
    border: {
      left: { style: BorderStyle.SINGLE, size: 18, color: ACCENT, space: 12 },
    },
    children: [
      new TextRun({ text, font: BODY, size: 24, italics: true, color: ACCENT_DARK }),
    ],
  });

const h1 = (number, title) =>
  new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [780, 8580],
    borders: {
      top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      insideHorizontal: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      insideVertical: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 780, type: WidthType.DXA },
            verticalAlign: VerticalAlign.CENTER,
            shading: { type: ShadingType.CLEAR, fill: ACCENT },
            margins: { top: 120, bottom: 120, left: 120, right: 120 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 0, after: 0 },
                children: [
                  new TextRun({
                    text: String(number),
                    font: HEAD,
                    size: 36,
                    bold: true,
                    color: 'FFFFFF',
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: 8580, type: WidthType.DXA },
            verticalAlign: VerticalAlign.CENTER,
            margins: { top: 120, bottom: 120, left: 240, right: 120 },
            children: [
              new Paragraph({
                spacing: { before: 0, after: 0 },
                children: [
                  new TextRun({
                    text: title.toUpperCase(),
                    font: HEAD,
                    size: 28,
                    bold: true,
                    color: ACCENT_DARK,
                    characterSpacing: 20,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });

const sectionWrap = (h, children) => [
  new Paragraph({ spacing: { before: 360, after: 0 }, children: [new TextRun('')] }),
  h,
  new Paragraph({
    spacing: { before: 100, after: 200 },
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 6, color: ACCENT, space: 4 },
    },
    children: [new TextRun({ text: '', font: BODY, size: 8 })],
  }),
  ...children,
];

const h2 = (text) =>
  new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 220, after: 100 },
    children: [
      new TextRun({
        text: text.toUpperCase(),
        font: HEAD,
        size: 22,
        bold: true,
        color: ACCENT,
        characterSpacing: 30,
      }),
    ],
  });

const bullet = (text) =>
  new Paragraph({
    numbering: { reference: 'bullets', level: 0 },
    spacing: { before: 40, after: 60, line: 300 },
    children: [new TextRun({ text, font: BODY, size: 22 })],
  });

const placeholder = (label, value) =>
  new Paragraph({
    spacing: { before: 120, after: 60 },
    tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 6, color: '9CA3AF', space: 6 },
    },
    children: [
      new TextRun({ text: label, font: HEAD, size: 20, bold: true, color: ACCENT_DARK }),
      new TextRun({ text: '\t', font: BODY, size: 20 }),
      value
        ? new TextRun({ text: value, font: BODY, size: 22, color: '0F172A' })
        : new TextRun({ text: '________________________________', font: BODY, size: 22, color: '9CA3AF' }),
    ],
  });

const STUDENT_NAME = 'Abdalrahman Mazen Nashbat';
const STUDENT_NO = '230513079';
const GH_USER = 'Nashbat00';
const GH_REPO = 'https://github.com/Nashbat00/expense-tracker';

const code = (text) =>
  new Paragraph({
    spacing: { before: 120, after: 120, line: 260 },
    shading: { type: ShadingType.CLEAR, fill: '0F172A' },
    border: {
      top: { style: BorderStyle.SINGLE, size: 4, color: ACCENT, space: 2 },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: ACCENT, space: 2 },
      left: { style: BorderStyle.SINGLE, size: 4, color: ACCENT, space: 2 },
      right: { style: BorderStyle.SINGLE, size: 4, color: ACCENT, space: 2 },
    },
    indent: { left: 240, right: 240 },
    children: [
      new TextRun({ text, font: 'Consolas', size: 18, color: '5EEAD4' }),
    ],
  });

const figureCell = (filename, captionText, w = 235, h = 508) =>
  new TableCell({
    width: { size: 4550, type: WidthType.DXA },
    margins: { top: 120, bottom: 120, left: 80, right: 80 },
    borders: {
      top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    },
    children: [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 60 },
        children: [
          new ImageRun({
            type: 'png',
            data: fs.readFileSync(path.join(SCREENSHOTS, filename)),
            transformation: { width: w, height: h },
            altText: { title: filename, description: filename, name: filename },
          }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 80 },
        children: [
          new TextRun({ text: captionText, font: BODY, size: 18, italics: true, color: MUTED }),
        ],
      }),
    ],
  });

const figureGrid = (rows) =>
  new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [4550, 4550],
    borders: {
      top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      insideHorizontal: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      insideVertical: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    },
    rows: rows.map(
      (row) =>
        new TableRow({
          children: row.map((cell) =>
            figureCell(cell.file, cell.caption)
          ),
        })
    ),
  });

const blank = (size = 60) =>
  new Paragraph({ spacing: { before: 0, after: size }, children: [new TextRun('')] });

const docChildren = [];

// ============ COVER PAGE ============
docChildren.push(
  new Paragraph({
    spacing: { before: 0, after: 0 },
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 36, color: ACCENT, space: 1 },
    },
    children: [new TextRun({ text: '', size: 8 })],
  }),
  blank(120),
  new Paragraph({
    spacing: { before: 600, after: 60 },
    children: [
      new TextRun({
        text: 'ALTINBAS UNIVERSITY',
        font: HEAD,
        size: 22,
        bold: true,
        color: MUTED,
        characterSpacing: 60,
      }),
    ],
  }),
  new Paragraph({
    spacing: { before: 0, after: 60 },
    children: [
      new TextRun({
        text: 'Department of Software Engineering',
        font: BODY,
        size: 22,
        italics: true,
        color: MUTED,
      }),
    ],
  }),
  new Paragraph({
    spacing: { before: 0, after: 600 },
    children: [
      new TextRun({
        text: 'Introduction to Mobile Application Development',
        font: BODY,
        size: 22,
        italics: true,
        color: MUTED,
      }),
    ],
  }),
  new Paragraph({
    spacing: { before: 1200, after: 60 },
    children: [
      new TextRun({
        text: 'MY WALLET',
        font: HEAD,
        size: 80,
        bold: true,
        color: ACCENT_DARK,
        characterSpacing: 80,
      }),
    ],
  }),
  new Paragraph({
    spacing: { before: 0, after: 60 },
    children: [
      new TextRun({
        text: 'A Personal Expense Tracker',
        font: BODY,
        size: 32,
        italics: true,
        color: ACCENT,
      }),
    ],
  }),
  new Paragraph({
    spacing: { before: 60, after: 1200 },
    children: [
      new TextRun({
        text: 'Mobile App Project Report  /  April 2026',
        font: HEAD,
        size: 18,
        color: MUTED,
        characterSpacing: 40,
      }),
    ],
  }),
  new Paragraph({
    spacing: { before: 0, after: 0 },
    border: {
      top: { style: BorderStyle.SINGLE, size: 6, color: ACCENT, space: 4 },
    },
    children: [new TextRun({ text: '', size: 8 })],
  }),
  blank(80),
  placeholder('NAME & SURNAME', STUDENT_NAME),
  placeholder('STUDENT NUMBER', STUDENT_NO),
  placeholder('SIGNATURE'),
  new Paragraph({ children: [new PageBreak()] })
);

// ============ TABLE OF CONTENTS ============
docChildren.push(
  new Paragraph({
    spacing: { before: 0, after: 240 },
    children: [
      new TextRun({
        text: 'CONTENTS',
        font: HEAD,
        size: 36,
        bold: true,
        color: ACCENT_DARK,
        characterSpacing: 80,
      }),
    ],
  }),
  new Paragraph({
    spacing: { before: 0, after: 480 },
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 12, color: ACCENT, space: 4 },
    },
    children: [new TextRun({ text: '', size: 8 })],
  })
);

const tocItem = (num, label, page) =>
  new Paragraph({
    spacing: { before: 80, after: 80 },
    tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX, leader: 'dot' }],
    children: [
      new TextRun({ text: num + '. ', font: HEAD, size: 22, bold: true, color: ACCENT }),
      new TextRun({ text: label, font: BODY, size: 22 }),
      new TextRun({ text: '\t' + page, font: BODY, size: 22, color: MUTED }),
    ],
  });

docChildren.push(
  tocItem('01', 'Introduction', '3'),
  tocItem('02', 'Project Idea', '3'),
  tocItem('03', 'Technology Choice', '4'),
  tocItem('04', 'Planning Stage', '5'),
  tocItem('05', 'Development Stage', '6'),
  tocItem('06', 'Final Version', '10'),
  tocItem('07', 'Challenges and Solutions', '10'),
  tocItem('08', 'Conclusion', '12'),
  tocItem('09', 'GitHub Information', '12'),
  new Paragraph({ children: [new PageBreak()] })
);

// ============ 1. INTRODUCTION ============
docChildren.push(
  ...sectionWrap(h1(1, 'Introduction'), [
    body(
      'This report describes the design and development of a personal mobile application that I built as my Mobile App Project for the Introduction to Mobile Application Development course. The application is called My Wallet and its purpose is to help an ordinary person keep track of their daily money flow — both the money they earn and the money they spend — directly from their phone, with no internet connection required and no account needed.'
    ),
    body(
      'Throughout this report I will explain how the idea was chosen, why I picked the technology I used, how I planned the screens, what each part of the source code actually does in my own words, the difficulties I ran into during development and how I fixed them, and finally what the finished application looks like. The goal is not just to present a working app but also to show the personal learning process behind it.'
    ),
  ])
);

// ============ 2. PROJECT IDEA ============
docChildren.push(
  ...sectionWrap(h1(2, 'Project Idea'), [
    body(
      'The first decision I had to make was the project idea itself. The assignment listed several reasonable starting points such as a To-Do List, a Notes App, an Expense Tracker, a Habit Tracker and a Water Reminder. After thinking about my own daily life as a student, I decided that an expense tracker would be the most genuinely useful application for me. As students we usually have a fairly tight monthly budget — between rent, food, transportation and the occasional cinema night, money disappears very quickly and it is often hard to remember at the end of the month where exactly it went.'
    ),
    pull(
      'A simple expense tracker turns a passive list of numbers into something that actually changes behaviour, and that was the part I found most interesting.'
    ),
    body(
      'Every time the user spends or earns money, they tap a button, type the amount, pick a category and instantly see the impact on their balance. There is also a statistics page so that, after a few weeks of usage, the application can show clear patterns such as "you spend 50% of your money on bills" or "shopping is your second largest category". I named the app My Wallet because I wanted the user to feel that the application is the digital twin of the wallet in their pocket — receipts, salary, change, all of it lives inside the app instead.'
    ),
  ])
);

// ============ 3. TECHNOLOGY CHOICE ============
docChildren.push(
  ...sectionWrap(h1(3, 'Technology Choice'), [
    body(
      'For the technology I chose React Native together with the Expo framework. The course allowed Kotlin, Flutter and React Native, and each of them has clear advantages, but I picked React Native for a few practical reasons.'
    ),
    bullet(
      'I am already comfortable with JavaScript from previous web courses, and React Native lets me reuse most of that knowledge. The mental model of components and props is the same as React on the web, so I could focus on mobile-specific concepts rather than learning a new language at the same time.'
    ),
    bullet(
      'Expo handles a huge amount of native configuration automatically. Without Expo I would have to install Android Studio, configure Gradle, manage signing keys and emulators just to see Hello World. With Expo I just run npx create-expo-app and start coding. This was very important because the project deadline was short.'
    ),
    bullet(
      'The same source code runs on iOS, Android and the Web. I do not own a Mac, so being able to test the application in the browser during development saved me a lot of time. The screenshots in this report were captured from the web build, but the code itself is real React Native code that can be deployed to a real Android phone with npm run android.'
    ),
    bullet(
      'The library ecosystem is very mature. For storage I used @react-native-async-storage/async-storage, for navigation I used the popular @react-navigation family, and both are extremely well documented.'
    ),
    body(
      'The exact stack I ended up using is: React Native 0.81, Expo SDK 54, React 19, React Navigation 7 (native stack + bottom tabs), AsyncStorage and React Native Web. The logic is written in modern JavaScript with React Hooks (useState, useEffect, useCallback, useMemo, useContext).'
    ),
  ])
);

// ============ 4. PLANNING STAGE ============
docChildren.push(
  ...sectionWrap(h1(4, 'Planning Stage'), [
    body(
      'Before writing a single line of code I drew rough sketches on paper of what the app should look like. From the rubric I could already tell that the project would be evaluated on user interface quality, navigation, data handling and code organisation, so I tried to plan a structure where each of these areas could be demonstrated clearly.'
    ),
    body('I decided on four screens, each with a single clear job:'),
    bullet('Home — the main dashboard showing the current balance, recent transactions and an Add Transaction button.'),
    bullet('Add Transaction — a focused form for entering a new income or expense entry, with type toggle, amount, category and an optional note.'),
    bullet('Statistics — visual feedback. A bar chart of the last six months and a category breakdown with horizontal progress bars.'),
    bullet('Settings — currency selection (TRY / USD / EUR / GBP), an About panel, and a Clear All Transactions button.'),
    body(
      'For navigation I planned a bottom tab bar between Home, Statistics and Settings (the three places the user might switch between often), while the Add Transaction screen would open as a modal stack pushed on top. This is a common pattern in real-world finance apps because the act of adding a transaction feels like a temporary task rather than a destination.'
    ),
    body(
      'For the colour palette I picked a calm indigo as the primary brand colour, a clean white-on-light-grey for the cards and backgrounds, green for income and red for expense. Each category also has its own accent colour so that bars and icons in the Statistics screen stay visually consistent across the app.'
    ),
  ])
);

// ============ 5. DEVELOPMENT STAGE ============
docChildren.push(
  ...sectionWrap(h1(5, 'Development Stage'), [
    h2('5.1 Project Structure'),
    body(
      'I organised the source files into a clear folder structure under src/ rather than dumping everything into one big App.js file. The reason is that even in a small project, separating UI screens from data logic from theming makes the code much easier to navigate later when something needs to change.'
    ),
    code(
      'expense-tracker/\n  App.js\n  src/\n    screens/   HomeScreen, AddExpenseScreen, StatsScreen, SettingsScreen\n    context/   ExpenseContext.js\n    storage/   expenseStorage.js\n    theme/     colors.js\n  screenshots/'
    ),
    h2('5.2 Navigation in App.js'),
    body(
      'The root file App.js is responsible for putting everything together. It wraps the whole tree inside a SafeAreaProvider (so the layout respects the notch on modern phones), then inside an ExpenseProvider (my own React Context that holds all the transaction data), then inside the React Navigation NavigationContainer. The top-level navigator is a native stack with two routes: a Main route that holds the bottom tab navigator, and an AddExpense route that opens as a modal.'
    ),
    body(
      'The bottom tab navigator itself contains the three persistent tabs (Home, Stats, Settings) and uses a tiny custom TabIcon component instead of the default icon font, so that the tab bar looks consistent on every device including the web. I learned that React Navigation lets you completely replace the icon component, which is much more flexible than I expected at first.'
    ),
    h2('5.3 Global State with Context'),
    body(
      'For state management I deliberately did not pull in Redux, MobX or any external library. The app is small enough that React\'s built-in Context API is more than enough. The file src/context/ExpenseContext.js exports a provider component that holds two pieces of state — the array of transactions and the user\'s settings — and exposes helper functions to add, remove or clear entries. Every screen that needs the data simply calls a custom hook called useExpenses() and gets back the current state plus the action functions.'
    ),
    body(
      'One detail I am proud of is that the provider also pre-computes a totals object (income, expense, balance, count) every time the transactions list changes. This way the Home screen and the Statistics screen do not need to repeat the same arithmetic; they just read the totals directly. I wrapped the action functions with useCallback so they keep a stable reference between renders, which prevents unnecessary re-renders of the children.'
    ),
    h2('5.4 Data Handling with AsyncStorage'),
    body(
      'The file src/storage/expenseStorage.js is a thin wrapper around AsyncStorage. AsyncStorage is the React Native equivalent of localStorage on the web — it stores key/value strings on the device and survives between launches. My wrapper exposes loadExpenses, saveExpenses, addExpense, removeExpense, clearAllExpenses, plus matching functions for the settings.'
    ),
    body(
      'I used a single key, @expense_tracker_v1, and stored the whole array of transactions as JSON. For a real-world app with thousands of records this would not scale well — a real database such as SQLite would be better — but for an assignment with at most a few dozen entries, it keeps the code simple and easy to read. The v1 suffix in the key name is something I added on purpose so that, if I ever change the data format, I can use a v2 key without breaking older devices.'
    ),
    body(
      'The same file also exports a formatAmount helper which takes a number and a currency code and returns a properly formatted string such as 145.50 TL. Centralising the formatting in one place means that if I want to change how amounts are displayed, I only need to edit one function.'
    ),
    h2('5.5 Home Screen'),
    body(
      'The Home screen reads the totals from the context and renders them inside a big indigo card at the top. The balance is displayed in a large bold font, and below it two pill-shaped chips show income and expense separately. Below the card there is a black Add Transaction button that navigates to the modal Add screen. The rest of the screen is a list of the most recent transactions, each rendered with a coloured icon box (using the first letter of the category name as the icon), the note text, the relative date and the amount with a + or - prefix.'
    ),
    body(
      'I added a small but useful interaction on the list rows: long-pressing a transaction asks the user for confirmation and then deletes it. On a phone the confirmation appears as a native Alert.alert dialog, but on the web build the Alert API does nothing. To keep the feature working everywhere I added a simple Platform.OS === web check that falls back to the browser\'s window.confirm. This was a small but important lesson — cross-platform code often needs platform-specific branches in a few places.'
    ),
    h2('5.6 Add Transaction Screen'),
    body(
      'The Add Transaction screen is a controlled form. Each input — type toggle, amount, category, note — is bound to a useState variable, and the Save button validates the amount, builds a transaction object with a unique id and the current ISO date, and calls the addEntry action from the context. The context updates the in-memory array AND writes it back to AsyncStorage in one step, so the data is automatically persisted.'
    ),
    body(
      'Designing the category picker turned out to be more interesting than I expected. The natural categories for an expense (food, transport, shopping, bills, fun, health, other) do not really make sense for an income — you would not categorise your salary as shopping. So when the user toggles the type to Income, I hide the expense categories and only show the relevant ones. The category state is also automatically set to salary when the user saves an income entry, regardless of what was selected before. This way the data stays clean and the statistics page can still group entries correctly.'
    ),
    h2('5.7 Statistics Screen'),
    body(
      'The Statistics screen does not use any external charting library. I wrote both visualisations from scratch with plain View components and dynamic styles, which forced me to actually think about the maths behind the charts.'
    ),
    body(
      'For the bar chart I build an array of the last six months and walk through every expense entry, bucketing it into the right month using a simple year-month key. Once I have the totals per month, I find the maximum value and use it to scale every bar to a fixed maximum height of 110 pixels. Each bar is just a plain View with a dynamic height style — there is no canvas drawing involved at all.'
    ),
    body(
      'For the category breakdown I use a similar approach: I sum each category, calculate its share of the total, and render a horizontal track with a coloured fill set to the share percentage. Below the chart there is a small Quick Stats card that shows the total number of entries, the average expense amount and the top spending category, computed once with useMemo so the calculation does not run on every render.'
    ),
    h2('5.8 Settings Screen and Theme File'),
    body(
      'The Settings screen lets the user pick a display currency. The selected currency code is saved through the context and persisted to AsyncStorage with its own key, so the choice survives app restarts. Below the currency selector there is an About card and a Data card with a destructive Clear All Transactions button that uses the same platform-aware confirm helper.'
    ),
    body(
      'The file src/theme/colors.js is a tiny but very important file. It exports a colors object with the whole palette and an array of categories where each category has an id, a label, an accent colour and a single-letter icon used in the icon boxes. Every screen reads from this file instead of hard-coding hex values, which means I can re-skin the entire app by changing one file.'
    ),
  ])
);

// ============ FIGURES PAGE ============
docChildren.push(
  new Paragraph({ children: [new PageBreak()] }),
  new Paragraph({
    spacing: { before: 0, after: 60 },
    children: [
      new TextRun({
        text: 'APPLICATION SCREENS',
        font: HEAD,
        size: 28,
        bold: true,
        color: ACCENT_DARK,
        characterSpacing: 80,
      }),
    ],
  }),
  new Paragraph({
    spacing: { before: 0, after: 360 },
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 12, color: ACCENT, space: 4 },
    },
    children: [new TextRun({ text: '', size: 8 })],
  }),
  figureGrid([
    [
      { file: '01-home-empty.png', caption: 'Fig. 1  Home — empty state' },
      { file: '02-home-with-data.png', caption: 'Fig. 2  Home — populated' },
    ],
    [
      { file: '04-add-empty.png', caption: 'Fig. 3  Add Transaction form' },
      { file: '05-add-typed.png', caption: 'Fig. 4  Amount typed in' },
    ],
    [
      { file: '07-stats-top.png', caption: 'Fig. 5  Statistics — chart and breakdown' },
      { file: '09-settings.png', caption: 'Fig. 6  Settings — currency and data' },
    ],
  ]),
  new Paragraph({ children: [new PageBreak()] })
);

// ============ 6. FINAL VERSION ============
docChildren.push(
  ...sectionWrap(h1(6, 'Final Version'), [
    body(
      'The finished application has four working screens, persistent local storage, multi-currency display, both an empty state and a populated state, and a clean indigo design language that I am genuinely happy with. Long-press to delete works on every platform thanks to the platform-aware confirm helper. The Statistics screen updates immediately after every new transaction is saved, and the bottom tab navigation stays smooth even with several months of data.'
    ),
    body(
      'The application boots in well under a second on the web build and the same code base produces a real Android APK with npx expo run:android. All transactions are kept on the device — there is no account, no server and no tracking — which I consider a feature rather than a limitation for a personal finance app.'
    ),
  ])
);

// ============ 7. CHALLENGES AND SOLUTIONS ============
docChildren.push(
  ...sectionWrap(h1(7, 'Challenges and Solutions'), [
    h2('7.1 Cross-platform Confirmation Dialogs'),
    body(
      'The first real problem I hit was that the React Native Alert.alert API does absolutely nothing on the web. The first time I tried to delete a transaction in the browser, the dialog never appeared and the entry was never removed. After reading the React Native documentation I discovered the Platform module, which lets you check the current platform at runtime. My fix was to wrap the dialog logic in a small helper that uses Alert.alert on iOS and Android but falls back to the standard browser window.confirm when Platform.OS is web. This pattern is now used in two places — when deleting a single transaction and when clearing the entire history.'
    ),
    h2('7.2 Hot Module Reload Disrupting Screenshots'),
    body(
      'When I tried to capture screenshots from the running development server, the page kept blinking because the Metro bundler was rebuilding modules in the background and triggering hot reloads. Some of the screenshots came out blank or half-rendered. The solution was to build a proper static export of the web version with npx expo export --platform web, then serve the resulting dist folder with a simple static file server. The static build has no Metro and no hot reload, so the page stays perfectly still and the screenshots come out clean every time. This was a useful detour because I learned the difference between a dev server and a production build, which I had only seen in theory before.'
    ),
    h2('7.3 Designing a Dual-type Category System'),
    body(
      'A subtle design problem was how to share the category system between expenses and income. My first version showed every category for both types, but a shopping income made no sense and visually polluted the form. After thinking about it I changed the picker so that selecting Income hides the expense-only categories and forces the saved category to salary. This was a small change in code but it made the form much cleaner and the statistics chart much more honest.'
    ),
    h2('7.4 Avoiding Re-render Storms'),
    body(
      'Once I started adding more transactions I noticed that scrolling the Home list felt slightly slow on the web build. The cause was that every action in the context was re-creating new function references on each render, which made every child component think it had to re-render too. I fixed this by wrapping the addEntry, removeEntry, clearAll and updateSettings functions with useCallback and memoising the totals object. The performance difference was clearly visible in the developer tools, and it taught me concretely why the React documentation insists on stable references for context values.'
    ),
  ])
);

// ============ 8. CONCLUSION ============
docChildren.push(
  ...sectionWrap(h1(8, 'Conclusion'), [
    body(
      'Building My Wallet was my first real mobile application and a very satisfying learning experience. By the end of the project I was no longer just typing JSX and hoping for the best — I was thinking about navigation patterns, persistent storage, cross-platform differences, render performance and visual hierarchy at the same time. I also have a much better appreciation for how much heavy lifting frameworks like Expo do for the developer.'
    ),
    body(
      'If I had more time, the next features I would add are a search bar on the Home screen, a date filter on the Statistics screen, a CSV export of all transactions and an optional cloud sync using a free Firebase project. But even in its current form, the application solves a real problem in my own life and reflects everything I learned during the course.'
    ),
  ])
);

// ============ 9. GITHUB INFORMATION ============
docChildren.push(
  ...sectionWrap(h1(9, 'GitHub Information'), [
    body(
      'The complete source code of the application, including all screens, the context provider, the storage layer, the theme file and the screenshots used in this report, is available on GitHub at the address below.'
    ),
    placeholder('GITHUB USERNAME', GH_USER),
    placeholder('REPOSITORY URL', GH_REPO),
    blank(240),
    new Paragraph({
      spacing: { before: 240, after: 80 },
      border: {
        top: { style: BorderStyle.SINGLE, size: 6, color: ACCENT, space: 4 },
      },
      children: [
        new TextRun({
          text: 'I declare that this report and the accompanying source code are my own original work.',
          font: BODY,
          size: 20,
          italics: true,
          color: ACCENT_DARK,
        }),
      ],
    }),
    blank(120),
    placeholder('DATE'),
    placeholder('SIGNATURE'),
  ])
);

// ============ DOCUMENT ============
const doc = new Document({
  creator: 'Student',
  title: 'My Wallet — Mobile App Project Report',
  description: 'Altinbas University - Mobile App Project Report',
  styles: {
    default: { document: { run: { font: BODY, size: 22 } } },
    paragraphStyles: [
      {
        id: 'Heading1',
        name: 'Heading 1',
        basedOn: 'Normal',
        next: 'Normal',
        quickFormat: true,
        run: { size: 28, bold: true, font: HEAD, color: ACCENT_DARK },
        paragraph: { spacing: { before: 360, after: 180 }, outlineLevel: 0 },
      },
      {
        id: 'Heading2',
        name: 'Heading 2',
        basedOn: 'Normal',
        next: 'Normal',
        quickFormat: true,
        run: { size: 22, bold: true, font: HEAD, color: ACCENT },
        paragraph: { spacing: { before: 220, after: 100 }, outlineLevel: 1 },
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
            text: '–',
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
          margin: { top: 1300, right: 1440, bottom: 1300, left: 1440 },
        },
      },
      headers: {
        default: new Header({
          children: [
            new Paragraph({
              alignment: AlignmentType.LEFT,
              spacing: { before: 0, after: 60 },
              tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
              children: [
                new TextRun({
                  text: 'MY WALLET',
                  font: HEAD,
                  size: 16,
                  bold: true,
                  color: ACCENT,
                  characterSpacing: 80,
                }),
                new TextRun({
                  text: '\tMobile App Project Report',
                  font: BODY,
                  size: 16,
                  italics: true,
                  color: MUTED,
                }),
              ],
            }),
            new Paragraph({
              spacing: { before: 0, after: 0 },
              border: {
                bottom: { style: BorderStyle.SINGLE, size: 6, color: ACCENT, space: 1 },
              },
              children: [new TextRun({ text: '', size: 8 })],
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
                new TextRun({ text: '— ', font: BODY, size: 18, color: MUTED }),
                new TextRun({ children: [PageNumber.CURRENT], font: BODY, size: 18, color: ACCENT_DARK, bold: true }),
                new TextRun({ text: ' —', font: BODY, size: 18, color: MUTED }),
              ],
            }),
          ],
        }),
      },
      children: docChildren,
    },
  ],
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync(OUT_REPO, buf);
  fs.writeFileSync(OUT_DESKTOP, buf);
  console.log('Wrote', OUT_REPO);
  console.log('Wrote', OUT_DESKTOP);
  console.log('Size:', buf.length, 'bytes');
});
