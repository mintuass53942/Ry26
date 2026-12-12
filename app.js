(() => {
  'use strict';

  const STORAGE_KEY = 'raygarh_kirtan_2026_entries_v1';
  const PREFS_KEY = 'raygarh_kirtan_2026_prefs_v1';

  const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  const BN_MONTHS = [
    'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
    'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'
  ];
  const EN_MONTHS = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];
  const BN_DAYS = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
  const EN_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const CATEGORIES = {
    income: [
      { id: 'inc_member', bn: 'রায়গড় সনাতনী সংঘের সদস্যদের প্রণামী', en: "Raygarh Sangha Members' Pronami" },
      { id: 'inc_raygarh', bn: 'রায়গড় গ্রামবাসীর প্রণামী', en: "Raygarh Village Residents' Pronami" },
      { id: 'inc_other_villages', bn: 'বিভিন্ন গ্রামের প্রণামী', en: "Other Villages' Pronami" },
      { id: 'inc_prasad', bn: 'প্রসাদ ও ভোগ অনুদান', en: 'Prasad & Bhog Donation' },
      { id: 'inc_box', bn: 'প্রণামী বাক্স ও অস্থায়ী স্টল', en: 'Donation Box & Stalls' },
      { id: 'inc_other', bn: 'অন্যান্য আয়', en: 'Other Income' }
    ],
    expense: [
      { id: 'exp_kirtan', bn: 'কীর্তনীয়া ও বাদ্যযন্ত্র দল', en: 'Kirtan Team & Musicians' },
      { id: 'exp_pandal', bn: 'প্যান্ডেল, মঞ্চ ও আলোকসজ্জা', en: 'Pandal, Stage & Lighting' },
      { id: 'exp_sound', bn: 'সাউন্ড ও মাইক সিস্টেম', en: 'Sound & Mic System' },
      { id: 'exp_prasad', bn: 'মহাপ্রসাদ ও ভোগ সামগ্রী', en: 'Mahaprasad & Bhog Items' },
      { id: 'exp_puja', bn: 'পূজা ও মঙ্গলঘট সামগ্রী', en: 'Puja & Ritual Items' },
      { id: 'exp_print', bn: 'প্রচার, ব্যানার ও ছাপা', en: 'Publicity, Banner & Print' },
      { id: 'exp_transport', bn: 'পরিবহন ও যাতায়াত', en: 'Transport & Conveyance' },
      { id: 'exp_security', bn: 'পরিচ্ছন্নতা ও নিরাপত্তা', en: 'Cleaning & Security' },
      { id: 'exp_other', bn: 'বিবিধ ব্যয়', en: 'Miscellaneous Expense' }
    ]
  };

  const I18N = {
    bn: {
      appTitle: 'রায়গড় সনাতনী সংঘ — কীর্তন ২০২৬ আয়-ব্যয় হিসাব',
      offlineReady: '১০০% অফলাইন প্রস্তুত',
      todayLabel: 'আজকের তারিখ',
      filterAll2026: 'সকল ২০২৬',
      filterToday: 'আজ',
      filterCustom: 'নির্দিষ্ট তারিখ',
      totalIncome: 'মোট আয়',
      totalExpense: 'মোট ব্যয়',
      netBalance: 'বর্তমান স্থিতি',
      txCountLabel: 'মোট লেনদেন',
      surplusText: 'উদ্বৃত্ত তহবিল',
      deficitText: 'ঘাটতি হিসাব',
      entriesSub: 'টি লিপিবদ্ধ হিসাব',
      addIncome: '+ নতুন আয়',
      addExpense: '+ নতুন ব্যয়',
      ratioTitle: 'আয় বনাম ব্যয়ের অনুপাত',
      recentTitle: 'সাম্প্রতিক লেনদেন',
      seeAll: 'সকল হিসাব দেখুন →',
      navHome: 'হোম',
      navLedger: 'হিসাব খাতা',
      navReport: 'প্রতিবেদন',
      searchPlaceholder: 'নাম, খাত বা ধরন দিয়ে অনুসন্ধান করুন...',
      allTypes: 'সকল ধরন',
      incomeOnly: 'কেবল আয়',
      expenseOnly: 'কেবল ব্যয়',
      allCategories: 'সকল খাত',
      noEntries: 'নির্বাচিত অনুসন্ধানে কোনো হিসাব পাওয়া যায়নি।',
      editBtn: 'সম্পাদনা',
      deleteBtn: 'মুছুন',
      modalAddTitle: 'নতুন হিসাব লিপিবদ্ধ করুন',
      modalEditTitle: 'হিসাব সম্পাদনা করুন',
      typeIncome: 'আয় (+)',
      typeExpense: 'ব্যয় (−)',
      lblDate: 'তারিখ',
      lblCategorySelect: 'খাত নির্বাচন / লিখুন',
      categorySelectPlaceholder: 'খাত লিখুন বা তালিকা থেকে বাছুন',
      lblPersonName: 'ব্যক্তির নাম',
      personPlaceholder: 'যেমন: মিন্টু দেবনাথ',
      lblExpenseType: 'খাতের ধরন',
      expenseTypePlaceholder: 'যেমন: মূল মঞ্চ ও লাইট ভাড়া',
      lblAmount: 'টাকার পরিমাণ (৳)',
      saveBtn: 'হিসাব সংরক্ষণ করুন',
      reportTitle: '২০২৬ কীর্তন চূড়ান্ত আর্থিক প্রতিবেদন',
      catIncomeTitle: 'খাতভিত্তিক আয় বিশ্লেষণ',
      catExpenseTitle: 'খাতভিত্তিক ব্যয় বিশ্লেষণ',
      whatsappToolsTitle: 'হোয়াটসঅ্যাপ প্রতিবেদন',
      btnCopyWhatsapp: '📋 হোয়াটসঅ্যাপ প্রতিবেদন কপি করুন',
      btnPdfReport: '📄 PDF সেভ / প্রিন্ট',
      toastCopied: 'হোয়াটসঅ্যাপ প্রতিবেদন কপি হয়েছে!',
      confirmDeleteTitle: 'নিশ্চিতকরণ সতর্কবার্তা',
      confirmDeleteMsg: 'আপনি কি নিশ্চিতভাবে এই হিসাবটি স্থায়ীভাবে মুছে ফেলতে চান?',
      btnCancel: 'বাতিল',
      btnConfirm: 'হ্যাঁ, মুছে ফেলুন',
      toastSaved: 'হিসাব সফলভাবে সংরক্ষিত হয়েছে।',
      toastUpdated: 'হিসাব হালনাগাদ করা হয়েছে।',
      toastDeleted: 'লেনদেনটি মুছে ফেলা হয়েছে।',
      toastInvalidIncome: 'অনুগ্রহ করে ব্যক্তির নাম এবং সঠিক টাকার পরিমাণ লিখুন।',
      toastInvalidExpense: 'অনুগ্রহ করে খাতের ধরন এবং সঠিক টাকার পরিমাণ লিখুন।',
      toastStorageErr: 'সতর্কবার্তা: ব্রাউজার স্টোরেজে সংরক্ষণ করতে সমস্যা হয়েছে।',
      installApp: 'অ্যাপ ইনস্টল'
    },
    en: {
      appTitle: 'Raygarh Sanatani Sangha — Kirtan 2026 Accounts',
      offlineReady: '100% Offline Ready',
      todayLabel: "Today's Date",
      filterAll2026: 'All 2026',
      filterToday: 'Today',
      filterCustom: 'Pick Date',
      totalIncome: 'Total Income',
      totalExpense: 'Total Expense',
      netBalance: 'Net Balance',
      txCountLabel: 'Transactions',
      surplusText: 'Available Surplus',
      deficitText: 'Deficit Amount',
      entriesSub: 'recorded entries',
      addIncome: '+ Add Income',
      addExpense: '+ Add Expense',
      ratioTitle: 'Income vs. Expense Ratio',
      recentTitle: 'Recent Transactions',
      seeAll: 'View All →',
      navHome: 'Home',
      navLedger: 'Ledger',
      navReport: 'Reports',
      searchPlaceholder: 'Search by name, category or type...',
      allTypes: 'All Types',
      incomeOnly: 'Income Only',
      expenseOnly: 'Expense Only',
      allCategories: 'All Categories',
      noEntries: 'No transactions found for this filter.',
      editBtn: 'Edit',
      deleteBtn: 'Delete',
      modalAddTitle: 'Add New Entry',
      modalEditTitle: 'Edit Entry',
      typeIncome: 'Income (+)',
      typeExpense: 'Expense (−)',
      lblDate: 'Date',
      lblCategorySelect: 'Select or Type Category',
      categorySelectPlaceholder: 'Type or choose a category',
      lblPersonName: "Person's Name",
      personPlaceholder: 'e.g., Mintu Debnath',
      lblExpenseType: 'Expense Type / Item',
      expenseTypePlaceholder: 'e.g., Main Stage & Lighting Rent',
      lblAmount: 'Amount (৳)',
      saveBtn: 'Save Entry',
      reportTitle: '2026 Kirtan Financial Summary Report',
      catIncomeTitle: 'Category-wise Income Breakdown',
      catExpenseTitle: 'Category-wise Expense Breakdown',
      whatsappToolsTitle: 'WhatsApp Report',
      btnCopyWhatsapp: '📋 Copy WhatsApp Report',
      btnPdfReport: '📄 Save PDF / Print',
      toastCopied: 'WhatsApp report copied!',
      confirmDeleteTitle: 'Confirmation Warning',
      confirmDeleteMsg: 'Are you sure you want to permanently delete this entry?',
      btnCancel: 'Cancel',
      btnConfirm: 'Yes, Delete',
      toastSaved: 'Entry saved successfully.',
      toastUpdated: 'Entry updated successfully.',
      toastDeleted: 'Entry deleted.',
      toastInvalidIncome: "Please enter the person's name and a valid amount.",
      toastInvalidExpense: 'Please enter the expense type and a valid amount.',
      toastStorageErr: 'Warning: Could not save to browser LocalStorage.',
      installApp: 'Install App'
    }
  };

  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function defaultSampleEntries() {
    const today = getTodayISO();
    return [
      { id: 'tx_1', type: 'income', date: today, category: 'inc_member', personName: 'শ্রী সুভাষ চন্দ্র রায় (নমুনা)', amount: 5000 },
      { id: 'tx_2', type: 'income', date: today, category: 'inc_raygarh', personName: 'শ্রীমতী অঞ্জলি দেবী (নমুনা)', amount: 3500 },
      { id: 'tx_3', type: 'income', date: today, category: 'inc_other_villages', personName: 'শ্রী রতন দাস (নমুনা)', amount: 4000 },
      { id: 'tx_4', type: 'expense', date: today, category: 'exp_pandal', expenseType: 'মঞ্চ ও প্যান্ডেল ভাড়া অগ্রিম (নমুনা)', amount: 4200 },
      { id: 'tx_5', type: 'expense', date: today, category: 'exp_sound', expenseType: 'মাইক ও সাউন্ড বুকিং (নমুনা)', amount: 1800 }
    ];
  }

  function readStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      showToast(I18N[state.lang].toastStorageErr);
      return false;
    }
  }

  const savedPrefs = readStorage(PREFS_KEY, { lang: 'bn', theme: 'light' });
  const savedEntries = readStorage(STORAGE_KEY, null);

  const state = {
    lang: savedPrefs.lang === 'en' ? 'en' : 'bn',
    theme: savedPrefs.theme === 'dark' ? 'dark' : 'light',
    activeTab: 'home',
    homeDateMode: 'all',
    waMode: 'all',
    homeCustomDate: getTodayISO(),
    entries: Array.isArray(savedEntries) ? savedEntries : defaultSampleEntries(),
    editingId: null,
    formType: 'income',
    confirmCallback: null,
    deferredPrompt: null
  };

  if (!Array.isArray(savedEntries)) {
    writeStorage(STORAGE_KEY, state.entries);
  }

  function toDigits(str) {
    const s = String(str);
    if (state.lang === 'en') return s;
    return s.replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
  }

  function formatMoney(num) {
    const n = Number(num) || 0;
    const formatted = Math.abs(n).toLocaleString('en-IN');
    const prefix = n < 0 ? '−৳' : '৳';
    return toDigits(prefix + formatted);
  }

  function formatDateDisplay(isoDate) {
    if (!isoDate) return '';
    const parts = isoDate.split('-');
    if (parts.length !== 3) return toDigits(isoDate);
    const y = Number(parts[0]);
    const m = Number(parts[1]) - 1;
    const d = Number(parts[2]);
    if (state.lang === 'bn') {
      return `${toDigits(d)} ${BN_MONTHS[m] || ''}, ${toDigits(y)}`;
    }
    return `${d} ${EN_MONTHS[m] || ''}, ${y}`;
  }

  function formatTodayBanner() {
    const now = new Date();
    const dayName = state.lang === 'bn' ? BN_DAYS[now.getDay()] : EN_DAYS[now.getDay()];
    return `${dayName}, ${formatDateDisplay(getTodayISO())}`;
  }

  function getCategoryLabel(type, catId) {
    const list = CATEGORIES[type] || [];
    const found = list.find((c) => c.id === catId);
    if (found) return state.lang === 'bn' ? found.bn : found.en;
    if (catId === 'inc_chanda') {
      return state.lang === 'bn' ? 'রায়গড় সনাতনী সংঘের সদস্যদের প্রণামী' : "Raygarh Sangha Members' Pronami";
    }
    return catId || '';
  }

  function getEntryDetailText(item) {
    if (item.type === 'income') {
      return item.personName || item.party || getCategoryLabel('income', item.category);
    }
    return item.expenseType || item.party || getCategoryLabel('expense', item.category);
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text == null ? '' : String(text);
    return div.innerHTML;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const btn = document.getElementById('themeToggleBtn');
    if (btn) btn.textContent = state.theme === 'dark' ? '☀️' : '🌙';
  }

  function applyLanguage() {
    const t = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.getElementById('headerTitle').textContent = t.appTitle;
    document.getElementById('offlineStatusText').textContent = t.offlineReady;
    document.getElementById('langBnBtn').classList.toggle('active', state.lang === 'bn');
    document.getElementById('langEnBtn').classList.toggle('active', state.lang === 'en');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) el.textContent = t[key];
    });

    const searchInput = document.getElementById('ledgerSearch');
    if (searchInput) searchInput.placeholder = t.searchPlaceholder;
    const catInput = document.getElementById('entryCategorySelect');
    if (catInput) catInput.placeholder = t.categorySelectPlaceholder;
    const personInput = document.getElementById('entryPersonName');
    if (personInput) personInput.placeholder = t.personPlaceholder;
    const expTypeInput = document.getElementById('entryExpenseType');
    if (expTypeInput) expTypeInput.placeholder = t.expenseTypePlaceholder;

    populateFilterCategories();
    renderAll();
  }

  function getHomeFilteredEntries() {
    if (state.homeDateMode === 'today') {
      const today = getTodayISO();
      return state.entries.filter((e) => e.date === today);
    }
    if (state.homeDateMode === 'custom' && state.homeCustomDate) {
      return state.entries.filter((e) => e.date === state.homeCustomDate);
    }
    return state.entries;
  }

  function renderTxItem(item) {
    const t = I18N[state.lang];
    const isInc = item.type === 'income';
    const sign = isInc ? '+' : '−';
    const catName = getCategoryLabel(item.type, item.category);
    const detailText = getEntryDetailText(item);

    return `
      <div class="tx-item ${isInc ? 'income' : 'expense'}">
        <div class="tx-left">
          <div class="tx-top-meta">
            <span class="tx-badge ${isInc ? 'income' : 'expense'}">${escapeHtml(catName)}</span>
            <span class="tx-date">${escapeHtml(formatDateDisplay(item.date))}</span>
          </div>
          <div class="tx-party">${escapeHtml(detailText)}</div>
        </div>
        <div class="tx-right">
          <div class="tx-amount ${isInc ? 'income' : 'expense'}">${sign}${escapeHtml(formatMoney(item.amount))}</div>
          <div class="tx-actions">
            <button type="button" class="mini-btn" data-edit-id="${escapeHtml(item.id)}">${escapeHtml(t.editBtn)}</button>
            <button type="button" class="mini-btn danger" data-del-id="${escapeHtml(item.id)}">${escapeHtml(t.deleteBtn)}</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderHome() {
    const t = I18N[state.lang];
    document.getElementById('todayDateValue').textContent = formatTodayBanner();

    document.getElementById('dateFilterAll').classList.toggle('active', state.homeDateMode === 'all');
    document.getElementById('dateFilterToday').classList.toggle('active', state.homeDateMode === 'today');
    document.getElementById('dateFilterCustom').classList.toggle('active', state.homeDateMode === 'custom');

    const dateInput = document.getElementById('homeCustomDateInput');
    dateInput.style.display = state.homeDateMode === 'custom' ? 'inline-block' : 'none';
    dateInput.value = state.homeCustomDate;

    const list = getHomeFilteredEntries();
    let inc = 0;
    let exp = 0;
    list.forEach((e) => {
      if (e.type === 'income') inc += Number(e.amount) || 0;
      else exp += Number(e.amount) || 0;
    });
    const bal = inc - exp;

    document.getElementById('homeIncomeVal').textContent = formatMoney(inc);
    document.getElementById('homeExpenseVal').textContent = formatMoney(exp);
    document.getElementById('homeBalanceVal').textContent = formatMoney(bal);
    document.getElementById('homeBalanceSub').textContent = bal >= 0 ? t.surplusText : t.deficitText;
    document.getElementById('homeCountVal').textContent = toDigits(list.length);

    const totalVol = inc + exp;
    const incPct = totalVol > 0 ? Math.round((inc / totalVol) * 100) : 50;
    const expPct = totalVol > 0 ? 100 - incPct : 50;
    document.getElementById('ratioIncomeBar').style.width = `${incPct}%`;
    document.getElementById('ratioExpenseBar').style.width = `${expPct}%`;
    document.getElementById('ratioIncomeLabel').textContent = `${t.totalIncome}: ${toDigits(incPct)}%`;
    document.getElementById('ratioExpenseLabel').textContent = `${t.totalExpense}: ${toDigits(expPct)}%`;

    const recent = [...list].sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 5);
    const recentContainer = document.getElementById('homeRecentList');
    if (recent.length === 0) {
      recentContainer.innerHTML = `<div class="empty-state">${escapeHtml(t.noEntries)}</div>`;
    } else {
      recentContainer.innerHTML = recent.map(renderTxItem).join('');
    }
  }

  function populateFilterCategories() {
    const t = I18N[state.lang];
    const sel = document.getElementById('ledgerCatFilter');
    const typeSel = document.getElementById('ledgerTypeFilter');
    if (!sel) return;
    const prev = sel.value;
    const activeType = typeSel ? typeSel.value : 'all';
    const labelSet = new Set();
    state.entries.forEach((e) => {
      if (activeType === 'all' || e.type === activeType) {
        labelSet.add(getCategoryLabel(e.type, e.category));
      }
    });

    sel.innerHTML = `<option value="all">${escapeHtml(t.allCategories)}</option>` +
      Array.from(labelSet).map((label) => `<option value="${escapeHtml(label)}">${escapeHtml(label)}</option>`).join('');
    if (prev && [...sel.options].some((o) => o.value === prev)) sel.value = prev;
  }

  function renderLedger() {
    const t = I18N[state.lang];
    const q = (document.getElementById('ledgerSearch').value || '').trim().toLowerCase();
    const typeF = document.getElementById('ledgerTypeFilter').value;
    const catF = document.getElementById('ledgerCatFilter').value;

    const filtered = state.entries.filter((e) => {
      if (typeF !== 'all' && e.type !== typeF) return false;
      if (catF !== 'all' && getCategoryLabel(e.type, e.category) !== catF) return false;
      if (q) {
        const hay = `${getEntryDetailText(e)} ${getCategoryLabel(e.type, e.category)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => (b.date || '').localeCompare(a.date || ''));

    const container = document.getElementById('ledgerList');
    if (filtered.length === 0) {
      container.innerHTML = `<div class="empty-state">${escapeHtml(t.noEntries)}</div>`;
    } else {
      container.innerHTML = filtered.map(renderTxItem).join('');
    }
  }

  function renderCategoryBreakdown(type, containerId, color) {
    const t = I18N[state.lang];
    const items = state.entries.filter((e) => e.type === type);
    const total = items.reduce((s, e) => s + (Number(e.amount) || 0), 0);
    const container = document.getElementById(containerId);

    if (total === 0) {
      container.innerHTML = `<div class="empty-state">${escapeHtml(t.noEntries)}</div>`;
      return;
    }

    const map = {};
    items.forEach((e) => {
      map[e.category] = (map[e.category] || 0) + (Number(e.amount) || 0);
    });

    const rows = Object.entries(map).sort((a, b) => b[1] - a[1]);
    container.innerHTML = rows.map(([catId, val]) => {
      const pct = Math.round((val / total) * 100);
      return `
        <div class="cat-row">
          <div class="cat-row-head">
            <span>${escapeHtml(getCategoryLabel(type, catId))}</span>
            <span>${escapeHtml(formatMoney(val))} (${escapeHtml(toDigits(pct))}%)</span>
          </div>
          <div class="cat-bar-bg">
            <div class="cat-bar-fill" style="width:${pct}%;background:${color};"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  function buildWhatsappReport() {
    const today = getTodayISO();
    const list = state.waMode === 'today'
      ? state.entries.filter((e) => e.date === today)
      : state.entries;

    let inc = 0;
    let exp = 0;
    const incGroups = {};
    const expGroups = {};

    list.forEach((e) => {
      const amt = Number(e.amount) || 0;
      const cat = getCategoryLabel(e.type, e.category);
      const detail = getEntryDetailText(e);
      if (e.type === 'income') {
        inc += amt;
        if (!incGroups[cat]) incGroups[cat] = { total: 0, items: [] };
        incGroups[cat].total += amt;
        incGroups[cat].items.push({ detail, amt, date: e.date });
      } else {
        exp += amt;
        if (!expGroups[cat]) expGroups[cat] = { total: 0, items: [] };
        expGroups[cat].total += amt;
        expGroups[cat].items.push({ detail, amt, date: e.date });
      }
    });

    const bal = inc - exp;

    const formatGroups = (groups, emptyMsg) => {
      const entries = Object.entries(groups).sort((a, b) => b[1].total - a[1].total);
      if (!entries.length) return [emptyMsg];
      const lines = [];
      entries.forEach(([cat, data]) => {
        lines.push(`📌 *${cat}* — ${formatMoney(data.total)}`);
        data.items.forEach((it) => {
          lines.push(`   • ${it.detail}: ${formatMoney(it.amt)}`);
        });
      });
      return lines;
    };

    const scopeLabel = state.waMode === 'today'
      ? (state.lang === 'en' ? `Today: ${formatTodayBanner()}` : `আজকের হিসাব: ${formatTodayBanner()}`)
      : (state.lang === 'en' ? `Full 2026 (${formatTodayBanner()})` : `সকল ২০২৬ (${formatTodayBanner()})`);

    if (state.lang === 'en') {
      return [
        `*Raygarh Sanatani Sangha — Kirtan 2026*`,
        `*Detailed Income & Expense Report*`,
        `📅 ${scopeLabel}`,
        `──────────────────`,
        `📥 *INCOME DETAILS (Total: ${formatMoney(inc)})*`,
        ...formatGroups(incGroups, '• No income entries'),
        ``,
        `📤 *EXPENSE DETAILS (Total: ${formatMoney(exp)})*`,
        ...formatGroups(expGroups, '• No expense entries'),
        `──────────────────`,
        `💰 *Net Balance:* ${formatMoney(bal)}`
      ].join('\n');
    }

    return [
      `*রায়গড় সনাতনী সংঘ — কীর্তন ২০২৬*`,
      `*খাতভিত্তিক আয় ও ব্যয়ের বিস্তারিত প্রতিবেদন*`,
      `📅 ${scopeLabel}`,
      `──────────────────`,
      `📥 *আয়ের বিবরণ (মোট: ${formatMoney(inc)})*`,
      ...formatGroups(incGroups, '• কোনো আয়ের হিসাব নেই'),
      ``,
      `📤 *ব্যয়ের বিবরণ (মোট: ${formatMoney(exp)})*`,
      ...formatGroups(expGroups, '• কোনো ব্যয়ের হিসাব নেই'),
      `──────────────────`,
      `💰 *বর্তমান স্থিতি:* ${formatMoney(bal)}`
    ].join('\n');
  }

  function renderReports() {
    let inc = 0;
    let exp = 0;
    state.entries.forEach((e) => {
      if (e.type === 'income') inc += Number(e.amount) || 0;
      else exp += Number(e.amount) || 0;
    });
    document.getElementById('repIncome').textContent = formatMoney(inc);
    document.getElementById('repExpense').textContent = formatMoney(exp);
    document.getElementById('repBalance').textContent = formatMoney(inc - exp);

    renderCategoryBreakdown('income', 'reportIncomeCats', '#059669');
    renderCategoryBreakdown('expense', 'reportExpenseCats', '#e11d48');

    const waAllBtn = document.getElementById('waFilterAll');
    const waTodayBtn = document.getElementById('waFilterToday');
    if (waAllBtn) waAllBtn.classList.toggle('active', state.waMode === 'all');
    if (waTodayBtn) waTodayBtn.classList.toggle('active', state.waMode === 'today');

    const previewEl = document.getElementById('whatsappReportPreview');
    if (previewEl) {
      previewEl.textContent = buildWhatsappReport();
    }
  }

  function copyWhatsappReport() {
    const text = buildWhatsappReport();
    const onSuccess = () => showToast(I18N[state.lang].toastCopied);

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(onSuccess).catch(() => fallbackCopy(text, onSuccess));
    } else {
      fallbackCopy(text, onSuccess);
    }
  }

  function fallbackCopy(text, onSuccess) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      onSuccess();
    } catch (e) {}
    document.body.removeChild(ta);
  }

  function renderAll() {
    populateFilterCategories();
    renderHome();
    renderLedger();
    renderReports();
  }

  function switchTab(tab) {
    state.activeTab = tab;
    document.querySelectorAll('.view-section').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `view-${tab}`);
    });
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tab);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateModalFieldsForType(type, selectedCat = null) {
    const t = I18N[state.lang];
    const input = document.getElementById('entryCategorySelect');
    const dl = document.getElementById('categorySuggestions');
    const presets = (CATEGORIES[type] || []).map((c) => state.lang === 'bn' ? c.bn : c.en);
    const custom = state.entries
      .filter((e) => e.type === type)
      .map((e) => getCategoryLabel(type, e.category));
    const unique = Array.from(new Set([...presets, ...custom]));
    if (dl) {
      dl.innerHTML = unique.map((label) => `<option value="${escapeHtml(label)}"></option>`).join('');
    }
    const chipsWrap = document.getElementById('categoryChipsWrap');
    if (chipsWrap) {
      const currentVal = selectedCat ? getCategoryLabel(type, selectedCat) : input.value.trim();
      chipsWrap.innerHTML = unique.slice(0, 6).map((label) => {
        const isAct = currentVal === label ? 'active' : '';
        const expCls = type === 'expense' ? 'expense-chip' : '';
        return `<button type="button" class="cat-chip ${expCls} ${isAct}" data-chip-cat="${escapeHtml(label)}">${escapeHtml(label)}</button>`;
      }).join('');
    }
    if (selectedCat) {
      input.value = getCategoryLabel(type, selectedCat);
    } else if (!state.editingId) {
      input.value = '';
    }

    const incomeGroup = document.getElementById('incomePersonGroup');
    const expenseGroup = document.getElementById('expenseTypeGroup');
    const catInput = document.getElementById('entryCategorySelect');
    if (catInput) catInput.placeholder = t.categorySelectPlaceholder;
    const personInput = document.getElementById('entryPersonName');
    const expTypeInput = document.getElementById('entryExpenseType');

    if (type === 'income') {
      incomeGroup.style.display = 'block';
      expenseGroup.style.display = 'none';
      personInput.required = true;
      expTypeInput.required = false;
    } else {
      incomeGroup.style.display = 'none';
      expenseGroup.style.display = 'block';
      personInput.required = false;
      expTypeInput.required = true;
    }
  }

  function openEntryModal(type, editId = null) {
    const t = I18N[state.lang];
    state.editingId = editId;
    const modal = document.getElementById('entryModal');

    if (editId) {
      const existing = state.entries.find((e) => e.id === editId);
      if (!existing) return;
      state.formType = existing.type;
      document.getElementById('entryModalTitle').textContent = t.modalEditTitle;
      document.getElementById('entryDate').value = existing.date;
      document.getElementById('entryPersonName').value = existing.personName || existing.party || '';
      document.getElementById('entryExpenseType').value = existing.expenseType || existing.party || '';
      document.getElementById('entryAmount').value = existing.amount;
      updateModalFieldsForType(existing.type, existing.category);
    } else {
      state.formType = type;
      document.getElementById('entryModalTitle').textContent = t.modalAddTitle;
      document.getElementById('entryDate').value = getTodayISO();
      document.getElementById('entryPersonName').value = '';
      document.getElementById('entryExpenseType').value = '';
      document.getElementById('entryAmount').value = '';
      updateModalFieldsForType(type);
    }

    document.getElementById('typeBtnIncome').classList.toggle('active', state.formType === 'income');
    document.getElementById('typeBtnExpense').classList.toggle('active', state.formType === 'expense');
    modal.classList.add('open');
  }

  function closeEntryModal() {
    document.getElementById('entryModal').classList.remove('open');
    state.editingId = null;
  }

  function openConfirmModal(msg, onConfirm) {
    document.getElementById('confirmMessage').textContent = msg;
    state.confirmCallback = onConfirm;
    document.getElementById('confirmModal').classList.add('open');
  }

  function closeConfirmModal() {
    document.getElementById('confirmModal').classList.remove('open');
    state.confirmCallback = null;
  }

  function bindEvents() {
    document.getElementById('langBnBtn').addEventListener('click', () => {
      state.lang = 'bn';
      writeStorage(PREFS_KEY, { lang: state.lang, theme: state.theme });
      applyLanguage();
    });
    document.getElementById('langEnBtn').addEventListener('click', () => {
      state.lang = 'en';
      writeStorage(PREFS_KEY, { lang: state.lang, theme: state.theme });
      applyLanguage();
    });

    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      writeStorage(PREFS_KEY, { lang: state.lang, theme: state.theme });
      applyTheme();
    });

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
    });
    document.getElementById('seeAllBtn').addEventListener('click', () => switchTab('ledger'));

    document.getElementById('dateFilterAll').addEventListener('click', () => {
      state.homeDateMode = 'all';
      renderHome();
    });
    document.getElementById('dateFilterToday').addEventListener('click', () => {
      state.homeDateMode = 'today';
      renderHome();
    });
    document.getElementById('dateFilterCustom').addEventListener('click', () => {
      state.homeDateMode = 'custom';
      renderHome();
    });
    document.getElementById('homeCustomDateInput').addEventListener('change', (e) => {
      state.homeCustomDate = e.target.value || getTodayISO();
      renderHome();
    });

    document.getElementById('quickAddIncome').addEventListener('click', () => openEntryModal('income'));
    document.getElementById('quickAddExpense').addEventListener('click', () => openEntryModal('expense'));

    document.getElementById('typeBtnIncome').addEventListener('click', () => {
      state.formType = 'income';
      document.getElementById('typeBtnIncome').classList.add('active');
      document.getElementById('typeBtnExpense').classList.remove('active');
      updateModalFieldsForType('income');
    });
    document.getElementById('typeBtnExpense').addEventListener('click', () => {
      state.formType = 'expense';
      document.getElementById('typeBtnExpense').classList.add('active');
      document.getElementById('typeBtnIncome').classList.remove('active');
      updateModalFieldsForType('expense');
    });

    document.getElementById('closeEntryModalBtn').addEventListener('click', closeEntryModal);
    document.getElementById('entryModal').addEventListener('click', (e) => {
      if (e.target.id === 'entryModal') closeEntryModal();
    });

    document.getElementById('entryForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const t = I18N[state.lang];
      const date = document.getElementById('entryDate').value || getTodayISO();
      const category = document.getElementById('entryCategorySelect').value.trim();
      const personName = document.getElementById('entryPersonName').value.trim();
      const expenseType = document.getElementById('entryExpenseType').value.trim();
      const amount = Number(document.getElementById('entryAmount').value);

      if (state.formType === 'income' && (!personName || !Number.isFinite(amount) || amount <= 0)) {
        showToast(t.toastInvalidIncome);
        return;
      }
      if (state.formType === 'expense' && (!expenseType || !Number.isFinite(amount) || amount <= 0)) {
        showToast(t.toastInvalidExpense);
        return;
      }

      const payload = {
        type: state.formType,
        date,
        category,
        personName: state.formType === 'income' ? personName : '',
        expenseType: state.formType === 'expense' ? expenseType : '',
        amount
      };

      if (state.editingId) {
        state.entries = state.entries.map((item) =>
          item.id === state.editingId ? { ...item, ...payload } : item
        );
        writeStorage(STORAGE_KEY, state.entries);
        closeEntryModal();
        renderAll();
        showToast(t.toastUpdated);
      } else {
        const newEntry = {
          id: 'tx_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
          ...payload
        };
        state.entries.unshift(newEntry);
        writeStorage(STORAGE_KEY, state.entries);
        closeEntryModal();
        renderAll();
        showToast(t.toastSaved);
      }
    });

    document.addEventListener('click', (e) => {
      const editBtn = e.target.closest('[data-edit-id]');
      if (editBtn) {
        openEntryModal('income', editBtn.getAttribute('data-edit-id'));
        return;
      }
      const delBtn = e.target.closest('[data-del-id]');
      if (delBtn) {
        const id = delBtn.getAttribute('data-del-id');
        openConfirmModal(I18N[state.lang].confirmDeleteMsg, () => {
          state.entries = state.entries.filter((item) => item.id !== id);
          writeStorage(STORAGE_KEY, state.entries);
          renderAll();
          showToast(I18N[state.lang].toastDeleted);
        });
      }
    });

    document.getElementById('confirmCancelBtn').addEventListener('click', closeConfirmModal);
    document.getElementById('confirmOkBtn').addEventListener('click', () => {
      const cb = state.confirmCallback;
      closeConfirmModal();
      if (typeof cb === 'function') cb();
    });

    document.getElementById('ledgerSearch').addEventListener('input', renderLedger);
    document.getElementById('ledgerTypeFilter').addEventListener('change', () => {
      populateFilterCategories();
      renderLedger();
    });
    document.getElementById('ledgerCatFilter').addEventListener('change', renderLedger);

    document.getElementById('waFilterAll').addEventListener('click', () => {
      state.waMode = 'all';
      renderReports();
    });
    document.getElementById('waFilterToday').addEventListener('click', () => {
      state.waMode = 'today';
      renderReports();
    });
    document.getElementById('copyWhatsappBtn').addEventListener('click', copyWhatsappReport);
    document.getElementById('pdfReportBtn').addEventListener('click', () => window.print());

    document.getElementById('categoryChipsWrap').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-chip-cat]');
      if (!chip) return;
      const val = chip.getAttribute('data-chip-cat');
      document.getElementById('entryCategorySelect').value = val;
      document.querySelectorAll('#categoryChipsWrap .cat-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
    });

    document.getElementById('numpadGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-numpad]');
      if (!btn) return;
      const key = btn.getAttribute('data-numpad');
      const amtInput = document.getElementById('entryAmount');
      let cur = String(amtInput.value || '');
      if (key === 'back') {
        amtInput.value = cur.slice(0, -1);
      } else {
        if (cur === '0') cur = '';
        amtInput.value = cur + key;
      }
    });

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      state.deferredPrompt = e;
      const installBtn = document.getElementById('installPwaBtn');
      if (installBtn) installBtn.style.display = 'inline-flex';
    });

    const installBtn = document.getElementById('installPwaBtn');
    if (installBtn) {
      installBtn.addEventListener('click', async () => {
        if (!state.deferredPrompt) return;
        state.deferredPrompt.prompt();
        await state.deferredPrompt.userChoice;
        state.deferredPrompt = null;
        installBtn.style.display = 'none';
      });
    }
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('./service-worker.js').catch(() => {});
    }
  }

  applyTheme();
  bindEvents();
  applyLanguage();
  registerServiceWorker();
})();
