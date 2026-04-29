const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '..', 'screenshots');
const BASE = 'http://localhost:8083';

const seedData = () => {
  const now = new Date();
  const daysAgo = (n) => new Date(now.getTime() - n * 86400000).toISOString();
  const monthsAgo = (n) => new Date(now.getFullYear(), now.getMonth() - n, 15).toISOString();
  const id = (i) => 'seed' + i;
  return [
    { id: id(1), type: 'income', amount: 18000, category: 'salary', note: 'Monthly salary', date: daysAgo(2) },
    { id: id(2), type: 'expense', amount: 145.5, category: 'food', note: 'Grocery shopping', date: daysAgo(0) },
    { id: id(3), type: 'expense', amount: 32, category: 'transport', note: 'Metro card top-up', date: daysAgo(0) },
    { id: id(4), type: 'expense', amount: 85, category: 'food', note: 'Lunch with friends', date: daysAgo(1) },
    { id: id(5), type: 'expense', amount: 1250, category: 'bills', note: 'Electricity + Internet', date: daysAgo(3) },
    { id: id(6), type: 'expense', amount: 420, category: 'shopping', note: 'New running shoes', date: daysAgo(5) },
    { id: id(7), type: 'expense', amount: 75, category: 'entertainment', note: 'Cinema ticket', date: daysAgo(6) },
    { id: id(8), type: 'expense', amount: 210, category: 'health', note: 'Pharmacy', date: daysAgo(8) },
    { id: id(9), type: 'expense', amount: 60, category: 'transport', note: 'Taxi to airport', date: daysAgo(11) },
    { id: id(10), type: 'expense', amount: 540, category: 'food', note: 'Restaurant dinner', date: daysAgo(14) },
    { id: id(11), type: 'expense', amount: 890, category: 'shopping', note: 'Winter jacket', date: monthsAgo(1) },
    { id: id(12), type: 'expense', amount: 1500, category: 'bills', note: 'Last month bills', date: monthsAgo(1) },
    { id: id(13), type: 'expense', amount: 2100, category: 'bills', note: 'Two months ago', date: monthsAgo(2) },
    { id: id(14), type: 'expense', amount: 1340, category: 'food', note: 'Groceries last month', date: monthsAgo(1) },
    { id: id(15), type: 'expense', amount: 980, category: 'shopping', note: 'Birthday gift', date: monthsAgo(3) },
  ];
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const findClickableByText = async (page, text) => {
  return await page.evaluateHandle((t) => {
    const all = document.querySelectorAll('div, button, span, [role="button"]');
    for (const el of all) {
      if ((el.innerText || '').trim() === t) {
        let cur = el;
        while (cur && !cur.onclick && !cur.matches('[role="button"]')) {
          if (cur.parentElement && cur.parentElement.querySelector('div')) cur = cur.parentElement;
          else break;
          if (cur === document.body) break;
        }
        return cur || el;
      }
    }
    return null;
  }, text);
};

const clickByText = async (page, text) => {
  await page.evaluate((t) => {
    const all = Array.from(document.querySelectorAll('*'));
    const target = all.find((el) => (el.innerText || '').trim() === t && el.children.length < 5);
    if (!target) throw new Error('Not found: ' + t);
    let clickable = target;
    for (let i = 0; i < 6 && clickable; i++) {
      const r = clickable.getBoundingClientRect();
      if (r.width > 30 && r.height > 30) break;
      clickable = clickable.parentElement;
    }
    clickable.click();
  }, text);
  await sleep(400);
};

(async () => {
  if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

  const browser = await puppeteer.launch({
    headless: 'new',
    defaultViewport: { width: 390, height: 844, deviceScaleFactor: 2 },
  });
  const page = await browser.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error') console.log('[browser]', msg.text());
  });

  console.log('1. Opening empty state...');
  await page.goto(BASE, { waitUntil: 'networkidle0' });
  await page.evaluate(() => {
    localStorage.removeItem('@expense_tracker_v1');
    localStorage.removeItem('@expense_tracker_settings_v1');
  });
  await page.reload({ waitUntil: 'networkidle0' });
  await sleep(800);
  await page.screenshot({ path: path.join(OUT, '01-home-empty.png') });
  console.log('   saved 01-home-empty.png');

  console.log('2. Seeding data...');
  await page.evaluate((data) => {
    localStorage.setItem('@expense_tracker_v1', JSON.stringify(data));
    localStorage.setItem('@expense_tracker_settings_v1', JSON.stringify({ currency: 'TRY' }));
  }, seedData());
  await page.reload({ waitUntil: 'networkidle0' });
  await sleep(800);
  await page.screenshot({ path: path.join(OUT, '02-home-with-data.png') });
  console.log('   saved 02-home-with-data.png');

  console.log('3. Capturing full home (scrolled)...');
  await page.screenshot({ path: path.join(OUT, '03-home-full.png'), fullPage: true });
  console.log('   saved 03-home-full.png');

  console.log('4. Add Transaction screen...');
  await clickByText(page, 'Add Transaction');
  await sleep(800);
  await page.screenshot({ path: path.join(OUT, '04-add-empty.png') });
  console.log('   saved 04-add-empty.png');

  console.log('5. Add Transaction with amount typed...');
  const amountInput = await page.$('input[inputmode="decimal"], input[type="text"]');
  if (amountInput) {
    await amountInput.type('250');
    await sleep(300);
    await page.screenshot({ path: path.join(OUT, '05-add-typed.png') });
    console.log('   saved 05-add-typed.png');
  }

  console.log('6. Income tab on Add screen...');
  await clickByText(page, 'Income');
  await sleep(400);
  await page.screenshot({ path: path.join(OUT, '06-add-income.png') });
  console.log('   saved 06-add-income.png');

  console.log('7. Going back to home...');
  await clickByText(page, 'Cancel');
  await sleep(800);

  console.log('8. Stats screen...');
  await clickByText(page, 'Stats');
  await sleep(800);
  await page.screenshot({ path: path.join(OUT, '07-stats-top.png') });
  await page.screenshot({ path: path.join(OUT, '08-stats-full.png'), fullPage: true });
  console.log('   saved 07-stats-top.png + 08-stats-full.png');

  console.log('9. Settings screen...');
  await clickByText(page, 'Settings');
  await sleep(800);
  await page.screenshot({ path: path.join(OUT, '09-settings.png') });
  await page.screenshot({ path: path.join(OUT, '10-settings-full.png'), fullPage: true });
  console.log('   saved 09-settings.png + 10-settings-full.png');

  await browser.close();
  console.log('\nDONE. Screenshots in ./screenshots');
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
