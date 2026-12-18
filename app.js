(() => {
  'use strict';

  const STORAGE_KEY = 'raygarh_kirtan_2026_entries_v1';
  const PREFS_KEY = 'raygarh_kirtan_2026_prefs_v1';
  const COUNTER_KEY = 'raygarh_kirtan_2026_counter_v1';
  const EXTRAS_KEY = 'raygarh_kirtan_2026_extras_v1';
  const DENOMS = [1000, 500, 200, 100, 50, 20, 10, 5, 2, 1];
  const COINS = [5, 2, 1];
  const INKIND_PRESETS = ['চাল', 'ডাল', 'সয়াবিন তেল', 'সরিষার তেল', 'চিনি', 'লবণ', 'আলু', 'ময়দা', 'সুজি', 'ঘি', 'দুধ', 'ফলমূল', 'মসলা'];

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
      { id: 'inc_raygarh', bn: 'রায়গড় গ্রামবাসী প্রণামী', en: "Raygarh Residents' Pronami" },
      { id: 'inc_wellwisher', bn: 'শুভাকাঙ্ক্ষীদের প্রণামী', en: "Well-Wishers' Pronami" },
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
      navCounter: 'টাকা গণনা',
      counterTotalLabel: 'গণনাকৃত মোট টাকা',
      counterNotesUnit: 'টি নোট',
      lblExpectedCash: 'হাতে থাকা স্থিতি (হিসাব)',
      lblCountedCash: 'গণনাকৃত মোট (নোট+কয়েন)',
      notesSectionTitle: '💵 কাগজের নোট',
      coinsSectionTitle: '🪙 কয়েন / খুচরা টাকা',
      counterReset: 'সব শূন্য (০) করুন',
      counterAddedLbl: 'যোগ:',
      counterSubLbl: 'বিয়োগ:',
      counterResetDone: 'টাকা গণনার হিসাব শূন্য (০) করা হয়েছে।',
      budgetTitle: 'বাজেট বনাম প্রকৃত ব্যয় সতর্কবার্তা',
      lblBudgetLimit: '২০২৬ মোট ব্যয় বাজেট (৳)',
      compareTitle: '২০২৫ বনাম ২০২৬ তুলনা',
      lblPrevIncome: '২০২৫ মোট আয় (৳)',
      lblPrevExpense: '২০২৫ মোট ব্যয় (৳)',
      memberDueTitle: 'সদস্যদের নির্ধারিত প্রণামী ও বকেয়া',
      lblMemberFixedSum: 'মোট নির্ধারিত',
      lblMemberPaidSum: 'মোট জমা (প্রদত্ত)',
      lblMemberDueSum: 'মোট বকেয়া',
      btnAddMember: '+ সদস্য যোগ করুন',
      memberFilterAll: 'সকল সদস্য',
      memberFilterDue: 'শুধু বকেয়া',
      btnCopyMemberDue: '📋 বকেয়া তালিকা কপি',
      toastMemberDueCopied: 'সদস্যদের বকেয়া তালিকা কপি হয়েছে!',
      purchaseTitle: 'পূজা ও ভোগের মালামাল বিক্রয় (প্রাপ্তি ও বকেয়া)',
      lblPurchaseFixedSum: 'মোট নির্ধারিত',
      lblPurchasePaidSum: 'প্রাপ্তি (আয়ে যুক্ত)',
      lblPurchaseDueSum: 'মোট বকেয়া',
      btnAddPurchase: '+ মালামাল যোগ করুন',
      btnCopyPurchaseWa: '📋 বকেয়া কপি',
      toastPurchaseCopied: 'পূজা ও ভোগ বিক্রয়ের তালিকা কপি হয়েছে!',
      dueBalanceTitle: 'বকেয়া টাকার স্থিতি',
      bankBalanceMini: '🏦 ব্যাংক ব্যালেন্স',
      shortcutCounter: '🧮 টাকা গণনা',
      shortcutInKind: '🌾 পণ্য দান',
      repTabInKind: '🌾 পণ্য দান',
      inKindOnly: 'কেবল পণ্য দান',
      typeInKind: 'পণ্য দান (🌾)',
      inKindTitle: 'পণ্য / দ্রব্য সামগ্রী দান (সংঘের আয়)',
      inKindSummaryTitle: '📦 পণ্যের সারাংশ (মোট পরিমাণ)',
      lblInKindCount: 'মোট এন্ট্রি',
      lblInKindUnique: 'বিভিন্ন পণ্য',
      lblInKindEstVal: 'আনুমানিক মূল্য',
      btnAddInKind: '+ পণ্য দান যোগ করুন',
      btnCopyInKindWa: '📋 তালিকা কপি',
      toastInKindCopied: 'পণ্য দানের তালিকা কপি হয়েছে!',
      lblInKindDonor: 'ব্যক্তি বা প্রতিষ্ঠানের নাম',
      lblInKindItem: 'পণ্যের নাম',
      lblInKindQty: 'পরিমাণ',
      lblInKindUnit: 'একক',
      lblInKindEstValOpt: 'আনুমানিক মূল্য ৳ (ঐচ্ছিক)',
      toastInvalidInKind: 'অনুগ্রহ করে দাতার নাম, পণ্যের নাম এবং সঠিক পরিমাণ লিখুন।',
      shortcutDues: '👥 সদস্য বকেয়া',
      shortcutWa: '📋 রিপোর্ট কপি',
      repTabOverview: '📊 সারসংক্ষেপ',
      repTabDues: '⏳ বকেয়া',
      repTabBank: '🏦 ব্যাংক',
      repTabExport: '📄 রিপোর্ট',
      bankTitle: 'ব্যাংক হিসাব (জমা ও উত্তোলন)',
      lblBankDepositSum: 'মোট জমা',
      lblBankWithdrawSum: 'মোট উত্তোলন',
      lblBankBalanceSum: 'ব্যাংক ব্যালেন্স',
      btnAddBankTx: '+ ব্যাংক হিসাব যোগ করুন',
      btnCopyBankWa: '📋 ব্যাংক রিপোর্ট কপি',
      toastBankCopied: 'ব্যাংক হিসাবের রিপোর্ট কপি হয়েছে!',
      emergencyTitle: 'ইমারজেন্সি ফান্ড (বাজেট ঘাটতি পূরণ)',
      btnAddEmergency: '+ ইমারজেন্সি ফান্ড যোগ করুন',
      expDueTitle: 'ব্যয়ের খাতভিত্তিক বকেয়া (বাকি হিসাব)',
      btnAddExpDue: '+ ব্যয়ের বকেয়া যোগ',
      btnCopyExpDue: '📋 ব্যয় বকেয়া কপি',
      toastExpDueCopied: 'ব্যয়ের বকেয়া তালিকা কপি হয়েছে!',
      lblBankOpening: 'ব্যাংকে নির্ধারিত / পূর্বের স্থিতি (৳)',
      btnBackupJson: 'ব্যাকআপ (JSON)',
      btnRestoreJson: 'রিস্টোর (JSON)',
      toastRestored: 'ব্যাকআপ থেকে ডেটা সফলভাবে পুনরুদ্ধার করা হয়েছে।',
      toastBadFile: 'দুঃখিত, ফাইলটি সঠিক JSON ব্যাকআপ নয়।',
      searchPlaceholder: 'নাম, খাত বা ধরন দিয়ে অনুসন্ধান করুন...',
      allTypes: 'সকল ধরন',
      incomeOnly: 'কেবল আয়',
      expenseOnly: 'কেবল ব্যয়',
      dueOnly: 'কেবল বকেয়া',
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
      lblVillageName: 'গ্রামের নাম (ঐচ্ছিক)',
      lblCollectorName: 'প্রণামী আদায়কারী (ঐচ্ছিক)',
      handlerTitle: '💵 ক্যাশ থেকে গ্রহণ ও ব্যয়ের হিসাব',
      btnCopyHandlerWa: '📋 কপি',
      handlerNote: 'ক্যাশিয়ারের কাছ থেকে নেওয়া টাকা ও তার ব্যয়ের বিবরণ দিলে বাকি টাকা দেবেন বা পাবেন তা দেখাবে।',
      btnAddHandlerAdv: '+ ক্যাশ থেকে গ্রহণ যোগ করুন',
      toastHandlerCopied: 'ক্যাশ গ্রহণ ও ব্যয়ের হিসাব কপি হয়েছে!',
      collectorPlaceholder: 'যেমন: শিপু / প্রভাস',
      villagePlaceholder: 'যেমন: রায়গড় / ভাদেশ্বর',
      personPlaceholder: 'যেমন: মিন্টু দেবনাথ',
      lblExpenseType: 'খাতের ধরন',
      lblSpentBy: 'কার মাধ্যমে ব্যয় (ঐচ্ছিক)',
      spentByPlaceholder: 'যেমন: শিপু / প্রভাস',
      expenseTypePlaceholder: 'যেমন: মূল মঞ্চ ও লাইট ভাড়া',
      lblAmount: 'টাকার পরিমাণ (৳)',
      saveBtn: 'হিসাব সংরক্ষণ করুন',
      reportTitle: '২০২৬ কীর্তন চূড়ান্ত আর্থিক প্রতিবেদন',
      catIncomeTitle: 'খাতভিত্তিক আয় বিশ্লেষণ',
      catExpenseTitle: 'খাতভিত্তিক ব্যয় বিশ্লেষণ',
      whatsappToolsTitle: 'হোয়াটসঅ্যাপ প্রতিবেদন',
      btnCopyWhatsapp: '📋 হোয়াটসঅ্যাপ প্রতিবেদন কপি করুন',
      btnPdfReport: '📄 PDF সেভ / প্রিন্ট',
      btnDownloadReport: '📥 রিপোর্ট ফাইল ডাউনলোড',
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
      sanghaModalTitle: 'সংঘ ও হিসাবের শিরোনাম পরিবর্তন',
      lblSanghaName: 'সংঘ / প্রতিষ্ঠানের নাম',
      lblEventTitle: 'অনুষ্ঠান / আয়-ব্যয় শিরোনাম',
      lblCashierName: 'ক্যাশিয়ারের নাম',
      lblCashierPhone: 'মোবাইল (ঐচ্ছিক)',
      lblAsstCashierName: 'সহকারী ক্যাশিয়ারের নাম',
      lblAsstCashierPhone: 'মোবাইল (ঐচ্ছিক)',
      btnSaveSangha: 'সংরক্ষণ করুন',
      toastSanghaSaved: 'সংঘের নাম হালনাগাদ করা হয়েছে।',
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
      navCounter: 'Cash Counter',
      counterTotalLabel: 'Counted Total',
      counterNotesUnit: 'notes',
      lblExpectedCash: 'Cash in Hand (Ledger)',
      lblCountedCash: 'Counted Total (Notes+Coins)',
      notesSectionTitle: '💵 Paper Notes',
      coinsSectionTitle: '🪙 Coins',
      counterReset: 'Reset All (0)',
      counterAddedLbl: 'Added:',
      counterSubLbl: 'Sub:',
      counterResetDone: 'Cash counter reset to zero.',
      budgetTitle: 'Budget vs. Actual Expense Alert',
      lblBudgetLimit: '2026 Total Expense Budget (৳)',
      compareTitle: '2025 vs. 2026 Comparison',
      lblPrevIncome: '2025 Total Income (৳)',
      lblPrevExpense: '2025 Total Expense (৳)',
      memberDueTitle: "Members' Fixed Pranami & Due",
      lblMemberFixedSum: 'Total Fixed',
      lblMemberPaidSum: 'Total Paid',
      lblMemberDueSum: 'Total Due',
      btnAddMember: '+ Add Member',
      memberFilterAll: 'All Members',
      memberFilterDue: 'Due Only',
      btnCopyMemberDue: '📋 Copy Due List',
      toastMemberDueCopied: 'Member due list copied!',
      purchaseTitle: 'Puja & Bhog Sale (Received vs. Due)',
      lblPurchaseFixedSum: 'Total Fixed',
      lblPurchasePaidSum: 'Received (In Income)',
      lblPurchaseDueSum: 'Total Due',
      btnAddPurchase: '+ Add Item',
      btnCopyPurchaseWa: '📋 Copy Due',
      toastPurchaseCopied: 'Puja & Bhog sale list copied!',
      dueBalanceTitle: 'Due Balance',
      bankBalanceMini: '🏦 Bank Balance',
      shortcutCounter: '🧮 Counter',
      shortcutInKind: '🌾 In-Kind Goods',
      repTabInKind: '🌾 Goods',
      inKindOnly: 'In-Kind Goods Only',
      typeInKind: 'Goods (🌾)',
      inKindTitle: 'In-Kind Goods Donations (Sangha Income)',
      inKindSummaryTitle: '📦 Goods Summary (Total Quantity)',
      lblInKindCount: 'Total Entries',
      lblInKindUnique: 'Unique Items',
      lblInKindEstVal: 'Est. Value',
      btnAddInKind: '+ Add Goods Donation',
      btnCopyInKindWa: '📋 Copy List',
      toastInKindCopied: 'In-kind goods list copied!',
      lblInKindDonor: 'Donor / Organization Name',
      lblInKindItem: 'Item Name',
      lblInKindQty: 'Quantity',
      lblInKindUnit: 'Unit',
      lblInKindEstValOpt: 'Estimated Value ৳ (Optional)',
      toastInvalidInKind: 'Please enter donor name, item name, and valid quantity.',
      shortcutDues: '👥 Member Dues',
      shortcutWa: '📋 Copy Report',
      repTabOverview: '📊 Summary',
      repTabDues: '⏳ Dues',
      repTabBank: '🏦 Bank',
      repTabExport: '📄 Report',
      bankTitle: 'Bank Account (Deposit & Withdrawal)',
      lblBankDepositSum: 'Total Deposit',
      lblBankWithdrawSum: 'Total Withdraw',
      lblBankBalanceSum: 'Bank Balance',
      btnAddBankTx: '+ Add Bank Entry',
      btnCopyBankWa: '📋 Copy Bank Report',
      toastBankCopied: 'Bank report copied!',
      emergencyTitle: 'Emergency Fund (Budget Shortfall)',
      btnAddEmergency: '+ Add Emergency Fund',
      expDueTitle: 'Expense Category Dues (Unpaid)',
      btnAddExpDue: '+ Add Expense Due',
      btnCopyExpDue: '📋 Copy Expense Dues',
      toastExpDueCopied: 'Expense dues list copied!',
      lblBankOpening: 'Bank Fixed / Opening Balance (৳)',
      btnBackupJson: 'Backup (JSON)',
      btnRestoreJson: 'Restore (JSON)',
      toastRestored: 'Backup restored successfully.',
      toastBadFile: 'Invalid JSON backup file.',
      searchPlaceholder: 'Search by name, category or type...',
      allTypes: 'All Types',
      incomeOnly: 'Income Only',
      expenseOnly: 'Expense Only',
      dueOnly: 'Due Only',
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
      lblVillageName: 'Village Name (Optional)',
      lblCollectorName: 'Collector Name (Optional)',
      handlerTitle: '💵 Cash Advance & Expense Accounts',
      btnCopyHandlerWa: '📋 Copy',
      handlerNote: 'Track cash taken from Cashier, its expense breakdown, and remaining amount to return or receive.',
      btnAddHandlerAdv: '+ Add Cash Advance',
      toastHandlerCopied: 'Collector & Spender summary copied!',
      collectorPlaceholder: 'e.g., Shipu / Prabhas',
      villagePlaceholder: 'e.g., Raygarh / Bhadeshwar',
      personPlaceholder: 'e.g., Mintu Debnath',
      lblExpenseType: 'Expense Type / Item',
      lblSpentBy: 'Spent Through (Optional)',
      spentByPlaceholder: 'e.g., Shipu / Prabhas',
      expenseTypePlaceholder: 'e.g., Main Stage & Lighting Rent',
      lblAmount: 'Amount (৳)',
      saveBtn: 'Save Entry',
      reportTitle: '2026 Kirtan Financial Summary Report',
      catIncomeTitle: 'Category-wise Income Breakdown',
      catExpenseTitle: 'Category-wise Expense Breakdown',
      whatsappToolsTitle: 'WhatsApp Report',
      btnCopyWhatsapp: '📋 Copy WhatsApp Report',
      btnPdfReport: '📄 Save PDF / Print',
      btnDownloadReport: '📥 Download Report File',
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
      sanghaModalTitle: 'Change Sangha & Title',
      lblSanghaName: 'Sangha / Organization Name',
      lblEventTitle: 'Event / Accounts Title',
      lblCashierName: 'Cashier Name',
      lblCashierPhone: 'Mobile (Optional)',
      lblAsstCashierName: 'Assistant Cashier Name',
      lblAsstCashierPhone: 'Mobile (Optional)',
      btnSaveSangha: 'Save Name',
      toastSanghaSaved: 'Sangha name updated.',
      installApp: 'Install App'
    }
  };

  const DEFAULT_MEMBERS_2026 = [
    {
        "id": "mb_1",
        "name": "কাজল কান্তি দাস",
        "fixed": 10000,
        "manualPaid": 10000,
        "paid": 10000
    },
    {
        "id": "mb_2",
        "name": "ঝলক পাল",
        "fixed": 17740,
        "manualPaid": 0,
        "paid": 0
    },
    {
        "id": "mb_3",
        "name": "অসিত শর্মা",
        "fixed": 0,
        "manualPaid": 0,
        "paid": 0
    },
    {
        "id": "mb_4",
        "name": "শ্যামল পাল",
        "fixed": 1000,
        "manualPaid": 0,
        "paid": 0
    },
    {
        "id": "mb_5",
        "name": "দিসু চন্দ্র নাথ",
        "fixed": 1000,
        "manualPaid": 1000,
        "paid": 1000
    },
    {
        "id": "mb_6",
        "name": "নিপেন গং",
        "fixed": 3500,
        "manualPaid": 3500,
        "paid": 3500
    },
    {
        "id": "mb_7",
        "name": "প্রসেনজিৎ কর",
        "fixed": 2000,
        "manualPaid": 0,
        "paid": 0
    },
    {
        "id": "mb_8",
        "name": "গৌরা রঞ্জন কর",
        "fixed": 20000,
        "manualPaid": 0,
        "paid": 0
    },
    {
        "id": "mb_9",
        "name": "সমর রঞ্জন কর",
        "fixed": 10000,
        "manualPaid": 0,
        "paid": 0
    },
    {
        "id": "mb_10",
        "name": "নির্মল কান্তি দে",
        "fixed": 10000,
        "manualPaid": 5000,
        "paid": 5000
    },
    {
        "id": "mb_11",
        "name": "প্রহল্লাদ দেবনাথ",
        "fixed": 500,
        "manualPaid": 500,
        "paid": 500
    },
    {
        "id": "mb_12",
        "name": "প্রভাস দেবনাথ",
        "fixed": 10000,
        "manualPaid": 10000,
        "paid": 10000
    },
    {
        "id": "mb_13",
        "name": "শংকর পাল",
        "fixed": 2500,
        "manualPaid": 2500,
        "paid": 2500
    },
    {
        "id": "mb_14",
        "name": "উৎপল পাল",
        "fixed": 12000,
        "manualPaid": 0,
        "paid": 0
    },
    {
        "id": "mb_15",
        "name": "নরেন্দ্র দেবনাথ",
        "fixed": 2000,
        "manualPaid": 2050,
        "paid": 2050
    },
    {
        "id": "mb_16",
        "name": "বীরেন্দ্র দেবনাথ",
        "fixed": 10000,
        "manualPaid": 10000,
        "paid": 10000
    },
    {
        "id": "mb_17",
        "name": "হীরা লাল মোহান্ত",
        "fixed": 8000,
        "manualPaid": 0,
        "paid": 0
    },
    {
        "id": "mb_18",
        "name": "প্রিতম শর্ম্মা",
        "fixed": 2000,
        "manualPaid": 2020,
        "paid": 2020
    },
    {
        "id": "mb_19",
        "name": "মহেশ দেবনাথ",
        "fixed": 2000,
        "manualPaid": 1500,
        "paid": 1500
    },
    {
        "id": "mb_20",
        "name": "মনোরঞ্জন দেবনাথ",
        "fixed": 10000,
        "manualPaid": 8000,
        "paid": 8000
    },
    {
        "id": "mb_21",
        "name": "মণিলাল শর্ম্মা",
        "fixed": 2000,
        "manualPaid": 2000,
        "paid": 2000
    },
    {
        "id": "mb_22",
        "name": "নগেন্দ্র দেবনাথ",
        "fixed": 2000,
        "manualPaid": 1500,
        "paid": 1500
    },
    {
        "id": "mb_23",
        "name": "মিহির লাল মোহান্ত",
        "fixed": 5000,
        "manualPaid": 2000,
        "paid": 2000
    }
];

  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function defaultSampleEntries() {
    return [
    {
        "id": "tx_1",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "কানাইঘাট, চতুল",
        "expenseType": "",
        "amount": 8023
    },
    {
        "id": "tx_2",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "মিহির রঞ্জন দাস",
        "expenseType": "",
        "amount": 2500
    },
    {
        "id": "tx_3",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "ধারাবহর,ডামপাল,আমুড়া,ঘোঘারকুল",
        "expenseType": "",
        "amount": 2950
    },
    {
        "id": "tx_4",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "জাফলং",
        "expenseType": "",
        "amount": 5213
    },
    {
        "id": "tx_5",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "গোলাপগঞ্জ",
        "expenseType": "",
        "amount": 7226
    },
    {
        "id": "tx_6",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "রাঙাডহর",
        "expenseType": "",
        "amount": 180
    },
    {
        "id": "tx_7",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "লক্ষণাবন্দ,পুরকায়স্থ বাজার",
        "expenseType": "",
        "amount": 1470
    },
    {
        "id": "tx_8",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "ঝিংগাবাড়ি",
        "expenseType": "",
        "amount": 4003
    },
    {
        "id": "tx_9",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "ডলিয়া,নালিয়া,বটেশ্বর, মেজরটিলা",
        "expenseType": "",
        "amount": 9870
    },
    {
        "id": "tx_10",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "সিলেট, গোটাটিকর ( প্রথম অংশ)",
        "expenseType": "",
        "amount": 2943
    },
    {
        "id": "tx_11",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "গোটাটিকর,আাচার্য্যপাড়া,মাছুদিঘীর পাড়",
        "expenseType": "",
        "amount": 2668
    },
    {
        "id": "tx_12",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "করেরপাড়া,কালিবাড়ি,ঝালোপাড়া",
        "expenseType": "",
        "amount": 3208
    },
    {
        "id": "tx_13",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "ভাদেশ্বর(নাথপাড়া),পুর্বভাগ",
        "expenseType": "",
        "amount": 2600
    },
    {
        "id": "tx_14",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "পাতন,শেখপুর",
        "expenseType": "",
        "amount": 3635
    },
    {
        "id": "tx_15",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "ঢাকাদক্ষিণ বাজার",
        "expenseType": "",
        "amount": 7200
    },
    {
        "id": "tx_16",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "চৌধুরীবাড়ি,মালিপাড়া",
        "expenseType": "",
        "amount": 5100
    },
    {
        "id": "tx_17",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "মিশ্রপাড়া,ভাটেরা",
        "expenseType": "",
        "amount": 9850
    },
    {
        "id": "tx_18",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "ঘোষগাঁও",
        "expenseType": "",
        "amount": 3150
    },
    {
        "id": "tx_19",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "জগন্নাথপুর, বিশ্বনাথ",
        "expenseType": "",
        "amount": 9748
    },
    {
        "id": "tx_20",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "রাম্পা,মটকি",
        "expenseType": "",
        "amount": 2168
    },
    {
        "id": "tx_21",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "হেতিমগঞ্জ, পালপাড়া",
        "expenseType": "",
        "amount": 1325
    },
    {
        "id": "tx_22",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "মুন্সীবাজার,ঈন্দ্রেশ্বর,পানিশাইল",
        "expenseType": "",
        "amount": 2925
    },
    {
        "id": "tx_23",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "রেংলা, মংলা বাজার",
        "expenseType": "",
        "amount": 3080
    },
    {
        "id": "tx_24",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "তিলপাড়া,ছয়ঘরী,আহমদপুর,ভাটেরা বাজার",
        "expenseType": "",
        "amount": 2916
    },
    {
        "id": "tx_25",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "গোবিন্দশ্রী",
        "expenseType": "",
        "amount": 1350
    },
    {
        "id": "tx_26",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "ব্রাহ্মণবাজার,পালবাজার,চুনঘর",
        "expenseType": "",
        "amount": 4117
    },
    {
        "id": "tx_27",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "টেংরা(রাজনগর বাজার)",
        "expenseType": "",
        "amount": 2580
    },
    {
        "id": "tx_28",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "কাটাখালেরপাড়, খুলিয়া",
        "expenseType": "",
        "amount": 2135
    },
    {
        "id": "tx_29",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "ফেঞ্চুগঞ্জ",
        "expenseType": "",
        "amount": 4278
    },
    {
        "id": "tx_30",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "জুড়ি বাজার",
        "expenseType": "",
        "amount": 4368
    },
    {
        "id": "tx_31",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "শান্তির বাজার,সুপাটেক,রাংজিওল,কেওটকোনা",
        "expenseType": "",
        "amount": 2440
    },
    {
        "id": "tx_32",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "কাদিপুর, আলমপুর",
        "expenseType": "",
        "amount": 1660
    },
    {
        "id": "tx_33",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "কাদিপুর",
        "expenseType": "",
        "amount": 1660
    },
    {
        "id": "tx_34",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "শানেশ্বর,ফকিরা বাজার, উলুরী",
        "expenseType": "",
        "amount": 1900
    },
    {
        "id": "tx_35",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "শাহবাজপুর,ছাতুর পাড়",
        "expenseType": "",
        "amount": 3047
    },
    {
        "id": "tx_36",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "কালোঙ্গর বাজার,বাংলাবাজার",
        "expenseType": "",
        "amount": 2885
    },
    {
        "id": "tx_37",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "বিয়ানীবাজার",
        "expenseType": "",
        "amount": 5185
    },
    {
        "id": "tx_38",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "দক্ষিণভাগ, বড়লেখা, কাঠালতলী বাজার",
        "expenseType": "",
        "amount": 3447
    },
    {
        "id": "tx_39",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "বাগির পাড়",
        "expenseType": "",
        "amount": 1535
    },
    {
        "id": "tx_40",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "পানিশাও,তালুকদারপাড়া,দাসের বাজার",
        "expenseType": "",
        "amount": 3700
    },
    {
        "id": "tx_41",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "বাঘা",
        "expenseType": "",
        "amount": 1003
    },
    {
        "id": "tx_42",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "কালীগঞ্জ",
        "expenseType": "",
        "amount": 7663
    },
    {
        "id": "tx_43",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "দেউলগ্রাম বাজার",
        "expenseType": "",
        "amount": 5018
    },
    {
        "id": "tx_44",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "জকিগঞ্জ, টুকেরবাজার",
        "expenseType": "",
        "amount": 2463
    },
    {
        "id": "tx_45",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other_villages",
        "personName": "লক্ষ্মীরবাজার, বড়ছালিয়া, কাদিপুর (সাগর : চাল বকেয়া ৩০কেজি)",
        "expenseType": "",
        "amount": 3559
    },
    {
        "id": "tx_46",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "কাজল কান্তি দাস",
        "expenseType": "",
        "amount": 10000,
        "seededMember": true
    },
    {
        "id": "tx_47",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "ঝলক পাল",
        "expenseType": "",
        "amount": 1,
        "seededMember": true
    },
    {
        "id": "tx_48",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "অসিত শর্মা",
        "expenseType": "",
        "amount": 1,
        "seededMember": true
    },
    {
        "id": "tx_49",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "শ্যামল পাল",
        "expenseType": "",
        "amount": 1,
        "seededMember": true
    },
    {
        "id": "tx_50",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "দিসু চন্দ্র নাথ",
        "expenseType": "",
        "amount": 1000,
        "seededMember": true
    },
    {
        "id": "tx_51",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "নিপেন গং",
        "expenseType": "",
        "amount": 7000,
        "seededMember": true
    },
    {
        "id": "tx_52",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "প্রসেনজিৎ কর",
        "expenseType": "",
        "amount": 1,
        "seededMember": true
    },
    {
        "id": "tx_53",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "গৌরা রঞ্জন কর",
        "expenseType": "",
        "amount": 1,
        "seededMember": true
    },
    {
        "id": "tx_54",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "সমর রঞ্জন কর",
        "expenseType": "",
        "amount": 1,
        "seededMember": true
    },
    {
        "id": "tx_55",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "নির্মল কান্তি দে",
        "expenseType": "",
        "amount": 5000,
        "seededMember": true
    },
    {
        "id": "tx_56",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "প্রহল্লাদ দেবনাথ",
        "expenseType": "",
        "amount": 500,
        "seededMember": true
    },
    {
        "id": "tx_57",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "প্রভাস দেবনাথ",
        "expenseType": "",
        "amount": 10000,
        "seededMember": true
    },
    {
        "id": "tx_58",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "শংকর পাল",
        "expenseType": "",
        "amount": 2500,
        "seededMember": true
    },
    {
        "id": "tx_59",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "উৎপল পাল",
        "expenseType": "",
        "amount": 1,
        "seededMember": true
    },
    {
        "id": "tx_60",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "নরেন্দ্র দেবনাথ",
        "expenseType": "",
        "amount": 2050,
        "seededMember": true
    },
    {
        "id": "tx_61",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "বীরেন্দ্র দেবনাথ",
        "expenseType": "",
        "amount": 10000,
        "seededMember": true
    },
    {
        "id": "tx_62",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "হীরা লাল মোহান্ত",
        "expenseType": "",
        "amount": 1,
        "seededMember": true
    },
    {
        "id": "tx_63",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "প্রিতম শর্ম্মা",
        "expenseType": "",
        "amount": 2020,
        "seededMember": true
    },
    {
        "id": "tx_64",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "মহেশ দেবনাথ",
        "expenseType": "",
        "amount": 1500,
        "seededMember": true
    },
    {
        "id": "tx_65",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "মনোরঞ্জন দেবনাথ",
        "expenseType": "",
        "amount": 8000,
        "seededMember": true
    },
    {
        "id": "tx_66",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "মণিলাল শর্ম্মা",
        "expenseType": "",
        "amount": 2000,
        "seededMember": true
    },
    {
        "id": "tx_67",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "নগেন্দ্র দেবনাথ",
        "expenseType": "",
        "amount": 1500,
        "seededMember": true
    },
    {
        "id": "tx_68",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_member",
        "personName": "মিহির লাল মোহান্ত",
        "expenseType": "",
        "amount": 2000,
        "seededMember": true
    },
    {
        "id": "tx_69",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_wellwisher",
        "personName": "শুভ দেব নাথ, ভাদেশ্বর",
        "expenseType": "",
        "amount": 5000
    },
    {
        "id": "tx_70",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_raygarh",
        "personName": "মণিলাল শীল",
        "expenseType": "",
        "amount": 1000
    },
    {
        "id": "tx_71",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_raygarh",
        "personName": "নমিতা পাল (তন্ময় পিসি)",
        "expenseType": "",
        "amount": 500
    },
    {
        "id": "tx_72",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_wellwisher",
        "personName": "গীতা রানি নাথ (বড়লেখা)",
        "expenseType": "",
        "amount": 1000
    },
    {
        "id": "tx_73",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_raygarh",
        "personName": "সেবক তালুকদার",
        "expenseType": "",
        "amount": 2000
    },
    {
        "id": "tx_74",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_wellwisher",
        "personName": "বীরেন্দ্র নাথ (পিযুষ শ্বশুর, গোয়ালা বাজার)",
        "expenseType": "",
        "amount": 500
    },
    {
        "id": "tx_75",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_wellwisher",
        "personName": "অমল নাথ (ভাদেশ্বর)",
        "expenseType": "",
        "amount": 500
    },
    {
        "id": "tx_76",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_wellwisher",
        "personName": "বিপ্লব নাথ (ভাদেশ্বর)",
        "expenseType": "",
        "amount": 200
    },
    {
        "id": "tx_77",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_wellwisher",
        "personName": "অজিত নাথ (ভাদেশ্বর)",
        "expenseType": "",
        "amount": 100
    },
    {
        "id": "tx_78",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_wellwisher",
        "personName": "সুজিত নাথ (ভাদেশ্বর)",
        "expenseType": "",
        "amount": 100
    },
    {
        "id": "tx_79",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_wellwisher",
        "personName": "দিলীপ  নাথ (ভাদেশ্বর)",
        "expenseType": "",
        "amount": 100
    },
    {
        "id": "tx_80",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_wellwisher",
        "personName": "কৃপেন্দ্র দেবনাথ (ভাদেশ্বর)",
        "expenseType": "",
        "amount": 5000
    },
    {
        "id": "tx_81",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_wellwisher",
        "personName": "অসিত দেবনাথ (আমেরিকা)",
        "expenseType": "",
        "amount": 6300
    },
    {
        "id": "tx_82",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_raygarh",
        "personName": "সজল মালাকার",
        "expenseType": "",
        "amount": 500
    },
    {
        "id": "tx_83",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_wellwisher",
        "personName": "বিদ্যুৎ দেব (মিশ্রপাড়া)",
        "expenseType": "",
        "amount": 1000
    },
    {
        "id": "tx_84",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_raygarh",
        "personName": "নির্মল দেব",
        "expenseType": "",
        "amount": 5200
    },
    {
        "id": "tx_85",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_wellwisher",
        "personName": "রতন দেবনাথ (নোয়ারাই,ছাতক)",
        "expenseType": "",
        "amount": 1005
    },
    {
        "id": "tx_86",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_wellwisher",
        "personName": "নিপেনদার জেটালি (সিলেট)",
        "expenseType": "",
        "amount": 100
    },
    {
        "id": "tx_87",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_raygarh",
        "personName": "রিমন শীল",
        "expenseType": "",
        "amount": 500
    },
    {
        "id": "tx_88",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_raygarh",
        "personName": "প্রাণেশ দেব",
        "expenseType": "",
        "amount": 5000
    },
    {
        "id": "tx_89",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_raygarh",
        "personName": "চন্দন দেব",
        "expenseType": "",
        "amount": 5000
    },
    {
        "id": "tx_90",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_raygarh",
        "personName": "গণেশ দেব",
        "expenseType": "",
        "amount": 2000
    },
    {
        "id": "tx_91",
        "type": "income",
        "date": "2026-12-14",
        "category": "inc_other",
        "personName": "ঝন্টু",
        "expenseType": "",
        "amount": 2740
    },
    {
        "id": "tx_92",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_prasad",
        "personName": "",
        "expenseType": "উৎপল পাল",
        "amount": 50000
    },
    {
        "id": "tx_93",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_pandal",
        "personName": "",
        "expenseType": "জামাল ভাই (দ্বিতীয়বার)",
        "amount": 30000
    },
    {
        "id": "tx_94",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_pandal",
        "personName": "",
        "expenseType": "মন্দির সাজসজ্জা বয়না (প্রভাস)",
        "amount": 5000
    },
    {
        "id": "tx_95",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_pandal",
        "personName": "",
        "expenseType": "জামাল ভাই",
        "amount": 10000
    },
    {
        "id": "tx_96",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_print",
        "personName": "",
        "expenseType": "লিটন দেবনাথ(তৃতীয়বার)",
        "amount": 2850
    },
    {
        "id": "tx_97",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_print",
        "personName": "",
        "expenseType": "লিটন দেবনাথ(দ্বিতীয়বার)",
        "amount": 2500
    },
    {
        "id": "tx_98",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_print",
        "personName": "",
        "expenseType": "লিটন দেবনাথ (প্রথমবার)",
        "amount": 13000
    },
    {
        "id": "tx_99",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_print",
        "personName": "",
        "expenseType": "পোস্টার সংশোধন ভাড়া (উৎস)",
        "amount": 500
    },
    {
        "id": "tx_100",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_other",
        "personName": "",
        "expenseType": "নাস্তা বাবদ (তৃতীয়বার)",
        "amount": 350
    },
    {
        "id": "tx_101",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_other",
        "personName": "",
        "expenseType": "স্যানিটারী পার্টস বাবদ",
        "amount": 685
    },
    {
        "id": "tx_102",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_other",
        "personName": "",
        "expenseType": "পাইপ ফিটার",
        "amount": 1000
    },
    {
        "id": "tx_103",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_other",
        "personName": "",
        "expenseType": "নাস্তা বাবদ",
        "amount": 100
    },
    {
        "id": "tx_104",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_other",
        "personName": "",
        "expenseType": "(শিপু) ঋণ",
        "amount": 1000
    },
    {
        "id": "tx_105",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_other",
        "personName": "",
        "expenseType": "লাকড়ি বাবদ শিপু(দ্বিতীয়বার)",
        "amount": 1500
    },
    {
        "id": "tx_106",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_other",
        "personName": "",
        "expenseType": "লাকড়ি বাবদ শিপু (প্রথমবার)",
        "amount": 2200
    },
    {
        "id": "tx_107",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_other",
        "personName": "",
        "expenseType": "মুসলমান অতিথি আপ্যায়ন বাবদ",
        "amount": 510
    },
    {
        "id": "tx_108",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_other",
        "personName": "",
        "expenseType": "মুসলমান অতিথি আপ্যায়ন বাবদ",
        "amount": 3400
    },
    {
        "id": "tx_109",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_other",
        "personName": "",
        "expenseType": "খাম বাবদ",
        "amount": 40
    },
    {
        "id": "tx_110",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_other",
        "personName": "",
        "expenseType": "নাস্তা বাবদ (প্রথমবার)",
        "amount": 300
    },
    {
        "id": "tx_111",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_other",
        "personName": "",
        "expenseType": "ভ্যান ভাড়া ( মিশ্রপাড়া হতে টিন, ডাক্তার বাড়ি হতে মালামাল আনা)",
        "amount": 700
    },
    {
        "id": "tx_112",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_other",
        "personName": "",
        "expenseType": "রাবার ব্যান্ড",
        "amount": 20
    },
    {
        "id": "tx_113",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_other",
        "personName": "",
        "expenseType": "বরই গাছের গুড়ি উঠানো ও কাটানো",
        "amount": 2000
    },
    {
        "id": "tx_114",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_other",
        "personName": "",
        "expenseType": "রেজিস্টার খাতা",
        "amount": 150
    },
    {
        "id": "tx_115",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_kirtan",
        "personName": "",
        "expenseType": "কীর্তনীয়া বয়না বাবদ (প্রভাস)",
        "amount": 12200
    },
    {
        "id": "tx_116",
        "type": "expense",
        "date": "2026-12-14",
        "category": "exp_sound",
        "personName": "",
        "expenseType": "শিপু",
        "amount": 2500
    },
    {
        "id": "tx_117",
        "type": "expense",
        "date": "2026-12-14",
        "category": "বৈষ্ণব বাবদ",
        "personName": "",
        "expenseType": "বয়না (শিপু) হাতে ১০০টাকা",
        "amount": 400
    }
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
  const defaultCounter = DENOMS.reduce((acc, d) => { acc[d] = 0; return acc; }, {});
  const savedCounter = readStorage(COUNTER_KEY, null);
  const savedExtras = readStorage(EXTRAS_KEY, { budgetLimit: 400000, prevIncome: 0, prevExpense: 0, contracts: [] });

  const state = {
    lang: savedPrefs.lang === 'en' ? 'en' : 'bn',
    theme: savedPrefs.theme === 'dark' ? 'dark' : 'light',
    activeTab: 'home',
    homeDateMode: 'all',
    waMode: 'all',
    memberDueFilter: 'all',
    repSubTab: 'overview',
    homeCustomDate: getTodayISO(),
    entries: Array.isArray(savedEntries) ? savedEntries : defaultSampleEntries(),
    editingId: null,
    editingInKindId: null,
    formType: 'income',
    confirmCallback: null,
    counter: savedCounter && typeof savedCounter === 'object' ? { ...defaultCounter, ...savedCounter } : { ...defaultCounter },
    counterAdded: DENOMS.reduce((acc, d) => { acc[d] = 0; return acc; }, {}),
    counterRemoved: DENOMS.reduce((acc, d) => { acc[d] = 0; return acc; }, {}),
    extras: {
      budgetLimit: Number(savedExtras.budgetLimit) || 0,
      prevIncome: Number(savedExtras.prevIncome) || 0,
      prevExpense: Number(savedExtras.prevExpense) || 0,
      contracts: Array.isArray(savedExtras.contracts) ? savedExtras.contracts : [],
      memberDues: Array.isArray(savedExtras.memberDues) ? savedExtras.memberDues : DEFAULT_MEMBERS_2026.map((m) => ({ ...m })),
      purchases: Array.isArray(savedExtras.purchases) ? savedExtras.purchases : [],
      bankTxs: Array.isArray(savedExtras.bankTxs) ? savedExtras.bankTxs : [],
      bankOpening: Number(savedExtras.bankOpening) || 0,
      emergencyFunds: Array.isArray(savedExtras.emergencyFunds) ? savedExtras.emergencyFunds : [],
      expenseDues: Array.isArray(savedExtras.expenseDues) ? savedExtras.expenseDues : [],
      inKindDonations: Array.isArray(savedExtras.inKindDonations) ? savedExtras.inKindDonations : [],
      sanghaName: typeof savedExtras.sanghaName === 'string' ? savedExtras.sanghaName : '',
      eventTitle: typeof savedExtras.eventTitle === 'string' ? savedExtras.eventTitle : '',
      cashierName: typeof savedExtras.cashierName === 'string' ? savedExtras.cashierName : '',
      cashierPhone: typeof savedExtras.cashierPhone === 'string' ? savedExtras.cashierPhone : '',
      asstCashierName: typeof savedExtras.asstCashierName === 'string' ? savedExtras.asstCashierName : '',
      asstCashierPhone: typeof savedExtras.asstCashierPhone === 'string' ? savedExtras.asstCashierPhone : '',
      handlerSettlements: savedExtras.handlerSettlements && typeof savedExtras.handlerSettlements === 'object' ? savedExtras.handlerSettlements : {},
      handlerAdvances: savedExtras.handlerAdvances && typeof savedExtras.handlerAdvances === 'object' ? savedExtras.handlerAdvances : {},
      handlerNames: savedExtras.handlerNames && typeof savedExtras.handlerNames === 'object' ? savedExtras.handlerNames : {},
      handlerExpenses: savedExtras.handlerExpenses && typeof savedExtras.handlerExpenses === 'object' ? savedExtras.handlerExpenses : {}
    },
    deferredPrompt: null
  };

  const isLegacySampleOnly = Array.isArray(savedEntries) && savedEntries.length <= 5 &&
    savedEntries.every((e) => /^tx_[1-5]$/.test(String(e.id || '')) && String(e.personName || e.expenseType || '').includes('নমুনা'));
  if (!Array.isArray(savedEntries) || isLegacySampleOnly) {
    state.entries = defaultSampleEntries();
    state.extras.memberDues = DEFAULT_MEMBERS_2026.map((m) => ({ ...m }));
    if (!state.extras.budgetLimit) state.extras.budgetLimit = 400000;
    writeStorage(STORAGE_KEY, state.entries);
    writeStorage(EXTRAS_KEY, state.extras);
  } else if (Array.isArray(savedEntries)) {
    const wwSet = new Set(['শুভ দেব নাথ, ভাদেশ্বর', 'গীতা রানি নাথ (বড়লেখা)', 'বীরেন্দ্র নাথ (পিযুষ শ্বশুর, গোয়ালা বাজার)', 'অমল নাথ (ভাদেশ্বর)', 'বিপ্লব নাথ (ভাদেশ্বর)', 'অজিত নাথ (ভাদেশ্বর)', 'সুজিত নাথ (ভাদেশ্বর)', 'দিলীপ  নাথ (ভাদেশ্বর)', 'কৃপেন্দ্র দেবনাথ (ভাদেশ্বর)', 'অসিত দেবনাথ (আমেরিকা)', 'বিদ্যুৎ দেব (মিশ্রপাড়া)', 'রতন দেবনাথ (নোয়ারাই,ছাতক)', 'নিপেনদার জেটালি (সিলেট)']);
    let migrated = false;
    state.entries.forEach((e) => {
      if (e.type === 'income' && e.category === 'inc_raygarh' && wwSet.has((e.personName || '').trim())) {
        e.category = 'inc_wellwisher';
        migrated = true;
      }
    });
    if (migrated) writeStorage(STORAGE_KEY, state.entries);
  }

  function toDigits(str) {
    const s = String(str);
    if (state.lang === 'en') return s;
    return s.replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
  }

  function parseLocaleNum(val) {
    const s = String(val ?? '').trim().replace(/[০-৯]/g, (ch) => String(BN_DIGITS.indexOf(ch)));
    const n = Number(s);
    return Number.isFinite(n) ? n : NaN;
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

  function getSanghaName() {
    const custom = (state.extras.sanghaName || '').trim();
    if (custom) return custom;
    return state.lang === 'en' ? 'Raygarh Sanatani Sangha' : 'রায়গড় সনাতনী সংঘ';
  }

  function getEventTitle() {
    const custom = (state.extras.eventTitle || '').trim();
    if (custom) return custom;
    return state.lang === 'en' ? 'Kirtan 2026 Accounts' : 'কীর্তন ২০২৬ আয়-ব্যয় হিসাব';
  }

  function isMemberPronamiCategory(cat) {
    if (!cat) return false;
    const s = String(cat).trim();
    return s === 'inc_member' || s === 'inc_chanda' ||
      s === CATEGORIES.income[0].bn || s === CATEGORIES.income[0].en ||
      s.includes('সদস্যদের প্রণামী') || s.includes("Members' Pronami");
  }

  function syncMemberDuesFromLedger() {
    if (!Array.isArray(state.extras.memberDues)) state.extras.memberDues = [];
    const paidMap = new Map();
    state.entries.forEach((e) => {
      if (e.type !== 'income' || e.seededMember || !isMemberPronamiCategory(e.category)) return;
      const rawName = (e.personName || e.party || '').trim();
      if (!rawName) return;
      const key = rawName.replace(/\s+/g, ' ').toLowerCase();
      const amt = Math.max(0, Number(e.amount) || 0);
      const prev = paidMap.get(key);
      if (prev) {
        prev.totalPaid += amt;
        prev.count += 1;
      } else {
        paidMap.set(key, { displayName: rawName, totalPaid: amt, count: 1 });
      }
    });

    const matched = new Set();
    state.extras.memberDues.forEach((m) => {
      if (m.manualPaid === undefined) {
        m.manualPaid = Math.max(0, Number(m.paid) || 0);
      }
      const key = (m.name || '').trim().replace(/\s+/g, ' ').toLowerCase();
      const info = paidMap.get(key);
      const ledgerPaid = info ? info.totalPaid : 0;
      m.ledgerPaid = ledgerPaid;
      m.ledgerCount = info ? info.count : 0;
      m.paid = Math.max(0, Number(m.manualPaid) || 0) + ledgerPaid;
      if (info) matched.add(key);
    });

    paidMap.forEach((info, key) => {
      if (!matched.has(key)) {
        state.extras.memberDues.push({
          id: 'mb_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
          name: info.displayName,
          fixed: 0,
          manualPaid: 0,
          paid: info.totalPaid,
          ledgerPaid: info.totalPaid,
          ledgerCount: info.count
        });
      }
    });
  }

  function getCategoryLabel(type, catId) {
    const list = CATEGORIES[type] || [];
    const found = list.find((c) => c.id === catId);
    if (found) {
      if (found.id === 'inc_member') {
        return state.lang === 'bn' ? `${getSanghaName()}ের সদস্যদের প্রণামী` : `${getSanghaName()} Members' Pronami`;
      }
      return state.lang === 'bn' ? found.bn : found.en;
    }
    if (catId === 'inc_chanda') {
      return state.lang === 'bn' ? 'রায়গড় সনাতনী সংঘের সদস্যদের প্রণামী' : "Raygarh Sangha Members' Pronami";
    }
    return catId || '';
  }

  function getEntryDetailText(item) {
    if (item.type === 'income') {
      const base = item.personName || item.party || getCategoryLabel('income', item.category);
      const vil = (item.villageName || '').trim();
      const col = (item.collectorName || '').trim();
      let res = (vil && !base.includes(vil)) ? `${base} (${vil})` : base;
      if (col && !res.includes(col)) {
        res += state.lang === 'en' ? ` [By: ${col}]` : ` (আদায়: ${col})`;
      }
      return res;
    }
    const base = item.expenseType || item.party || getCategoryLabel('expense', item.category);
    const by = (item.spentBy || '').trim();
    if (by && !base.includes(by)) {
      return state.lang === 'en' ? `${base} (Via: ${by})` : `${base} (মাধ্যম: ${by})`;
    }
    return base;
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
    const fullTitle = `${getSanghaName()} — ${getEventTitle()}`;
    const repTitleEl = document.querySelector('[data-i18n="reportTitle"]');
    document.getElementById('headerTitle').textContent = fullTitle;
    document.title = fullTitle;
    document.getElementById('langBnBtn').classList.toggle('active', state.lang === 'bn');
    document.getElementById('langEnBtn').classList.toggle('active', state.lang === 'en');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) el.textContent = t[key];
    });

    if (repTitleEl && (state.extras.eventTitle || '').trim()) {
      repTitleEl.textContent = `${getEventTitle()} — ${state.lang === 'en' ? 'Financial Report' : 'চূড়ান্ত আর্থিক প্রতিবেদন'}`;
    }
    const searchInput = document.getElementById('ledgerSearch');
    if (searchInput) searchInput.placeholder = t.searchPlaceholder;
    const catInput = document.getElementById('entryCategorySelect');
    if (catInput) catInput.placeholder = t.categorySelectPlaceholder;
    const personInput = document.getElementById('entryPersonName');
    if (personInput) personInput.placeholder = t.personPlaceholder;
    const vilInput = document.getElementById('entryVillageName');
    if (vilInput) vilInput.placeholder = t.villagePlaceholder;
    const colInput = document.getElementById('entryCollectorName');
    if (colInput) colInput.placeholder = t.collectorPlaceholder;
    const expTypeInput = document.getElementById('entryExpenseType');
    if (expTypeInput) expTypeInput.placeholder = t.expenseTypePlaceholder;
    const spentByInput = document.getElementById('entrySpentBy');
    if (spentByInput) spentByInput.placeholder = t.spentByPlaceholder;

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
    let bankDep = 0;
    (state.extras.bankTxs || []).forEach((b) => {
      if (b.type === 'deposit') {
        if (state.homeDateMode === 'today' && b.date !== getTodayISO()) return;
        if (state.homeDateMode === 'custom' && b.date !== state.homeCustomDate) return;
        bankDep += Math.max(0, Number(b.amount) || 0);
      }
    });
    const advOut = state.homeDateMode === 'all' ? getTotalUnsettledAdvance() : 0;
    const bal = inc - exp - bankDep - advOut;

    document.getElementById('homeIncomeVal').textContent = formatMoney(inc - advOut);
    document.getElementById('homeExpenseVal').textContent = formatMoney(exp);
    document.getElementById('homeBalanceVal').textContent = formatMoney(bal);
    const cashTag = state.lang === 'en' ? 'Cash in Hand' : 'হাতে নগদ';
    const subParts = [cashTag];
    if (bankDep > 0) subParts.push(`${state.lang === 'en' ? 'Bank' : 'ব্যাংকে'}: ${formatMoney(bankDep)}`);
    if (advOut !== 0) subParts.push(`${state.lang === 'en' ? 'Adv' : 'অগ্রিম হাতে'}: ${formatMoney(advOut)}`);
    if (subParts.length === 1) subParts.push(bal >= 0 ? t.surplusText : t.deficitText);
    document.getElementById('homeBalanceSub').textContent = subParts.join(' • ');

    // Home Budget Alert Banner (all 2026 expense vs budget)
    let allExp = 0;
    state.entries.forEach((e) => { if (e.type === 'expense') allExp += Number(e.amount) || 0; });
    const limit = Number(state.extras.budgetLimit) || 0;
    const hBanner = document.getElementById('homeBudgetAlertBanner');
    if (hBanner) {
      if (limit > 0 && allExp >= limit * 0.8) {
        const pct = Math.round((allExp / limit) * 100);
        hBanner.style.display = 'block';
        if (pct >= 100) {
          hBanner.className = 'budget-alert-box over';
          hBanner.textContent = state.lang === 'en'
            ? `🚨 Budget Exceeded (${toDigits(pct)}%)! Expense: ${formatMoney(allExp)}`
            : `🚨 বাজেট সতর্কবার্তা: ব্যয় বাজেটের ${toDigits(pct)}% অতিক্রম করেছে!`;
        } else {
          hBanner.className = 'budget-alert-box warn';
          hBanner.textContent = state.lang === 'en'
            ? `⚠️ Budget Alert: ${toDigits(pct)}% of budget used.`
            : `⚠️ সতর্কতা: বাজেটের ${toDigits(pct)}% ব্যয় হয়ে গেছে।`;
        }
      } else {
        hBanner.style.display = 'none';
      }
    }

    // Home Mini Due & Bank Strip
    let mDue = 0, sDue = 0, eDue = 0, advDue = 0;
    (state.extras.memberDues || []).forEach((m) => { mDue += Math.max(0, (Number(m.fixed) || 0) - (Number(m.paid) || 0)); });
    (state.extras.purchases || []).forEach((p) => { sDue += Math.max(0, (Number(p.fixed) || 0) - (Number(p.paid) || 0)); });
    (state.extras.expenseDues || []).forEach((d) => { eDue += Math.max(0, Number(d.amount) || 0); });
    getHandlerAccounts().forEach((r) => { if (r.balance > 0) advDue += r.balance; else if (r.balance < 0) eDue += Math.abs(r.balance); });
    const recDue = mDue + sDue + advDue;
    const hDueVal = document.getElementById('homeMiniDueVal');
    const hDueSub = document.getElementById('homeMiniDueSub');
    if (hDueVal) hDueVal.textContent = formatMoney(recDue - eDue);
    if (hDueSub) {
      hDueSub.textContent = state.lang === 'en'
        ? `Rec: ${formatMoney(recDue)} | Pay: ${formatMoney(eDue)}`
        : `পাওনা: ${formatMoney(recDue)} | দেনা: ${formatMoney(eDue)}`;
    }

    let bkDep = 0, bkWdr = 0;
    (state.extras.bankTxs || []).forEach((b) => {
      const a = Math.max(0, Number(b.amount) || 0);
      if (b.type === 'deposit') bkDep += a; else bkWdr += a;
    });
    const bkOpen = Math.max(0, Number(state.extras.bankOpening) || 0);
    const hBankVal = document.getElementById('homeMiniBankVal');
    const hBankSub = document.getElementById('homeMiniBankSub');
    if (hBankVal) hBankVal.textContent = formatMoney(bkOpen + bkDep - bkWdr);
    if (hBankSub) {
      hBankSub.textContent = state.lang === 'en'
        ? `Dep: ${formatMoney(bkDep)} | Wdr: ${formatMoney(bkWdr)}`
        : `জমা: ${formatMoney(bkDep)} | উত্তোলন: ${formatMoney(bkWdr)}`;
    }
    document.getElementById('homeCountVal').textContent = toDigits(list.length);

    const totalVol = inc + exp;
    const incPct = totalVol > 0 ? Math.round((inc / totalVol) * 100) : 50;
    const expPct = totalVol > 0 ? 100 - incPct : 50;
    document.getElementById('ratioIncomeBar').style.width = `${incPct}%`;
    document.getElementById('ratioExpenseBar').style.width = `${expPct}%`;
    document.getElementById('ratioIncomeLabel').textContent = `${t.totalIncome}: ${toDigits(incPct)}%`;
    document.getElementById('ratioExpenseLabel').textContent = `${t.totalExpense}: ${toDigits(expPct)}%`;


    renderHandlerAccounts();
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
    const container = document.getElementById('ledgerList');

    if (typeF === 'due') {
      const dueItems = [];
      (state.extras.memberDues || []).forEach((m) => {
        const fx = Math.max(0, Number(m.fixed) || 0);
        const pd = Math.max(0, Number(m.paid) || 0);
        const du = Math.max(0, fx - pd);
        if (du > 0) {
          dueItems.push({
            kind: 'receivable',
            badge: state.lang === 'en' ? 'Member Due' : 'সদস্য প্রণামী বকেয়া',
            title: m.name,
            meta: `${state.lang === 'en' ? 'Fixed' : 'নির্ধারিত'}: ${formatMoney(fx)} | ${state.lang === 'en' ? 'Paid' : 'প্রদেয়'}: ${formatMoney(pd)}`,
            amount: du
          });
        }
      });
      (state.extras.purchases || []).forEach((p) => {
        const fx = Math.max(0, Number(p.fixed) || 0);
        const pd = Math.max(0, Number(p.paid) || 0);
        const du = Math.max(0, fx - pd);
        if (du > 0) {
          dueItems.push({
            kind: 'receivable',
            badge: state.lang === 'en' ? 'Sale Due' : 'মালামাল বিক্রয় বকেয়া',
            title: p.name,
            meta: `${state.lang === 'en' ? 'Fixed' : 'নির্ধারিত'}: ${formatMoney(fx)} | ${state.lang === 'en' ? 'Received' : 'প্রাপ্তি'}: ${formatMoney(pd)}`,
            amount: du
          });
        }
      });
      getHandlerAccounts().forEach((r) => {
        if (r.balance > 0) {
          dueItems.push({
            kind: 'receivable',
            badge: state.lang === 'en' ? 'Cash Advance Due' : 'ক্যাশ অগ্রিম বকেয়া',
            title: r.name,
            meta: `${state.lang === 'en' ? 'Taken' : 'গ্রহণ'}: ${formatMoney(r.advance)} | ${state.lang === 'en' ? 'Spent' : 'ব্যয়'}: ${formatMoney(r.spent)} | ${state.lang === 'en' ? 'Returned' : 'জমা'}: ${formatMoney(r.handedOver)}`,
            amount: r.balance
          });
        } else if (r.balance < 0) {
          dueItems.push({
            kind: 'payable',
            badge: state.lang === 'en' ? 'Cash Payable (Reimburse)' : 'ক্যাশ দেনা (সদস্য পাবেন)',
            title: r.name,
            meta: `${state.lang === 'en' ? 'Taken' : 'গ্রহণ'}: ${formatMoney(r.advance)} | ${state.lang === 'en' ? 'Spent' : 'ব্যয়'}: ${formatMoney(r.spent)} | ${state.lang === 'en' ? 'Returned' : 'জমা'}: ${formatMoney(r.handedOver)}`,
            amount: Math.abs(r.balance)
          });
        }
      });
      (state.extras.expenseDues || []).forEach((d) => {
        const du = Math.max(0, Number(d.amount) || 0);
        if (du > 0) {
          dueItems.push({
            kind: 'payable',
            badge: getCategoryLabel('expense', d.category),
            title: d.personName ? `${d.personName} — ${d.desc}` : d.desc,
            meta: state.lang === 'en' ? 'Expense Payable' : 'ব্যয়ের বকেয়া (দেনা)',
            amount: du
          });
        }
      });

      const filteredDues = dueItems.filter((item) => {
        if (!q) return true;
        return `${item.badge} ${item.title} ${item.meta}`.toLowerCase().includes(q);
      });

      if (!filteredDues.length) {
        container.innerHTML = `<div class="empty-state">${escapeHtml(t.noEntries)}</div>`;
      } else {
        container.innerHTML = filteredDues.map((item) => `
          <div class="tx-item ${item.kind === 'payable' ? 'expense' : 'income'}">
            <div class="tx-left">
              <div class="tx-top-meta">
                <span class="tx-badge ${item.kind === 'payable' ? 'expense' : 'income'}">${escapeHtml(item.badge)}</span>
                <span class="tx-date">${escapeHtml(item.meta)}</span>
              </div>
              <div class="tx-party">${escapeHtml(item.title)}</div>
            </div>
            <div class="tx-right">
              <div class="tx-amount ${item.kind === 'payable' ? 'expense' : 'income'}">${escapeHtml(formatMoney(item.amount))}</div>
            </div>
          </div>
        `).join('');
      }
      return;
    }

    if (typeF === 'inkind') {
      const list = (state.extras.inKindDonations || []).filter((d) => {
        if (!q) return true;
        return `${d.donor} ${d.item} ${d.qty} ${d.unit}`.toLowerCase().includes(q);
      });
      if (!list.length) {
        container.innerHTML = `<div class="empty-state">${escapeHtml(t.noEntries)}</div>`;
      } else {
        container.innerHTML = list.map((d) => `
          <div class="tx-item inkind">
            <div class="tx-left">
              <div class="tx-top-meta">
                <span class="tx-badge inkind">🌾 ${escapeHtml(d.item)} — ${escapeHtml(toDigits(d.qty))} ${escapeHtml(d.unit)}</span>
                <span class="tx-date">${escapeHtml(formatDateDisplay(d.date || getTodayISO()))}</span>
              </div>
              <div class="tx-party">${escapeHtml(d.donor)}</div>
            </div>
            <div class="tx-right">
              <div class="tx-amount inkind">${escapeHtml(toDigits(d.qty) + ' ' + d.unit)}</div>
              <div class="tx-actions">
                <button type="button" class="mini-btn" data-edit-inkind="${escapeHtml(d.id)}">${escapeHtml(t.editBtn)}</button>
                <button type="button" class="mini-btn danger" data-del-inkind="${escapeHtml(d.id)}">${escapeHtml(t.deleteBtn)}</button>
              </div>
            </div>
          </div>
        `).join('');
      }
      return;
    }

    const filtered = state.entries.filter((e) => {
      if (typeF !== 'all' && e.type !== typeF) return false;
      if (catF !== 'all' && getCategoryLabel(e.type, e.category) !== catF) return false;
      if (q) {
        const hay = `${getEntryDetailText(e)} ${getCategoryLabel(e.type, e.category)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => (b.date || '').localeCompare(a.date || ''));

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

  function getCounterBreakdown() {
    const noteItems = [];
    const coinItems = [];
    let notesTotal = 0;
    let coinsTotal = 0;
    DENOMS.forEach((d) => {
      const c = Math.max(0, parseInt(state.counter[d], 10) || 0);
      if (c > 0) {
        const sub = d * c;
        notesTotal += sub;
        noteItems.push({ denom: d, count: c, sub, label: `৳${toDigits(d)}` });
      }
    });
    COINS.forEach((d) => {
      const c = Math.max(0, parseInt(state.counter['coin_' + d], 10) || 0);
      if (c > 0) {
        const sub = d * c;
        coinsTotal += sub;
        coinItems.push({ denom: d, count: c, sub, label: `🪙 ৳${toDigits(d)}` });
      }
    });
    return { noteItems, coinItems, notesTotal, coinsTotal, grandTotal: notesTotal + coinsTotal };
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

    // Bank
    let bkDepAll = 0, bkWdrAll = 0;
    (state.extras.bankTxs || []).forEach((b) => {
      const a = Math.max(0, Number(b.amount) || 0);
      if (b.type === 'deposit') bkDepAll += a; else bkWdrAll += a;
    });
    const bkOpen = Math.max(0, Number(state.extras.bankOpening) || 0);
    const bkBal = bkOpen + bkDepAll - bkWdrAll;
    const advOutAll = getTotalUnsettledAdvance();
    const cashBal = inc - exp - bkDepAll - advOutAll;

    // Member Dues
    let mFixed = 0, mPaid = 0, mDue = 0;
    const mLines = [];
    (state.extras.memberDues || []).forEach((m, i) => {
      const fx = Math.max(0, Number(m.fixed) || 0);
      const pd = Math.max(0, Number(m.paid) || 0);
      const du = Math.max(0, fx - pd);
      mFixed += fx; mPaid += pd; mDue += du;
      mLines.push(`   • ${toDigits(i + 1)}. ${m.name} — নির্ধারিত: ${formatMoney(fx)} | প্রদেয়: ${formatMoney(pd)} | বকেয়া: ${formatMoney(du)}`);
    });

    // Puja & Bhog Sale Dues
    let sFixed = 0, sPaid = 0, sDue = 0;
    const sLines = [];
    (state.extras.purchases || []).forEach((p, i) => {
      const fx = Math.max(0, Number(p.fixed) || 0);
      const pd = Math.max(0, Number(p.paid) || 0);
      const du = Math.max(0, fx - pd);
      sFixed += fx; sPaid += pd; sDue += du;
      sLines.push(`   • ${toDigits(i + 1)}. ${p.name} — নির্ধারিত: ${formatMoney(fx)} | প্রাপ্তি: ${formatMoney(pd)} | বকেয়া: ${formatMoney(du)}`);
    });

    // Expense Dues
    let eDue = 0;
    const eLines = [];
    (state.extras.expenseDues || []).forEach((d, i) => {
      const a = Math.max(0, Number(d.amount) || 0);
      if (a <= 0) return;
      eDue += a;
      const who = d.personName ? ` (${d.personName})` : '';
      eLines.push(`   • ${toDigits(i + 1)}. [${getCategoryLabel('expense', d.category)}]${who} ${d.desc} — ${formatMoney(a)}`);
    });

    let advDueWa = 0;
    getHandlerAccounts().forEach((r) => { if (r.balance > 0) advDueWa += r.balance; else if (r.balance < 0) eDue += Math.abs(r.balance); });
    const recDue = mDue + sDue + advDueWa;
    const netDue = recDue - eDue;

    // Budget & Emergency Fund
    const budgetLimit = Math.max(0, Number(state.extras.budgetLimit) || 0);
    let efTotal = 0;
    const efLines = [];
    (state.extras.emergencyFunds || []).forEach((f) => {
      const a = Math.max(0, Number(f.amount) || 0);
      efTotal += a;
      efLines.push(`   • ${f.name}: ${formatMoney(a)}`);
    });

    // Bank Txs
    const bkLines = (state.extras.bankTxs || []).map((b) => {
      const lbl = b.type === 'deposit' ? 'জমা (+)' : 'উত্তোলন (−)';
      return `   • [${lbl}] ${b.note || lbl} (${formatDateDisplay(b.date || today)}) — ${formatMoney(b.amount)}`;
    });

    // In-Kind Donations (পণ্য দান)
    const ikList = state.extras.inKindDonations || [];
    const ikLines = [];
    const ikSummaryMap = new Map();
    ikList.forEach((d, i) => {
      const qNum = Number(d.qty) || 0;
      const key = `${d.item}__${d.unit}`;
      ikSummaryMap.set(key, { item: d.item, unit: d.unit, total: (ikSummaryMap.get(key)?.total || 0) + qNum });
      ikLines.push(`   • ${toDigits(i + 1)}. ${d.donor} — ${d.item}: ${toDigits(d.qty)} ${d.unit}`);
    });
    const ikSummaryTxt = Array.from(ikSummaryMap.values()).map((x) => `${x.item}: ${toDigits(x.total)} ${x.unit}`).join(' | ');

    // Cash Counter
    const cb = getCounterBreakdown();
    const counterDiff = cb.grandTotal - cashBal;

    const sections = [
      `*${getSanghaName()} — ${getEventTitle()}*`,
      `*খাতভিত্তিক আয়, ব্যয় ও বকেয়ার সম্পূর্ণ প্রতিবেদন*`,
      `📅 ${scopeLabel}`,
      `──────────────────`,
      `📥 *আয়ের বিবরণ (মোট: ${formatMoney(inc - advOutAll)})*`,
      ...formatGroups(incGroups, '• কোনো আয়ের হিসাব নেই'),
      ``,
      `📤 *ব্যয়ের বিবরণ (মোট: ${formatMoney(exp)})*`,
      ...formatGroups(expGroups, '• কোনো ব্যয়ের হিসাব নেই'),
      `──────────────────`,
      `💰 *বর্তমান স্থিতি (হাতে নগদ):* ${formatMoney(cashBal)}`,
      `🏦 *ব্যাংক ব্যালেন্স:* ${formatMoney(bkBal)} (পূর্বের: ${formatMoney(bkOpen)} | জমা: ${formatMoney(bkDepAll)} | উত্তোলন: ${formatMoney(bkWdrAll)})`,
      `⏳ *বকেয়া টাকার স্থিতি:* ${formatMoney(netDue)} (পাওনা: ${formatMoney(recDue)} | দেনা: ${formatMoney(eDue)})`
    ];

    if (mLines.length) {
      sections.push(`──────────────────`);
      sections.push(`👥 *সদস্যদের নির্ধারিত প্রণামী ও বকেয়া* (নির্ধারিত: ${formatMoney(mFixed)} | প্রদেয়: ${formatMoney(mPaid)} | বকেয়া: ${formatMoney(mDue)})`);
      sections.push(...mLines);
    }

    if (sLines.length) {
      sections.push(`──────────────────`);
      sections.push(`🪔 *পূজা ও ভোগ মালামাল বিক্রয়* (নির্ধারিত: ${formatMoney(sFixed)} | প্রাপ্তি: ${formatMoney(sPaid)} | বকেয়া: ${formatMoney(sDue)})`);
      sections.push(...sLines);
    }

    if (eLines.length) {
      sections.push(`──────────────────`);
      sections.push(`🧾 *ব্যয়ের খাতভিত্তিক বকেয়া (মোট: ${formatMoney(eDue)})*`);
      sections.push(...eLines);
    }

    if (bkOpen > 0 || bkLines.length) {
      sections.push(`──────────────────`);
      sections.push(`🏦 *ব্যাংক লেনদেন বিবরণ*`);
      if (bkLines.length) sections.push(...bkLines);
      else sections.push(`   • কোনো ব্যাংক লেনদেন নেই (নির্ধারিত স্থিতি: ${formatMoney(bkOpen)})`);
    }

    if (budgetLimit > 0 || efLines.length) {
      sections.push(`──────────────────`);
      if (budgetLimit > 0) {
        const pct = Math.round((exp / budgetLimit) * 100);
        sections.push(`📊 *বাজেট:* ${formatMoney(budgetLimit)} (ব্যয়: ${toDigits(pct)}%)`);
      }
      if (efLines.length) {
        sections.push(`🆘 *ইমারজেন্সি ফান্ড (মোট: ${formatMoney(efTotal)})*`);
        sections.push(...efLines);
      }
    }

    if (ikLines.length) {
      sections.push(`──────────────────`);
      sections.push(`🌾 *পণ্য / দ্রব্য সামগ্রী দান (সংঘের আয়)*`);
      if (ikSummaryTxt) sections.push(`   📦 মোট: ${ikSummaryTxt}`);
      sections.push(...ikLines);
    }

    if (cb.grandTotal > 0) {
      sections.push(`──────────────────`);
      sections.push(`🧮 *টাকা গণনার বিবরণ (মোট: ${formatMoney(cb.grandTotal)})*`);
      sections.push(...[...cb.noteItems, ...cb.coinItems].map((x) => `   • ${x.label} × ${toDigits(x.count)} = ${formatMoney(x.sub)}`));
      sections.push(`📊 *হাতে স্থিতির পার্থক্য:* ${counterDiff === 0 ? 'মিলেছে (৳০)' : (counterDiff > 0 ? '+' : '−') + formatMoney(Math.abs(counterDiff))}`);
    }

    const cName = (state.extras.cashierName || '').trim();
    const cPhone = (state.extras.cashierPhone || '').trim();
    const aName = (state.extras.asstCashierName || '').trim();
    const aPhone = (state.extras.asstCashierPhone || '').trim();
    if (cName || aName) {
      sections.push(`──────────────────`);
      sections.push(`✍️ *হিসাব পরিচালনায়:*`);
      if (cName) sections.push(`   • *ক্যাশিয়ার:* ${cName}${cPhone ? ' (' + cPhone + ')' : ''}`);
      if (aName) sections.push(`   • *সহকারী ক্যাশিয়ার:* ${aName}${aPhone ? ' (' + aPhone + ')' : ''}`);
    }

    return sections.join('\n');
  }

  function renderExtras(inc, exp) {
    const t = I18N[state.lang];
    const limit = Number(state.extras.budgetLimit) || 0;
    const budgetInp = document.getElementById('budgetLimitInput');
    if (budgetInp && document.activeElement !== budgetInp) budgetInp.value = limit > 0 ? limit : '';

    const barEl = document.getElementById('budgetBarFill');
    const alertEl = document.getElementById('budgetAlertBox');
    if (limit > 0) {
      const pct = Math.round((exp / limit) * 100);
      barEl.style.width = `${Math.min(100, pct)}%`;
      if (pct >= 100) {
        barEl.style.background = '#e11d48';
        alertEl.className = 'budget-alert-box over';
        alertEl.textContent = state.lang === 'en'
          ? `Alert: Expense (${formatMoney(exp)}) exceeded budget (${toDigits(pct)}%)!`
          : `সতর্কবার্তা: প্রকৃত ব্যয় (${formatMoney(exp)}) বাজেটের ${toDigits(pct)}% অতিক্রম করেছে!`;
      } else if (pct >= 80) {
        barEl.style.background = '#f59e0b';
        alertEl.className = 'budget-alert-box warn';
        alertEl.textContent = state.lang === 'en'
          ? `Caution: ${toDigits(pct)}% of budget used.`
          : `সতর্কতা: বাজেটের ${toDigits(pct)}% ব্যয় হয়েছে।`;
      } else {
        barEl.style.background = '#059669';
        alertEl.className = 'budget-alert-box ok';
        alertEl.textContent = state.lang === 'en'
          ? `Within budget: ${toDigits(pct)}% used.`
          : `বাজেটের ভেতরে আছে: ${toDigits(pct)}% ব্যয় হয়েছে।`;
      }
    } else {
      barEl.style.width = '0%';
      alertEl.className = 'budget-alert-box ok';
      alertEl.textContent = state.lang === 'en' ? 'Set a budget above to track spending.' : 'ব্যয় নিয়ন্ত্রণে রাখতে ওপরে বাজেট লিখুন।';
    }

    const prevIncInp = document.getElementById('prevYearIncomeInput');
    const prevExpInp = document.getElementById('prevYearExpenseInput');
    if (prevIncInp && document.activeElement !== prevIncInp) prevIncInp.value = state.extras.prevIncome > 0 ? state.extras.prevIncome : '';
    if (prevExpInp && document.activeElement !== prevExpInp) prevExpInp.value = state.extras.prevExpense > 0 ? state.extras.prevExpense : '';

    const calcPct = (cur, prev, elId) => {
      const el = document.getElementById(elId);
      if (!el) return;
      if (!prev || prev <= 0) {
        el.textContent = '—';
        el.className = 'compare-pct';
        return;
      }
      const diff = Math.round(((cur - prev) / prev) * 100);
      const sign = diff >= 0 ? '+' : '−';
      el.textContent = `${sign}${toDigits(Math.abs(diff))}% (${formatMoney(cur - prev)})`;
      el.className = `compare-pct ${diff >= 0 ? 'up' : 'down'}`;
    };
    calcPct(inc, state.extras.prevIncome, 'compareIncomePct');
    calcPct(exp, state.extras.prevExpense, 'compareExpensePct');

    const efBox = document.getElementById('emergencyFundBox');
    if (efBox) efBox.classList.toggle('alert-active', limit > 0 && exp >= limit);
    renderEmergencyFunds();
  }

  function updateMemberDueTotals() {
    let totalFixed = 0;
    let totalPaid = 0;
    let totalDue = 0;
    state.extras.memberDues.forEach((m) => {
      const fx = Math.max(0, Number(m.fixed) || 0);
      const pd = Math.max(0, Number(m.paid) || 0);
      totalFixed += fx;
      totalPaid += pd;
      totalDue += Math.max(0, fx - pd);
    });
    const fxEl = document.getElementById('memberTotalFixed');
    const pdEl = document.getElementById('memberTotalPaid');
    const duEl = document.getElementById('memberTotalDue');
    if (fxEl) fxEl.textContent = formatMoney(totalFixed);
    if (pdEl) pdEl.textContent = formatMoney(totalPaid);
    if (duEl) duEl.textContent = formatMoney(totalDue);
  }

  function renderMemberDues() {
    syncMemberDuesFromLedger();
    updateMemberDueTotals();
    const allBtn = document.getElementById('memberFilterAll');
    const dueBtn = document.getElementById('memberFilterDue');
    if (allBtn) allBtn.classList.toggle('active', state.memberDueFilter === 'all');
    if (dueBtn) dueBtn.classList.toggle('active', state.memberDueFilter === 'due');

    const listEl = document.getElementById('memberDuesList');
    if (!listEl) return;
    const t = I18N[state.lang];
    const items = state.extras.memberDues.filter((m) => {
      if (state.memberDueFilter === 'due') {
        return Math.max(0, (Number(m.fixed) || 0) - (Number(m.paid) || 0)) > 0;
      }
      return true;
    });

    if (!items.length) {
      listEl.innerHTML = `<div class="empty-state" style="padding:12px;">${escapeHtml(t.noEntries)}</div>`;
      return;
    }

    const lblFixed = state.lang === 'en' ? 'Fixed (৳)' : 'নির্ধারিত (৳)';
    const lblPaid = state.lang === 'en' ? 'Paid (Auto ৳)' : 'প্রদেয় (অটো ৳)';

    listEl.innerHTML = items.map((m, idx) => {
      const fx = Math.max(0, Number(m.fixed) || 0);
      const pd = Math.max(0, Number(m.paid) || 0);
      const due = Math.max(0, fx - pd);
      let badgeClass = 'unset';
      let badgeText = state.lang === 'en' ? 'Set Fixed' : 'নির্ধারিত দিন';
      if (fx > 0) {
        if (due > 0) {
          badgeClass = 'due';
          badgeText = (state.lang === 'en' ? 'Due: ' : 'বকেয়া: ') + formatMoney(due);
        } else {
          badgeClass = 'paid';
          badgeText = state.lang === 'en' ? 'Paid ✓' : 'পরিশোধিত ✓';
        }
      }
      return `
        <div class="member-due-item" data-member-id="${escapeHtml(m.id)}">
          <div class="member-due-head">
            <span class="member-due-name">${toDigits(idx + 1)}. ${escapeHtml(m.name)}${m.ledgerCount > 0 ? `<span class="member-ledger-hint">${toDigits(m.ledgerCount)} কিস্তি: ${escapeHtml(formatMoney(m.ledgerPaid))}</span>` : ''}</span>
            <button type="button" class="mini-btn danger" data-del-member="${escapeHtml(m.id)}">${escapeHtml(t.deleteBtn)}</button>
          </div>
          <div class="member-inputs-grid">
            <div>
              <label class="member-mini-label">${escapeHtml(lblFixed)}</label>
              <input type="number" min="0" class="member-mini-input" data-member-field="fixed" data-member-id="${escapeHtml(m.id)}" value="${fx || ''}" placeholder="0">
            </div>
            <div>
              <label class="member-mini-label">${escapeHtml(lblPaid)}</label>
              <input type="text" class="member-mini-input auto-readonly" value="${escapeHtml(formatMoney(pd))}" readonly tabindex="-1" title="আয়ের হিসাব থেকে স্বয়ংক্রিয়ভাবে আপডেট হয়">
            </div>
            <div class="due-badge ${badgeClass}" data-member-badge="${escapeHtml(m.id)}">${escapeHtml(badgeText)}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  function syncPurchaseIncomeEntry(p) {
    const paid = Math.max(0, Number(p.paid) || 0);
    const idx = state.entries.findIndex((e) => e.linkedPurchaseId === p.id);
    if (paid > 0) {
      const personName = `মালামাল বিক্রয়: ${p.name}`;
      if (idx >= 0) {
        state.entries[idx].amount = paid;
        state.entries[idx].personName = personName;
      } else {
        state.entries.unshift({
          id: 'tx_' + Date.now() + '_pr',
          type: 'income',
          date: getTodayISO(),
          category: 'inc_prasad',
          personName,
          expenseType: '',
          amount: paid,
          linkedPurchaseId: p.id
        });
      }
    } else if (idx >= 0) {
      state.entries.splice(idx, 1);
    }
    writeStorage(STORAGE_KEY, state.entries);
  }

  function updatePurchaseTotals() {
    let totalFixed = 0;
    let totalPaid = 0;
    let totalDue = 0;
    (state.extras.purchases || []).forEach((p) => {
      const fx = Math.max(0, Number(p.fixed) || 0);
      const pd = Math.max(0, Number(p.paid) || 0);
      totalFixed += fx;
      totalPaid += pd;
      totalDue += Math.max(0, fx - pd);
    });
    const fxEl = document.getElementById('purchaseTotalFixed');
    const pdEl = document.getElementById('purchaseTotalPaid');
    const duEl = document.getElementById('purchaseTotalDue');
    if (fxEl) fxEl.textContent = formatMoney(totalFixed);
    if (pdEl) pdEl.textContent = formatMoney(totalPaid);
    if (duEl) duEl.textContent = formatMoney(totalDue);
  }

  function renderPurchases() {
    updatePurchaseTotals();
    const listEl = document.getElementById('purchasesList');
    if (!listEl) return;
    const t = I18N[state.lang];
    const items = state.extras.purchases || [];
    if (!items.length) {
      listEl.innerHTML = `<div class="empty-state" style="padding:12px;">${escapeHtml(t.noEntries)}</div>`;
      return;
    }
    const lblFixed = state.lang === 'en' ? 'Fixed (৳)' : 'নির্ধারিত (৳)';
    const lblPaid = state.lang === 'en' ? 'Received (৳)' : 'প্রাপ্তি (৳)';
    listEl.innerHTML = items.map((p, idx) => {
      const fx = Math.max(0, Number(p.fixed) || 0);
      const pd = Math.max(0, Number(p.paid) || 0);
      const due = Math.max(0, fx - pd);
      let badgeClass = 'unset';
      let badgeText = state.lang === 'en' ? 'Set Fixed' : 'নির্ধারিত দিন';
      if (fx > 0) {
        if (due > 0) {
          badgeClass = 'due';
          badgeText = (state.lang === 'en' ? 'Due: ' : 'বকেয়া: ') + formatMoney(due);
        } else {
          badgeClass = 'paid';
          badgeText = state.lang === 'en' ? 'Paid ✓' : 'পরিশোধিত ✓';
        }
      }
      return `
        <div class="member-due-item" data-purchase-id="${escapeHtml(p.id)}">
          <div class="member-due-head">
            <span class="member-due-name">${toDigits(idx + 1)}. ${escapeHtml(p.name)}</span>
            <button type="button" class="mini-btn danger" data-del-purchase="${escapeHtml(p.id)}">${escapeHtml(t.deleteBtn)}</button>
          </div>
          <div class="member-inputs-grid">
            <div>
              <label class="member-mini-label">${escapeHtml(lblFixed)}</label>
              <input type="number" min="0" class="member-mini-input" data-purchase-field="fixed" data-purchase-id="${escapeHtml(p.id)}" value="${fx || ''}" placeholder="0">
            </div>
            <div>
              <label class="member-mini-label">${escapeHtml(lblPaid)}</label>
              <input type="number" min="0" class="member-mini-input" data-purchase-field="paid" data-purchase-id="${escapeHtml(p.id)}" value="${pd || ''}" placeholder="0">
            </div>
            <div class="due-badge ${badgeClass}" data-purchase-badge="${escapeHtml(p.id)}">${escapeHtml(badgeText)}</div>
          </div>
          ${pd > 0 ? `<div class="purchase-inc-tag">📥 ${escapeHtml(formatMoney(pd))} আয়ের ঘরে যুক্ত ✓</div>` : ''}
        </div>
      `;
    }).join('');
  }

  function renderBankTxs() {
    const txs = state.extras.bankTxs || [];
    let totalDep = 0;
    let totalWdr = 0;
    txs.forEach((b) => {
      const amt = Math.max(0, Number(b.amount) || 0);
      if (b.type === 'deposit') totalDep += amt;
      else totalWdr += amt;
    });
    const opening = Math.max(0, Number(state.extras.bankOpening) || 0);
    const openInp = document.getElementById('bankOpeningInput');
    if (openInp && document.activeElement !== openInp) openInp.value = opening > 0 ? opening : '';

    const depEl = document.getElementById('bankTotalDeposit');
    const wdrEl = document.getElementById('bankTotalWithdraw');
    const balEl = document.getElementById('bankNetBalance');
    if (depEl) depEl.textContent = formatMoney(totalDep);
    if (wdrEl) wdrEl.textContent = formatMoney(totalWdr);
    if (balEl) balEl.textContent = formatMoney(opening + totalDep - totalWdr);

    const dateInp = document.getElementById('bankTxDate');
    if (dateInp && !dateInp.value) dateInp.value = getTodayISO();

    const listEl = document.getElementById('bankTxList');
    if (!listEl) return;
    const t = I18N[state.lang];
    if (!txs.length) {
      listEl.innerHTML = `<div class="empty-state" style="padding:12px;">${escapeHtml(t.noEntries)}</div>`;
      return;
    }
    listEl.innerHTML = txs.map((b) => {
      const isDep = b.type === 'deposit';
      const badgeLbl = isDep ? (state.lang === 'en' ? 'Deposit' : 'ব্যাংকে জমা') : (state.lang === 'en' ? 'Withdraw' : 'ব্যাংক উত্তোলন');
      const sign = isDep ? '+' : '−';
      return `
        <div class="tx-item ${isDep ? 'income' : 'expense'}" style="margin-top:8px;">
          <div class="tx-left">
            <div class="tx-top-meta">
              <span class="tx-badge ${isDep ? 'income' : 'expense'}">${escapeHtml(badgeLbl)}</span>
              <span class="tx-date">${escapeHtml(formatDateDisplay(b.date || getTodayISO()))}</span>
            </div>
            <div class="tx-party">${escapeHtml(b.note || badgeLbl)}</div>
          </div>
          <div class="tx-right">
            <div class="tx-amount ${isDep ? 'income' : 'expense'}">${sign}${escapeHtml(formatMoney(b.amount))}</div>
            <div class="tx-actions">
              <button type="button" class="mini-btn danger" data-del-bank="${escapeHtml(b.id)}">${escapeHtml(t.deleteBtn)}</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderEmergencyFunds() {
    const list = state.extras.emergencyFunds || [];
    let totalNet = 0;
    list.forEach((f) => {
      const amt = Math.max(0, Number(f.amount) || 0);
      const ret = (Array.isArray(f.refunds) ? f.refunds : []).reduce((s, r) => s + Math.max(0, Number(r.amount) || 0), 0);
      totalNet += Math.max(0, amt - ret);
    });
    const totEl = document.getElementById('emergencyTotalVal');
    if (totEl) totEl.textContent = formatMoney(totalNet);
    const wrap = document.getElementById('emergencyList');
    if (!wrap) return;
    const t = I18N[state.lang];
    if (!list.length) {
      wrap.innerHTML = '';
      return;
    }
    wrap.innerHTML = list.map((f) => {
      const amt = Math.max(0, Number(f.amount) || 0);
      const refunds = Array.isArray(f.refunds) ? f.refunds : [];
      const ret = refunds.reduce((s, r) => s + Math.max(0, Number(r.amount) || 0), 0);
      const rem = Math.max(0, amt - ret);
      const histHtml = refunds.length
        ? `<div class="ef-refund-history">ফেরত: ${refunds.map((r) => `${escapeHtml(r.method || 'নগদ')}${r.note ? ' (' + escapeHtml(r.note) + ')' : ''} — ${escapeHtml(formatMoney(r.amount))}`).join(' | ')}</div>`
        : '';
      const refundForm = rem > 0 ? `
        <div class="ef-refund-box">
          <select class="member-mini-input" data-ef-ref-method="${escapeHtml(f.id)}">
            <option value="নগদ">নগদ</option>
            <option value="চেক">চেক</option>
          </select>
          <input type="text" class="member-mini-input" data-ef-ref-note="${escapeHtml(f.id)}" placeholder="চেক নং / বিবরণ">
          <input type="number" min="1" max="${rem}" class="member-mini-input" data-ef-ref-amt="${escapeHtml(f.id)}" value="${rem}" placeholder="টাকা (৳)">
          <button type="button" class="ef-refund-btn" data-ef-ref-btn="${escapeHtml(f.id)}">💸 ফেরত দিন (নগদ / চেক)</button>
        </div>` : '';
      return `
        <div class="contract-item">
          <div class="contract-top">
            <span>🆘 ${escapeHtml(f.name)} ${rem === 0 ? '<span class="due-badge paid" style="font-size:0.68rem;padding:2px 6px;">পরিশোধিত ✓</span>' : ''}</span>
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="color:${rem > 0 ? '#059669' : '#64748b'};font-weight:800;">${escapeHtml(formatMoney(rem))}</span>
              <button type="button" class="mini-btn danger" data-del-emergency="${escapeHtml(f.id)}">${escapeHtml(t.deleteBtn)}</button>
            </div>
          </div>
          <div class="ef-meta-line">গৃহীত: ${escapeHtml(formatMoney(amt))} | ফেরত: ${escapeHtml(formatMoney(ret))} | বাকি: ${escapeHtml(formatMoney(rem))}</div>
          ${histHtml}
          ${refundForm}
        </div>
      `;
    }).join('');
  }

  function renderExpenseDues() {
    const sel = document.getElementById('expDueCatSelect');
    if (sel) {
      const prev = sel.value;
      sel.innerHTML = CATEGORIES.expense.map((c) =>
        `<option value="${escapeHtml(c.id)}">${escapeHtml(state.lang === 'en' ? c.en : c.bn)}</option>`
      ).join('');
      if (prev) sel.value = prev;
    }
    const list = state.extras.expenseDues || [];
    let total = 0;
    list.forEach((d) => { total += Math.max(0, Number(d.amount) || 0); });
    const totEl = document.getElementById('expenseDueTotalVal');
    if (totEl) totEl.textContent = (state.lang === 'en' ? 'Total: ' : 'মোট: ') + formatMoney(total);

    const wrap = document.getElementById('expenseDuesList');
    if (!wrap) return;
    const t = I18N[state.lang];
    if (!list.length) {
      wrap.innerHTML = `<div class="empty-state" style="padding:12px;">${escapeHtml(t.noEntries)}</div>`;
      return;
    }
    wrap.innerHTML = list.map((d) => {
      const catLabel = getCategoryLabel('expense', d.category);
      const rem = Math.max(0, Number(d.amount) || 0);
      const pays = Array.isArray(d.payments) ? d.payments : [];
      const payHistoryHtml = pays.length
        ? `<div class="expdue-pay-history">পরিশোধিত: ${pays.map((p) => `${escapeHtml(p.desc || 'পরিশোধ')} (${escapeHtml(formatMoney(p.amount))})`).join(', ')}</div>`
        : '';
      const payRowHtml = rem > 0 ? `
        <div class="expdue-pay-row">
          <input type="text" class="text-input" data-pay-expdue-desc="${escapeHtml(d.id)}" placeholder="পরিশোধের বিবরণ (যেমন: নগদ প্রদান)">
          <input type="number" min="1" max="${rem}" class="text-input" data-pay-expdue-amt="${escapeHtml(d.id)}" placeholder="পরিমাণ (৳)">
          <button type="button" class="btn-outline expdue-pay-btn" data-pay-expdue-btn="${escapeHtml(d.id)}">💳 বিবরণসহ পরিশোধ করুন (আয় থেকে কমবে)</button>
        </div>
      ` : '';
      return `
        <div class="tx-item expense" style="margin-top:8px;flex-direction:column;align-items:stretch;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
            <div class="tx-left">
              <div class="tx-top-meta">
                <span class="tx-badge expense">${escapeHtml(catLabel)}</span>
                ${d.personName ? `<span class="expdue-person-tag">👤 ${escapeHtml(d.personName)}</span>` : ''}
                ${rem === 0 ? `<span class="due-badge paid">পরিশোধিত ✓</span>` : ''}
              </div>
              <div class="tx-party">${escapeHtml(d.desc)}</div>
              ${payHistoryHtml}
            </div>
            <div class="tx-right">
              <div class="tx-amount ${rem > 0 ? 'expense' : 'income'}">${escapeHtml(formatMoney(rem))}</div>
              <div class="tx-actions">
                <button type="button" class="mini-btn danger" data-del-expdue="${escapeHtml(d.id)}">${escapeHtml(t.deleteBtn)}</button>
              </div>
            </div>
          </div>
          ${payRowHtml}
        </div>
      `;
    }).join('');
  }

  function renderInKindDonations() {
    const dl = document.getElementById('inKindItemsDatalist');
    const list = state.extras.inKindDonations || [];
    if (dl) {
      const itemsSet = new Set(INKIND_PRESETS);
      list.forEach((d) => { if (d.item) itemsSet.add(d.item); });
      dl.innerHTML = Array.from(itemsSet).map((it) => `<option value="${escapeHtml(it)}">`).join('');
    }
    const dateInp = document.getElementById('inKindDateInput');
    if (dateInp && !dateInp.value) dateInp.value = getTodayISO();

    const summaryMap = new Map();
    list.forEach((d) => {
      const itemName = String(d.item || '').trim();
      const unitName = String(d.unit || '').trim();
      const qVal = parseLocaleNum(d.qty);
      const safeQ = Number.isFinite(qVal) && qVal > 0 ? qVal : 0;
      const k = `${itemName}__${unitName}`;
      const prevTot = summaryMap.get(k)?.total || 0;
      summaryMap.set(k, { item: itemName, unit: unitName, total: Math.round((prevTot + safeQ) * 100) / 100 });
    });

    const curSearch = (document.getElementById('inKindSearchInput')?.value || '').trim();
    const pillsWrap = document.getElementById('inKindSummaryPills');
    if (pillsWrap) {
      if (!summaryMap.size) {
        pillsWrap.innerHTML = `<span style="font-size:0.76rem;color:var(--text-muted);">${escapeHtml(state.lang === 'en' ? 'No goods added yet.' : 'এখনো কোনো পণ্য যোগ করা হয়নি।')}</span>`;
      } else {
        pillsWrap.innerHTML = Array.from(summaryMap.values())
          .map((x) => `<button type="button" class="inkind-pill ${curSearch === x.item ? 'active' : ''}" data-filter-inkind-item="${escapeHtml(x.item)}">🌾 ${escapeHtml(x.item)}: ${escapeHtml(toDigits(x.total))} ${escapeHtml(x.unit)}</button>`)
          .join('');
      }
    }

    const q = (document.getElementById('inKindSearchInput')?.value || '').trim().toLowerCase();
    const filtered = list.filter((d) => {
      if (!q) return true;
      return `${d.donor} ${d.item} ${d.qty} ${d.unit}`.toLowerCase().includes(q);
    });

    const wrap = document.getElementById('inKindList');
    if (!wrap) return;
    const t = I18N[state.lang];
    if (!filtered.length) {
      wrap.innerHTML = `<div class="empty-state" style="padding:12px;">${escapeHtml(t.noEntries)}</div>`;
      return;
    }
    wrap.innerHTML = filtered.map((d) => `
      <div class="tx-item inkind" style="margin-top:8px;">
        <div class="tx-left">
          <div class="tx-top-meta">
            <span class="tx-badge inkind">🌾 ${escapeHtml(d.item)} — ${escapeHtml(toDigits(d.qty))} ${escapeHtml(d.unit)}</span>
            <span class="tx-date">${escapeHtml(formatDateDisplay(d.date || getTodayISO()))}</span>
          </div>
          <div class="tx-party">${escapeHtml(d.donor)}</div>
        </div>
        <div class="tx-right">
          <div class="tx-amount inkind">${escapeHtml(toDigits(d.qty) + ' ' + d.unit)}</div>
          <div class="tx-actions">
            <button type="button" class="mini-btn" data-edit-inkind="${escapeHtml(d.id)}">${escapeHtml(t.editBtn)}</button>
            <button type="button" class="mini-btn danger" data-del-inkind="${escapeHtml(d.id)}">${escapeHtml(t.deleteBtn)}</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  function getHandlerAccounts() {
    const namesMap = state.extras.handlerNames || {};
    const advances = state.extras.handlerAdvances || {};
    const settlements = state.extras.handlerSettlements || {};
    const expensesMap = state.extras.handlerExpenses || {};
    const keys = new Set([
      ...Object.keys(advances).filter((k) => (Number(advances[k]) || 0) > 0),
      ...Object.keys(settlements).filter((k) => (Number(settlements[k]) || 0) > 0),
      ...Object.keys(expensesMap).filter((k) => Array.isArray(expensesMap[k]) && expensesMap[k].length > 0)
    ]);
    return Array.from(keys).map((key) => {
      const advance = Math.max(0, Number(advances[key]) || 0);
      const handedOver = Math.max(0, Number(settlements[key]) || 0);
      const items = Array.isArray(expensesMap[key]) ? expensesMap[key] : [];
      const spent = items.reduce((s, it) => s + Math.max(0, Number(it.amount) || 0), 0);
      const balance = advance - spent - handedOver;
      return {
        key,
        name: namesMap[key] || key,
        advance,
        items,
        spent,
        handedOver,
        balance
      };
    }).sort((a, b) => (b.advance + b.spent) - (a.advance + a.spent));
  }

  function getTotalUnsettledAdvance() {
    return getHandlerAccounts().reduce((s, r) => s + Math.max(0, Number(r.balance) || 0), 0);
  }

  function getTotalHandlerPayable() {
    return getHandlerAccounts().reduce((s, r) => s + (r.balance < 0 ? Math.abs(r.balance) : 0), 0);
  }

  function reimburseHandlerPayable(key, payAmt) {
    const row = getHandlerAccounts().find((r) => r.key === key);
    if (!row || row.balance >= 0) return false;
    const owed = Math.abs(row.balance);
    if (!Number.isFinite(payAmt) || payAmt <= 0 || payAmt > owed) {
      showToast(state.lang === 'en' ? 'Enter a valid amount up to the payable due' : 'দেনার সমান বা কম সঠিক পরিমাণ লিখুন');
      return false;
    }
    if (!state.extras.handlerAdvances || typeof state.extras.handlerAdvances !== 'object') state.extras.handlerAdvances = {};
    state.extras.handlerAdvances[key] = (Number(state.extras.handlerAdvances[key]) || 0) + payAmt;
    if (!state.extras.handlerReimbursements || typeof state.extras.handlerReimbursements !== 'object') state.extras.handlerReimbursements = {};
    if (!Array.isArray(state.extras.handlerReimbursements[key])) state.extras.handlerReimbursements[key] = [];
    state.extras.handlerReimbursements[key].push({ id: 'hr_' + Date.now(), date: getTodayISO(), amount: payAmt });
    writeStorage(EXTRAS_KEY, state.extras);
    renderAll();
    showToast(state.lang === 'en' ? 'Payable reimbursed & settled' : 'দেনা পরিশোধ হয়েছে ও হিসাব সমন্বয় হয়েছে');
    return true;
  }

  function renderHandlerDueMirror() {
    const wrap = document.getElementById('handlerDueMirrorList');
    const totEl = document.getElementById('handlerDueTotalVal');
    const rows = getHandlerAccounts().filter((r) => r.balance !== 0);
    const recTot = rows.reduce((s, r) => s + (r.balance > 0 ? r.balance : 0), 0);
    const payTot = rows.reduce((s, r) => s + (r.balance < 0 ? Math.abs(r.balance) : 0), 0);
    if (totEl) totEl.textContent = state.lang === 'en'
      ? `Rec: ${formatMoney(recTot)} | Pay: ${formatMoney(payTot)}`
      : `পাওনা: ${formatMoney(recTot)} | দেনা: ${formatMoney(payTot)}`;
    if (!wrap) return;
    if (!rows.length) {
      wrap.innerHTML = `<div class="empty-state" style="padding:12px;">${escapeHtml(state.lang === 'en' ? 'No unsettled cash advance dues.' : 'ক্যাশ থেকে নেওয়া টাকার কোনো বকেয়া বা দেনা নেই।')}</div>`;
      return;
    }
    wrap.innerHTML = rows.map((r) => {
      const isPayable = r.balance < 0;
      return `
      <div class="tx-item ${isPayable ? 'expense' : 'income'}" style="margin-top:8px;">
        <div class="tx-left">
          <div class="tx-top-meta">
            <span class="tx-badge ${isPayable ? 'expense' : 'income'}">${isPayable ? 'ক্যাশ দেনা (পাবেন)' : 'ক্যাশ অগ্রিম বকেয়া (পাওনা)'}</span>
          </div>
          <div class="tx-party">${escapeHtml(r.name)}</div>
          <div class="tx-date">গ্রহণ: ${escapeHtml(formatMoney(r.advance))} | ব্যয়: ${escapeHtml(formatMoney(r.spent))} | জমা: ${escapeHtml(formatMoney(r.handedOver))}</div>
        </div>
        <div class="tx-right">
          <div class="tx-amount ${isPayable ? 'expense' : 'income'}">${escapeHtml(formatMoney(Math.abs(r.balance)))}</div>
          ${isPayable ? `<div class="tx-actions" style="margin-top:4px;"><button type="button" class="handler-reimburse-btn" style="padding:4px 8px;font-size:0.7rem;" data-mirror-reimburse="${escapeHtml(r.key)}" data-mirror-reimburse-amt="${Math.abs(r.balance)}">💸 ফেরত দিন</button></div>` : ''}
        </div>
      </div>
    `;
    }).join('');
  }

  const expandedHandlerKeys = new Set();

  function renderHandlerAccounts() {
    renderHandlerDueMirror();
    const wrap = document.getElementById('handlerSummaryList');
    if (!wrap) return;
    const rows = getHandlerAccounts();
    if (!rows.length) {
      wrap.innerHTML = `<div class="empty-state" style="padding:12px;">${escapeHtml(state.lang === 'en' ? 'No cash advance entries yet.' : 'এখনো ক্যাশ থেকে গ্রহণের কোনো হিসাব যোগ করা হয়নি।')}</div>`;
      return;
    }
    wrap.innerHTML = rows.map((r) => {
      let badgeCls = 'paid';
      let badgeTxt = state.lang === 'en' ? 'Settled (৳0)' : 'মিলেছে (৳০)';
      if (r.balance > 0) {
        badgeCls = 'due';
        badgeTxt = (state.lang === 'en' ? 'Due (Return): ' : 'বকেয়া (দেবেন): ') + formatMoney(r.balance);
      } else if (r.balance < 0) {
        badgeCls = 'unset';
        badgeTxt = (state.lang === 'en' ? 'Payable (Get): ' : 'দেনা (পাবেন): ') + formatMoney(Math.abs(r.balance));
      }
      const itemsHtml = r.items.length
        ? `<div class="adv-exp-list">${r.items.map((it, idx) => `
            <div class="adv-exp-row">
              <span>${toDigits(idx + 1)}. ${escapeHtml(it.desc)}</span>
              <span style="display:flex;align-items:center;gap:6px;">
                <strong style="color:#e11d48;">${escapeHtml(formatMoney(it.amount))}</strong>
                <button type="button" class="mini-btn danger" style="padding:2px 6px;font-size:0.7rem;" data-del-adv-exp="${escapeHtml(r.key)}" data-adv-exp-id="${escapeHtml(it.id)}">✕</button>
              </span>
            </div>`).join('')}</div>`
        : '';
      const isOpen = expandedHandlerKeys.has(r.key);
      return `
        <div class="handler-item${isOpen ? '' : ' collapsed'}" data-handler-card="${escapeHtml(r.key)}">
          <div class="handler-head" data-toggle-handler="${escapeHtml(r.key)}">
            <span class="handler-name">👤 ${escapeHtml(r.name)}</span>
            <span style="display:flex;align-items:center;gap:6px;">
              <span class="due-badge ${badgeCls}" data-handler-badge="${escapeHtml(r.key)}">${escapeHtml(badgeTxt)}</span>
              <button type="button" class="mini-btn danger" style="padding:3px 7px;font-size:0.7rem;" data-del-handler="${escapeHtml(r.key)}">✕</button>
              <span class="handler-toggle-icon" aria-hidden="true">▾</span>
            </span>
          </div>
          <div class="handler-body">
          <div class="handler-stats-grid">
            <div>
              <label class="member-mini-label">${escapeHtml(state.lang === 'en' ? 'Cash Taken (৳)' : 'ক্যাশ থেকে গ্রহণ (৳)')}</label>
              <input type="number" min="0" class="member-mini-input" data-handler-advance="${escapeHtml(r.key)}" value="${r.advance || ''}" placeholder="0">
            </div>
            <div>
              <label class="member-mini-label">${escapeHtml(state.lang === 'en' ? 'Returned to Cashier (৳)' : 'ক্যাশিয়ারকে জমা (৳)')}</label>
              <input type="number" min="0" class="member-mini-input" data-handler-settle="${escapeHtml(r.key)}" value="${r.handedOver || ''}" placeholder="0">
            </div>
          </div>
          <div style="font-size:0.74rem;font-weight:700;color:#475569;margin-top:6px;">
            ${escapeHtml(state.lang === 'en' ? 'Total Spent:' : 'মোট ব্যয়:')} <span style="color:#e11d48;">${escapeHtml(formatMoney(r.spent))}</span>
          </div>
          ${r.balance < 0 ? `
          <div class="handler-reimburse-box">
            <div class="handler-reimburse-title">💸 দেনা ফেরত দিন (সদস্য ${escapeHtml(formatMoney(Math.abs(r.balance)))} পাবেন)</div>
            <div class="handler-reimburse-row">
              <input type="number" min="1" max="${Math.abs(r.balance)}" class="member-mini-input" data-reimburse-amt="${escapeHtml(r.key)}" value="${Math.abs(r.balance)}" placeholder="টাকা (৳)">
              <button type="button" class="handler-reimburse-btn" data-reimburse-btn="${escapeHtml(r.key)}">দেনা পরিশোধ</button>
            </div>
          </div>` : ''}
          ${(state.extras.handlerReimbursements && Array.isArray(state.extras.handlerReimbursements[r.key]) && state.extras.handlerReimbursements[r.key].length) ? `<div class="handler-reimburse-history">ফেরত দেওয়া হয়েছে: ${state.extras.handlerReimbursements[r.key].map((x) => `${escapeHtml(formatMoney(x.amount))}`).join(', ')}</div>` : ''}
          ${itemsHtml}
          <div class="adv-exp-add-row">
            <select class="member-mini-input adv-exp-cat" data-adv-exp-cat="${escapeHtml(r.key)}">
              ${CATEGORIES.expense.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(state.lang === 'en' ? c.en : c.bn)}</option>`).join('')}
            </select>
            <input type="text" class="member-mini-input" data-adv-exp-desc="${escapeHtml(r.key)}" placeholder="ব্যয়ের বিবরণ">
            <input type="number" min="1" class="member-mini-input" data-adv-exp-amt="${escapeHtml(r.key)}" placeholder="টাকা (৳)">
            <button type="button" class="mini-btn adv-exp-btn" style="background:#059669;color:#fff;border-color:#059669;padding:7px;" data-add-adv-exp="${escapeHtml(r.key)}">+ ব্যয় যোগ (ব্যয়ের খাতে স্বয়ংক্রিয় যুক্ত হবে)</button>
          </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderReports() {
    let inc = 0;
    let exp = 0;
    state.entries.forEach((e) => {
      if (e.type === 'income') inc += Number(e.amount) || 0;
      else exp += Number(e.amount) || 0;
    });
    let bankDepAll = 0;
    (state.extras.bankTxs || []).forEach((b) => {
      if (b.type === 'deposit') bankDepAll += Math.max(0, Number(b.amount) || 0);
    });
    document.getElementById('repIncome').textContent = formatMoney(inc - getTotalUnsettledAdvance());
    document.getElementById('repExpense').textContent = formatMoney(exp);
    document.getElementById('repBalance').textContent = formatMoney(inc - exp - bankDepAll - getTotalUnsettledAdvance());

    let memberDue = 0;
    (state.extras.memberDues || []).forEach((m) => {
      memberDue += Math.max(0, (Number(m.fixed) || 0) - (Number(m.paid) || 0));
    });
    let saleDue = 0;
    (state.extras.purchases || []).forEach((p) => {
      saleDue += Math.max(0, (Number(p.fixed) || 0) - (Number(p.paid) || 0));
    });
    let expDue = 0;
    (state.extras.expenseDues || []).forEach((d) => {
      expDue += Math.max(0, Number(d.amount) || 0);
    });
    let advDueRep = 0;
    getHandlerAccounts().forEach((r) => { if (r.balance > 0) advDueRep += r.balance; else if (r.balance < 0) expDue += Math.abs(r.balance); });
    const receivableDue = memberDue + saleDue + advDueRep;
    const netDue = receivableDue - expDue;
    const repDueEl = document.getElementById('repDueBalance');
    const repDueSubEl = document.getElementById('repDueSub');
    if (repDueEl) repDueEl.textContent = formatMoney(netDue);
    if (repDueSubEl) {
      repDueSubEl.textContent = state.lang === 'en'
        ? `Receivable: ${formatMoney(receivableDue)} | Payable: ${formatMoney(expDue)}`
        : `পাওনা: ${formatMoney(receivableDue)} | দেনা: ${formatMoney(expDue)}`;
    }

    renderCategoryBreakdown('income', 'reportIncomeCats', '#059669');
    renderCategoryBreakdown('expense', 'reportExpenseCats', '#e11d48');
    renderExtras(inc, exp);
    renderMemberDues();
    renderPurchases();
    renderExpenseDues();
    renderBankTxs();
    renderInKindDonations();
    renderHandlerAccounts();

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

  function renderCounter() {
    const t = I18N[state.lang];
    let notesTotal = 0;
    let coinsTotal = 0;
    let totalNotes = 0;
    let totalCoins = 0;
    let totalAdded = 0;
    let totalRemoved = 0;

    const buildRows = (denoms, keyPrefix, isCoin) => denoms.map((d) => {
      const k = keyPrefix + d;
      const count = Math.max(0, parseInt(state.counter[k], 10) || 0);
      const sub = d * count;
      if (isCoin) {
        coinsTotal += sub;
        totalCoins += count;
      } else {
        notesTotal += sub;
        totalNotes += count;
      }
      const addC = state.counterAdded[k] || 0;
      const remC = state.counterRemoved[k] || 0;
      totalAdded += addC;
      totalRemoved += remC;

      const deltaText = (addC > 0 || remC > 0)
        ? `+${toDigits(addC)} / −${toDigits(remC)}`
        : `${toDigits(d)} × ${toDigits(count)}`;
      const deltaCls = addC > remC ? 'pos' : remC > addC ? 'neg' : '';
      const badgeCls = isCoin ? 'denom-note-badge coin-badge' : 'denom-note-badge';
      const badgeLabel = isCoin ? `🪙 ৳${toDigits(d)}` : `৳${toDigits(d)}`;

      return `
        <div class="denom-row">
          <div class="${badgeCls}">${escapeHtml(badgeLabel)}</div>
          <div class="denom-controls">
            <button type="button" class="denom-step-btn minus" data-denom-step="-1" data-denom="${escapeHtml(k)}">−</button>
            <input type="number" min="0" step="1" class="denom-count-input" data-denom-input="${escapeHtml(k)}" value="${count}" aria-label="${d} Taka count">
            <button type="button" class="denom-step-btn plus" data-denom-step="1" data-denom="${escapeHtml(k)}">+</button>
          </div>
          <div class="denom-result">
            <div class="denom-subtotal">${escapeHtml(formatMoney(sub))}</div>
            <div class="denom-delta ${deltaCls}">${escapeHtml(deltaText)}</div>
          </div>
        </div>
      `;
    }).join('');

    const listEl = document.getElementById('denomList');
    if (listEl) listEl.innerHTML = buildRows(DENOMS, '', false);

    const coinListEl = document.getElementById('coinDenomList');
    if (coinListEl) coinListEl.innerHTML = buildRows(COINS, 'coin_', true);

    const grandTotal = notesTotal + coinsTotal;

    const notesSubEl = document.getElementById('notesSubtotalBadge');
    if (notesSubEl) notesSubEl.textContent = formatMoney(notesTotal);
    const coinsSubEl = document.getElementById('coinsSubtotalBadge');
    if (coinsSubEl) coinsSubEl.textContent = formatMoney(coinsTotal);

    const totalEl = document.getElementById('counterGrandTotal');
    if (totalEl) totalEl.textContent = formatMoney(grandTotal);


    // Cash-in-hand comparison
    let incAll = 0, expAll = 0, bkDep = 0;
    state.entries.forEach((e) => {
      if (e.type === 'income') incAll += Number(e.amount) || 0;
      else expAll += Number(e.amount) || 0;
    });
    (state.extras.bankTxs || []).forEach((b) => {
      if (b.type === 'deposit') bkDep += Math.max(0, Number(b.amount) || 0);
    });
    const expectedCash = incAll - expAll - bkDep - getTotalUnsettledAdvance();
    const diff = grandTotal - expectedCash;

    const expEl = document.getElementById('counterExpectedCash');
    const mirEl = document.getElementById('counterCountedMirror');
    const difEl = document.getElementById('counterDiffBanner');
    if (expEl) expEl.textContent = formatMoney(expectedCash);
    if (mirEl) mirEl.textContent = formatMoney(grandTotal);
    if (difEl) {
      if (diff === 0) {
        difEl.className = 'budget-alert-box ok';
        difEl.textContent = state.lang === 'en'
          ? '✅ Exact match with Cash in Hand (Diff: ৳0)'
          : '✅ হাতে থাকা স্থিতির সাথে একদম মিলেছে (পার্থক্য: ৳০)';
      } else if (diff > 0) {
        difEl.className = 'budget-alert-box warn';
        difEl.textContent = state.lang === 'en'
          ? `➕ Excess Cash in Hand: +${formatMoney(diff)}`
          : `➕ হাতে থাকা স্থিতির চেয়ে বেশি আছে: +${formatMoney(diff)}`;
      } else {
        difEl.className = 'budget-alert-box over';
        difEl.textContent = state.lang === 'en'
          ? `⚠️ Shortfall vs Cash in Hand: −${formatMoney(Math.abs(diff))}`
          : `⚠️ হাতে থাকা স্থিতির চেয়ে কম আছে: −${formatMoney(Math.abs(diff))}`;
      }
    }
  }

  function renderAll() {
    syncMemberDuesFromLedger();
    populateFilterCategories();
    renderHome();
    renderLedger();
    renderReports();
    renderCounter();
  }

  function switchRepSubTab(sub) {
    state.repSubTab = sub || 'overview';
    document.querySelectorAll('.rep-subtab-btn').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-rep-sub') === state.repSubTab);
    });
    document.querySelectorAll('.rep-subpane').forEach((p) => {
      p.classList.toggle('active', p.getAttribute('data-rep-pane') === state.repSubTab);
    });
  }

  function switchTab(tab, repSub) {
    state.activeTab = tab;
    document.querySelectorAll('.view-section').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `view-${tab}`);
    });
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tab);
    });
    if (tab === 'reports') {
      if (repSub) switchRepSubTab(repSub);
      renderReports();
    }
    if (tab === 'ledger') renderLedger();
    if (tab === 'home') renderHome();
    if (tab === 'counter') renderCounter();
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
    const mDl = document.getElementById('memberNamesDatalist');
    if (mDl) {
      const nameSet = new Set();
      (state.extras.memberDues || []).forEach((m) => { if (m.name) nameSet.add(m.name); });
      state.entries.forEach((e) => { if (e.type === 'income' && e.personName) nameSet.add(e.personName); });
      mDl.innerHTML = Array.from(nameSet).map((n) => `<option value="${escapeHtml(n)}">`).join('');
    }
    const vDl = document.getElementById('villageNamesDatalist');
    if (vDl) {
      const vSet = new Set(['রায়গড়', 'ভাদেশ্বর', 'মিশ্রপাড়া', 'বড়লেখা', 'সিলেট', 'গোলাপগঞ্জ', 'গোয়ালার বাজার', 'ছাতক']);
      state.entries.forEach((e) => { if (e.villageName) vSet.add(e.villageName); });
      vDl.innerHTML = Array.from(vSet).map((v) => `<option value="${escapeHtml(v)}">`).join('');
    }
    const eDl = document.getElementById('expenseItemsDatalist');
    if (eDl) {
      const expSet = new Set();
      state.entries.forEach((e) => { if (e.type === 'expense' && e.expenseType) expSet.add(e.expenseType); });
      eDl.innerHTML = Array.from(expSet).map((n) => `<option value="${escapeHtml(n)}">`).join('');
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

    const catGroup = document.getElementById('entryCategoryGroup');
    const incomeGroup = document.getElementById('incomePersonGroup');
    const expenseGroup = document.getElementById('expenseTypeGroup');
    const inKindGroup = document.getElementById('inKindModalGroup');
    const amountGroup = document.getElementById('entryAmountGroup');
    const catInput = document.getElementById('entryCategorySelect');
    if (catInput) catInput.placeholder = t.categorySelectPlaceholder;
    const personInput = document.getElementById('entryPersonName');
    const expTypeInput = document.getElementById('entryExpenseType');
    const amtInput = document.getElementById('entryAmount');
    const ikDonor = document.getElementById('modalInKindDonor');
    const ikItem = document.getElementById('modalInKindItem');
    const ikQty = document.getElementById('modalInKindQty');

    if (type === 'inkind') {
      if (catGroup) catGroup.style.display = 'none';
      incomeGroup.style.display = 'none';
      expenseGroup.style.display = 'none';
      if (inKindGroup) inKindGroup.style.display = 'block';
      if (amountGroup) amountGroup.style.display = 'none';
      catInput.required = false;
      personInput.required = false;
      expTypeInput.required = false;
      amtInput.required = false;
      if (ikDonor) ikDonor.required = true;
      if (ikItem) ikItem.required = true;
      if (ikQty) ikQty.required = true;
      const ikChips = document.getElementById('inKindChipsWrap');
      if (ikChips) {
        const curIk = (ikItem?.value || '').trim();
        ikChips.innerHTML = INKIND_PRESETS.slice(0, 8).map((lbl) =>
          `<button type="button" class="cat-chip ${curIk === lbl ? 'active' : ''}" data-inkind-chip="${escapeHtml(lbl)}">${escapeHtml(lbl)}</button>`
        ).join('');
      }
    } else if (type === 'income') {
      if (catGroup) catGroup.style.display = 'block';
      incomeGroup.style.display = 'block';
      expenseGroup.style.display = 'none';
      if (inKindGroup) inKindGroup.style.display = 'none';
      if (amountGroup) amountGroup.style.display = 'block';
      catInput.required = true;
      personInput.required = true;
      expTypeInput.required = false;
      amtInput.required = true;
      if (ikDonor) ikDonor.required = false;
      if (ikItem) ikItem.required = false;
      if (ikQty) ikQty.required = false;
    } else {
      if (catGroup) catGroup.style.display = 'block';
      incomeGroup.style.display = 'none';
      expenseGroup.style.display = 'block';
      if (inKindGroup) inKindGroup.style.display = 'none';
      if (amountGroup) amountGroup.style.display = 'block';
      catInput.required = true;
      personInput.required = false;
      expTypeInput.required = true;
      amtInput.required = true;
      if (ikDonor) ikDonor.required = false;
      if (ikItem) ikItem.required = false;
      if (ikQty) ikQty.required = false;
    }
  }

  function openEntryModal(type, editId = null, editInKindId = null) {
    const t = I18N[state.lang];
    state.editingId = editId;
    state.editingInKindId = editInKindId;
    const modal = document.getElementById('entryModal');

    if (editInKindId) {
      const existingIk = (state.extras.inKindDonations || []).find((d) => d.id === editInKindId);
      if (!existingIk) return;
      state.formType = 'inkind';
      document.getElementById('entryModalTitle').textContent = t.modalEditTitle;
      document.getElementById('entryDate').value = existingIk.date || getTodayISO();
      document.getElementById('modalInKindDonor').value = existingIk.donor || '';
      document.getElementById('modalInKindItem').value = existingIk.item || '';
      document.getElementById('modalInKindQty').value = existingIk.qty || '';
      document.getElementById('modalInKindUnit').value = existingIk.unit || 'কেজি';
      updateModalFieldsForType('inkind');
    } else if (editId) {
      const existing = state.entries.find((e) => e.id === editId);
      if (!existing) return;
      state.formType = existing.type;
      document.getElementById('entryModalTitle').textContent = t.modalEditTitle;
      document.getElementById('entryDate').value = existing.date;
      document.getElementById('entryPersonName').value = existing.personName || existing.party || '';
      const vilEl = document.getElementById('entryVillageName'); if (vilEl) vilEl.value = existing.villageName || '';
      const colEl = document.getElementById('entryCollectorName'); if (colEl) colEl.value = existing.collectorName || '';
      document.getElementById('entryExpenseType').value = existing.expenseType || existing.party || '';
      const sbEl = document.getElementById('entrySpentBy'); if (sbEl) sbEl.value = existing.spentBy || '';
      document.getElementById('entryAmount').value = existing.amount;
      updateModalFieldsForType(existing.type, existing.category);
    } else {
      state.formType = type;
      document.getElementById('entryModalTitle').textContent = t.modalAddTitle;
      document.getElementById('entryDate').value = getTodayISO();
      document.getElementById('entryPersonName').value = '';
      const vilEl = document.getElementById('entryVillageName'); if (vilEl) vilEl.value = '';
      const colEl = document.getElementById('entryCollectorName'); if (colEl) colEl.value = '';
      document.getElementById('entryExpenseType').value = '';
      const sbEl = document.getElementById('entrySpentBy'); if (sbEl) sbEl.value = '';
      document.getElementById('entryAmount').value = '';
      const ikDonor = document.getElementById('modalInKindDonor');
      const ikItem = document.getElementById('modalInKindItem');
      const ikQty = document.getElementById('modalInKindQty');
      if (ikDonor) ikDonor.value = '';
      if (ikItem) ikItem.value = '';
      if (ikQty) ikQty.value = '';
      updateModalFieldsForType(type);
    }

    document.getElementById('typeBtnIncome').classList.toggle('active', state.formType === 'income');
    const ikBtn = document.getElementById('typeBtnInKind');
    if (ikBtn) ikBtn.classList.toggle('active', state.formType === 'inkind');
    document.getElementById('typeBtnExpense').classList.toggle('active', state.formType === 'expense');
    modal.classList.add('open');
  }

  function closeEntryModal() {
    document.getElementById('entryModal').classList.remove('open');
    state.editingId = null;
    state.editingInKindId = null;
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

    document.getElementById('homeMiniDueBtn').addEventListener('click', () => switchTab('reports', 'dues'));
    document.getElementById('homeMiniBankBtn').addEventListener('click', () => switchTab('reports', 'bank'));
    const scDuesBtn = document.getElementById('shortcutDuesBtn');
    if (scDuesBtn) scDuesBtn.addEventListener('click', () => switchTab('reports', 'dues'));
    const ikShortBtn = document.getElementById('shortcutInKindBtn');
    if (ikShortBtn) ikShortBtn.addEventListener('click', () => switchTab('reports', 'inkind'));
    document.querySelectorAll('.rep-subtab-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchRepSubTab(btn.getAttribute('data-rep-sub')));
    });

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
      document.getElementById('typeBtnInKind').classList.remove('active');
      document.getElementById('typeBtnExpense').classList.remove('active');
      updateModalFieldsForType('income');
    });
    document.getElementById('typeBtnInKind').addEventListener('click', () => {
      state.formType = 'inkind';
      document.getElementById('typeBtnInKind').classList.add('active');
      document.getElementById('typeBtnIncome').classList.remove('active');
      document.getElementById('typeBtnExpense').classList.remove('active');
      updateModalFieldsForType('inkind');
    });
    document.getElementById('typeBtnExpense').addEventListener('click', () => {
      state.formType = 'expense';
      document.getElementById('typeBtnExpense').classList.add('active');
      document.getElementById('typeBtnIncome').classList.remove('active');
      document.getElementById('typeBtnInKind').classList.remove('active');
      updateModalFieldsForType('expense');
    });
    document.getElementById('inKindChipsWrap').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-inkind-chip]');
      if (!chip) return;
      document.getElementById('modalInKindItem').value = chip.getAttribute('data-inkind-chip');
      document.querySelectorAll('#inKindChipsWrap .cat-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
    });

    document.getElementById('closeEntryModalBtn').addEventListener('click', closeEntryModal);
    document.getElementById('entryModal').addEventListener('click', (e) => {
      if (e.target.id === 'entryModal') closeEntryModal();
    });

    document.getElementById('entryForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const t = I18N[state.lang];
      const date = document.getElementById('entryDate').value || getTodayISO();
      if (state.formType === 'inkind') {
        const donor = document.getElementById('modalInKindDonor').value.trim();
        const item = document.getElementById('modalInKindItem').value.trim();
        const qty = parseLocaleNum(document.getElementById('modalInKindQty').value);
        const unit = document.getElementById('modalInKindUnit').value || 'কেজি';
        if (!donor || !item || !Number.isFinite(qty) || qty <= 0) {
          showToast(t.toastInvalidInKind);
          return;
        }
        if (state.editingInKindId) {
          state.extras.inKindDonations = (state.extras.inKindDonations || []).map((d) =>
            d.id === state.editingInKindId ? { ...d, date, donor, item, qty, unit } : d
          );
          writeStorage(EXTRAS_KEY, state.extras);
          closeEntryModal();
          renderAll();
          showToast(t.toastUpdated);
        } else {
          state.extras.inKindDonations = state.extras.inKindDonations || [];
          state.extras.inKindDonations.unshift({
            id: 'ikd_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
            date,
            donor,
            item,
            qty,
            unit
          });
          writeStorage(EXTRAS_KEY, state.extras);
          closeEntryModal();
          renderAll();
          showToast(t.toastSaved);
        }
        return;
      }
      const category = document.getElementById('entryCategorySelect').value.trim();
      const personName = document.getElementById('entryPersonName').value.trim();
      const villageName = (document.getElementById('entryVillageName')?.value || '').trim();
      const collectorName = (document.getElementById('entryCollectorName')?.value || '').trim();
      const expenseType = document.getElementById('entryExpenseType').value.trim();
      const spentBy = (document.getElementById('entrySpentBy')?.value || '').trim();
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
        villageName: state.formType === 'income' ? villageName : '',
        collectorName: state.formType === 'income' ? collectorName : '',
        expenseType: state.formType === 'expense' ? expenseType : '',
        spentBy: state.formType === 'expense' ? spentBy : '',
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
      const editIkBtn = e.target.closest('[data-edit-inkind]');
      if (editIkBtn) {
        openEntryModal('inkind', null, editIkBtn.getAttribute('data-edit-inkind'));
        return;
      }
      const delIkBtn = e.target.closest('[data-del-inkind]');
      if (delIkBtn) {
        const ikId = delIkBtn.getAttribute('data-del-inkind');
        openConfirmModal(I18N[state.lang].confirmDeleteMsg, () => {
          state.extras.inKindDonations = (state.extras.inKindDonations || []).filter((d) => d.id !== ikId);
          writeStorage(EXTRAS_KEY, state.extras);
          renderAll();
          showToast(I18N[state.lang].toastDeleted);
        });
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

    const openSanghaModal = () => {
      const inp = document.getElementById('sanghaNameInput');
      const evtInp = document.getElementById('eventTitleInput');
      const cNameInp = document.getElementById('cashierNameInput');
      const cPhoneInp = document.getElementById('cashierPhoneInput');
      const aNameInp = document.getElementById('asstCashierNameInput');
      const aPhoneInp = document.getElementById('asstCashierPhoneInput');
      if (inp) inp.value = getSanghaName();
      if (evtInp) evtInp.value = getEventTitle();
      if (cNameInp) cNameInp.value = state.extras.cashierName || '';
      if (cPhoneInp) cPhoneInp.value = state.extras.cashierPhone || '';
      if (aNameInp) aNameInp.value = state.extras.asstCashierName || '';
      if (aPhoneInp) aPhoneInp.value = state.extras.asstCashierPhone || '';
      document.getElementById('sanghaNameModal').classList.add('open');
    };
    const closeSanghaModal = () => {
      document.getElementById('sanghaNameModal').classList.remove('open');
    };
    document.getElementById('editSanghaNameBtn').addEventListener('click', openSanghaModal);
    document.getElementById('closeSanghaModalBtn').addEventListener('click', closeSanghaModal);
    document.getElementById('cancelSanghaModalBtn').addEventListener('click', closeSanghaModal);
    document.getElementById('sanghaNameModal').addEventListener('click', (e) => {
      if (e.target.id === 'sanghaNameModal') closeSanghaModal();
    });
    document.getElementById('saveSanghaModalBtn').addEventListener('click', () => {
      const val = document.getElementById('sanghaNameInput').value.trim();
      const evtVal = (document.getElementById('eventTitleInput')?.value || '').trim();
      state.extras.sanghaName = val;
      state.extras.eventTitle = evtVal;
      state.extras.cashierName = (document.getElementById('cashierNameInput')?.value || '').trim();
      state.extras.cashierPhone = (document.getElementById('cashierPhoneInput')?.value || '').trim();
      state.extras.asstCashierName = (document.getElementById('asstCashierNameInput')?.value || '').trim();
      state.extras.asstCashierPhone = (document.getElementById('asstCashierPhoneInput')?.value || '').trim();
      writeStorage(EXTRAS_KEY, state.extras);
      closeSanghaModal();
      applyLanguage();
      showToast(I18N[state.lang].toastSanghaSaved);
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

    // Cash Counter Events (Notes + Coins)
    const handleCounterClick = (e) => {
      const btn = e.target.closest('[data-denom-step]');
      if (!btn) return;
      const k = btn.getAttribute('data-denom');
      const step = Number(btn.getAttribute('data-denom-step'));
      const prev = Math.max(0, parseInt(state.counter[k], 10) || 0);
      const next = Math.max(0, prev + step);
      if (next > prev) state.counterAdded[k] = (state.counterAdded[k] || 0) + (next - prev);
      if (next < prev) state.counterRemoved[k] = (state.counterRemoved[k] || 0) + (prev - next);
      state.counter[k] = next;
      writeStorage(COUNTER_KEY, state.counter);
      renderCounter();
    };
    const handleCounterChange = (e) => {
      const inp = e.target.closest('[data-denom-input]');
      if (!inp) return;
      const k = inp.getAttribute('data-denom-input');
      const prev = Math.max(0, parseInt(state.counter[k], 10) || 0);
      const next = Math.max(0, parseInt(inp.value, 10) || 0);
      if (next > prev) state.counterAdded[k] = (state.counterAdded[k] || 0) + (next - prev);
      if (next < prev) state.counterRemoved[k] = (state.counterRemoved[k] || 0) + (prev - next);
      state.counter[k] = next;
      writeStorage(COUNTER_KEY, state.counter);
      renderCounter();
    };
    document.getElementById('denomList').addEventListener('click', handleCounterClick);
    document.getElementById('denomList').addEventListener('change', handleCounterChange);
    document.getElementById('coinDenomList').addEventListener('click', handleCounterClick);
    document.getElementById('coinDenomList').addEventListener('change', handleCounterChange);

    document.getElementById('counterResetBtn').addEventListener('click', () => {
      [...DENOMS.map(String), ...COINS.map((c) => 'coin_' + c)].forEach((k) => {
        state.counter[k] = 0;
        state.counterAdded[k] = 0;
        state.counterRemoved[k] = 0;
      });
      writeStorage(COUNTER_KEY, state.counter);
      renderCounter();
      showToast(I18N[state.lang].counterResetDone);
    });
    document.getElementById('budgetLimitInput').addEventListener('input', (e) => {
      state.extras.budgetLimit = Math.max(0, Number(e.target.value) || 0);
      writeStorage(EXTRAS_KEY, state.extras);
      renderReports();
    });
    document.getElementById('prevYearIncomeInput').addEventListener('input', (e) => {
      state.extras.prevIncome = Math.max(0, Number(e.target.value) || 0);
      writeStorage(EXTRAS_KEY, state.extras);
      renderReports();
    });
    document.getElementById('prevYearExpenseInput').addEventListener('input', (e) => {
      state.extras.prevExpense = Math.max(0, Number(e.target.value) || 0);
      writeStorage(EXTRAS_KEY, state.extras);
      renderReports();
    });

    document.getElementById('addMemberDueBtn').addEventListener('click', () => {
      const name = document.getElementById('newMemberNameInput').value.trim();
      const fixed = Math.max(0, Number(document.getElementById('newMemberFixedInput').value) || 0);
      const paid = Math.max(0, Number(document.getElementById('newMemberPaidInput').value) || 0);
      if (!name) {
        showToast(I18N[state.lang].toastInvalidIncome);
        return;
      }
      state.extras.memberDues.push({ id: 'mb_' + Date.now(), name, fixed, manualPaid: paid, paid });
      syncMemberDuesFromLedger();
      writeStorage(EXTRAS_KEY, state.extras);
      document.getElementById('newMemberNameInput').value = '';
      document.getElementById('newMemberFixedInput').value = '';
      document.getElementById('newMemberPaidInput').value = '';
      renderMemberDues();
      showToast(I18N[state.lang].toastSaved);
    });

    document.getElementById('memberFilterAll').addEventListener('click', () => {
      state.memberDueFilter = 'all';
      renderMemberDues();
    });

    document.getElementById('memberFilterDue').addEventListener('click', () => {
      state.memberDueFilter = 'due';
      renderMemberDues();
    });

    document.getElementById('memberDuesList').addEventListener('input', (e) => {
      const inp = e.target.closest('[data-member-field]');
      if (!inp) return;
      const mid = inp.getAttribute('data-member-id');
      const field = inp.getAttribute('data-member-field');
      const val = Math.max(0, Number(inp.value) || 0);
      const member = state.extras.memberDues.find((m) => m.id === mid);
      if (!member) return;
      if (field === 'paid') {
        const ledgerPaid = Math.max(0, Number(member.ledgerPaid) || 0);
        member.manualPaid = Math.max(0, val - ledgerPaid);
        member.paid = val;
      } else {
        member[field] = val;
      }
      writeStorage(EXTRAS_KEY, state.extras);
      updateMemberDueTotals();
      const badge = document.querySelector(`[data-member-badge="${mid}"]`);
      if (badge) {
        const fx = Math.max(0, Number(member.fixed) || 0);
        const pd = Math.max(0, Number(member.paid) || 0);
        const due = Math.max(0, fx - pd);
        if (fx <= 0) {
          badge.className = 'due-badge unset';
          badge.textContent = state.lang === 'en' ? 'Set Fixed' : 'নির্ধারিত দিন';
        } else if (due > 0) {
          badge.className = 'due-badge due';
          badge.textContent = (state.lang === 'en' ? 'Due: ' : 'বকেয়া: ') + formatMoney(due);
        } else {
          badge.className = 'due-badge paid';
          badge.textContent = state.lang === 'en' ? 'Paid ✓' : 'পরিশোধিত ✓';
        }
      }
    });

    document.getElementById('memberDuesList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-del-member]');
      if (!btn) return;
      const mid = btn.getAttribute('data-del-member');
      state.extras.memberDues = state.extras.memberDues.filter((m) => m.id !== mid);
      writeStorage(EXTRAS_KEY, state.extras);
      renderMemberDues();
    });

    document.getElementById('copyMemberDueWaBtn').addEventListener('click', async () => {
      let totalFixed = 0, totalPaid = 0, totalDue = 0;
      const lines = [`*${getSanghaName()} — ${getEventTitle()}*`, '*সদস্যদের নির্ধারিত প্রণামী ও বকেয়া তালিকা*', '──────────────────'];
      state.extras.memberDues.forEach((m, i) => {
        const fx = Math.max(0, Number(m.fixed) || 0);
        const pd = Math.max(0, Number(m.paid) || 0);
        const due = Math.max(0, fx - pd);
        totalFixed += fx; totalPaid += pd; totalDue += due;
        if (state.memberDueFilter === 'due' && due <= 0) return;
        lines.push(`${toDigits(i + 1)}. ${m.name} — নির্ধারিত: ${formatMoney(fx)} | জমা: ${formatMoney(pd)} | বকেয়া: ${formatMoney(due)}`);
      });
      lines.push('──────────────────');
      lines.push(`মোট নির্ধারিত: ${formatMoney(totalFixed)}`);
      lines.push(`মোট প্রদেয়: ${formatMoney(totalPaid)}`);
      lines.push(`*মোট বকেয়া: ${formatMoney(totalDue)}*`);
      const text = lines.join('\n');
      try {
        await navigator.clipboard.writeText(text);
        showToast(I18N[state.lang].toastMemberDueCopied);
      } catch (err) {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(I18N[state.lang].toastMemberDueCopied);
      }
    });

    document.getElementById('addPurchaseBtn').addEventListener('click', () => {
      const name = document.getElementById('newPurchaseNameInput').value.trim();
      const fixed = Math.max(0, Number(document.getElementById('newPurchaseFixedInput').value) || 0);
      const paid = Math.max(0, Number(document.getElementById('newPurchasePaidInput').value) || 0);
      if (!name) {
        showToast(I18N[state.lang].toastInvalidIncome);
        return;
      }
      if (!Array.isArray(state.extras.purchases)) state.extras.purchases = [];
      const newItem = { id: 'pr_' + Date.now(), name, fixed, paid };
      state.extras.purchases.unshift(newItem);
      syncPurchaseIncomeEntry(newItem);
      writeStorage(EXTRAS_KEY, state.extras);
      document.getElementById('newPurchaseNameInput').value = '';
      document.getElementById('newPurchaseFixedInput').value = '';
      document.getElementById('newPurchasePaidInput').value = '';
      renderAll();
      showToast(I18N[state.lang].toastSaved);
    });

    document.getElementById('purchasesList').addEventListener('input', (e) => {
      const inp = e.target.closest('[data-purchase-field]');
      if (!inp) return;
      const pid = inp.getAttribute('data-purchase-id');
      const field = inp.getAttribute('data-purchase-field');
      const val = Math.max(0, Number(inp.value) || 0);
      const item = (state.extras.purchases || []).find((p) => p.id === pid);
      if (!item) return;
      item[field] = val;
      if (field === 'paid') syncPurchaseIncomeEntry(item);
      writeStorage(EXTRAS_KEY, state.extras);
      updatePurchaseTotals();
      renderHome();
      let incAll = 0, expAll = 0, bkDep = 0;
      state.entries.forEach((en) => { if (en.type === 'income') incAll += Number(en.amount) || 0; else expAll += Number(en.amount) || 0; });
      (state.extras.bankTxs || []).forEach((b) => { if (b.type === 'deposit') bkDep += Math.max(0, Number(b.amount) || 0); });
      const advOutL = getTotalUnsettledAdvance();
      document.getElementById('repIncome').textContent = formatMoney(incAll - advOutL);
      document.getElementById('repBalance').textContent = formatMoney(incAll - expAll - bkDep - advOutL);
      let mDueL = 0, sDueL = 0, eDueL = 0, advDueL = 0;
      (state.extras.memberDues || []).forEach((m) => { mDueL += Math.max(0, (Number(m.fixed) || 0) - (Number(m.paid) || 0)); });
      (state.extras.purchases || []).forEach((p) => { sDueL += Math.max(0, (Number(p.fixed) || 0) - (Number(p.paid) || 0)); });
      (state.extras.expenseDues || []).forEach((d) => { eDueL += Math.max(0, Number(d.amount) || 0); });
      getHandlerAccounts().forEach((r) => { if (r.balance > 0) advDueL += r.balance; else if (r.balance < 0) eDueL += Math.abs(r.balance); });
      const recDueL = mDueL + sDueL + advDueL;
      const repDueEl = document.getElementById('repDueBalance');
      const repDueSubEl = document.getElementById('repDueSub');
      if (repDueEl) repDueEl.textContent = formatMoney(recDueL - eDueL);
      if (repDueSubEl) {
        repDueSubEl.textContent = state.lang === 'en'
          ? `Receivable: ${formatMoney(recDueL)} | Payable: ${formatMoney(eDueL)}`
          : `পাওনা: ${formatMoney(recDueL)} | দেনা: ${formatMoney(eDueL)}`;
      }
      const badge = document.querySelector(`[data-purchase-badge="${pid}"]`);
      if (badge) {
        const fx = Math.max(0, Number(item.fixed) || 0);
        const pd = Math.max(0, Number(item.paid) || 0);
        const due = Math.max(0, fx - pd);
        if (fx <= 0) {
          badge.className = 'due-badge unset';
          badge.textContent = state.lang === 'en' ? 'Set Fixed' : 'নির্ধারিত দিন';
        } else if (due > 0) {
          badge.className = 'due-badge due';
          badge.textContent = (state.lang === 'en' ? 'Due: ' : 'বকেয়া: ') + formatMoney(due);
        } else {
          badge.className = 'due-badge paid';
          badge.textContent = state.lang === 'en' ? 'Paid ✓' : 'পরিশোধিত ✓';
        }
      }
    });

    document.getElementById('purchasesList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-del-purchase]');
      if (!btn) return;
      const pid = btn.getAttribute('data-del-purchase');
      state.extras.purchases = (state.extras.purchases || []).filter((p) => p.id !== pid);
      state.entries = state.entries.filter((item) => item.linkedPurchaseId !== pid);
      writeStorage(STORAGE_KEY, state.entries);
      writeStorage(EXTRAS_KEY, state.extras);
      renderAll();
    });

    document.getElementById('copyPurchaseWaBtn').addEventListener('click', async () => {
      let totalFixed = 0, totalPaid = 0, totalDue = 0;
      const lines = [`*${getSanghaName()} — ${getEventTitle()}*`, '*পূজা ও ভোগের মালামাল ক্রয় (নির্ধারিত ও বকেয়া)*', '──────────────────'];
      (state.extras.purchases || []).forEach((p, i) => {
        const fx = Math.max(0, Number(p.fixed) || 0);
        const pd = Math.max(0, Number(p.paid) || 0);
        const due = Math.max(0, fx - pd);
        totalFixed += fx; totalPaid += pd; totalDue += due;
        lines.push(`${toDigits(i + 1)}. ${p.name} — নির্ধারিত: ${formatMoney(fx)} | পরিশোধ: ${formatMoney(pd)} | বকেয়া: ${formatMoney(due)}`);
      });
      lines.push('──────────────────');
      lines.push(`মোট নির্ধারিত: ${formatMoney(totalFixed)}`);
      lines.push(`মোট পরিশোধ: ${formatMoney(totalPaid)}`);
      lines.push(`*মোট বকেয়া: ${formatMoney(totalDue)}*`);
      const text = lines.join('\n');
      try {
        await navigator.clipboard.writeText(text);
        showToast(I18N[state.lang].toastPurchaseCopied);
      } catch (err) {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(I18N[state.lang].toastPurchaseCopied);
      }
    });

    document.getElementById('bankOpeningInput').addEventListener('input', (e) => {
      state.extras.bankOpening = Math.max(0, Number(e.target.value) || 0);
      writeStorage(EXTRAS_KEY, state.extras);
      renderBankTxs();
    });

    document.getElementById('addBankTxBtn').addEventListener('click', () => {
      const type = document.getElementById('bankTxType').value === 'withdraw' ? 'withdraw' : 'deposit';
      const date = document.getElementById('bankTxDate').value || getTodayISO();
      const note = document.getElementById('bankTxNote').value.trim();
      const amount = Number(document.getElementById('bankTxAmount').value);
      if (!Number.isFinite(amount) || amount <= 0) {
        showToast(I18N[state.lang].toastInvalidExpense);
        return;
      }
      if (!Array.isArray(state.extras.bankTxs)) state.extras.bankTxs = [];
      const bkId = 'bk_' + Date.now();
      state.extras.bankTxs.unshift({ id: bkId, type, date, note, amount });
      if (type === 'withdraw') {
        state.entries.unshift({
          id: 'tx_' + Date.now() + '_bk',
          type: 'income',
          date,
          category: 'inc_other',
          personName: note ? `ব্যাংক উত্তোলন (${note})` : 'ব্যাংক উত্তোলন',
          expenseType: '',
          amount,
          linkedBankId: bkId
        });
        writeStorage(STORAGE_KEY, state.entries);
      }
      writeStorage(EXTRAS_KEY, state.extras);
      document.getElementById('bankTxNote').value = '';
      document.getElementById('bankTxAmount').value = '';
      renderAll();
      showToast(I18N[state.lang].toastSaved);
    });

    document.getElementById('bankTxList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-del-bank]');
      if (!btn) return;
      const bid = btn.getAttribute('data-del-bank');
      state.extras.bankTxs = (state.extras.bankTxs || []).filter((b) => b.id !== bid);
      const beforeLen = state.entries.length;
      state.entries = state.entries.filter((item) => item.linkedBankId !== bid);
      if (state.entries.length !== beforeLen) writeStorage(STORAGE_KEY, state.entries);
      writeStorage(EXTRAS_KEY, state.extras);
      renderAll();
    });

    document.getElementById('addEmergencyBtn').addEventListener('click', () => {
      const name = document.getElementById('emergencyNameInput').value.trim();
      const amount = Number(document.getElementById('emergencyAmountInput').value);
      if (!name || !Number.isFinite(amount) || amount <= 0) {
        showToast(I18N[state.lang].toastInvalidIncome);
        return;
      }
      if (!Array.isArray(state.extras.emergencyFunds)) state.extras.emergencyFunds = [];
      const efId = 'ef_' + Date.now();
      state.extras.emergencyFunds.unshift({ id: efId, name, amount, refunds: [] });
      state.entries.unshift({
        id: 'tx_' + Date.now() + '_ef',
        type: 'income',
        date: getTodayISO(),
        category: 'inc_other',
        personName: `ইমারজেন্সি ফান্ড (${name})`,
        expenseType: '',
        amount,
        linkedEmergencyId: efId
      });
      writeStorage(STORAGE_KEY, state.entries);
      writeStorage(EXTRAS_KEY, state.extras);
      document.getElementById('emergencyNameInput').value = '';
      document.getElementById('emergencyAmountInput').value = '';
      renderAll();
      showToast(I18N[state.lang].toastSaved);
    });

    document.getElementById('emergencyList').addEventListener('click', (e) => {
      const refBtn = e.target.closest('[data-ef-ref-btn]');
      if (refBtn) {
        const eid = refBtn.getAttribute('data-ef-ref-btn');
        const efItem = (state.extras.emergencyFunds || []).find((f) => f.id === eid);
        if (!efItem) return;
        const method = (document.querySelector(`[data-ef-ref-method="${eid}"]`)?.value || 'নগদ').trim();
        const note = (document.querySelector(`[data-ef-ref-note="${eid}"]`)?.value || '').trim();
        const amt = Number(document.querySelector(`[data-ef-ref-amt="${eid}"]`)?.value);
        if (!Array.isArray(efItem.refunds)) efItem.refunds = [];
        const ret = efItem.refunds.reduce((s, r) => s + Math.max(0, Number(r.amount) || 0), 0);
        const rem = Math.max(0, (Number(efItem.amount) || 0) - ret);
        if (!Number.isFinite(amt) || amt <= 0 || amt > rem) {
          showToast(state.lang === 'en' ? 'Enter a valid amount up to remaining balance' : 'বাকি টাকার সমান বা কম সঠিক পরিমাণ লিখুন');
          return;
        }
        const refId = 'efr_' + Date.now();
        const txId = 'tx_' + Date.now() + '_efr';
        efItem.refunds.push({ id: refId, date: getTodayISO(), method, note, amount: amt, linkedEntryId: txId });
        state.entries.unshift({
          id: txId,
          type: 'expense',
          date: getTodayISO(),
          category: 'exp_other',
          personName: '',
          expenseType: `ইমারজেন্সি ফান্ড ফেরত — ${efItem.name} (${method}${note ? ': ' + note : ''})`,
          spentBy: '',
          amount: amt,
          linkedEmergencyId: eid,
          linkedEmergencyRefundId: refId
        });
        writeStorage(STORAGE_KEY, state.entries);
        writeStorage(EXTRAS_KEY, state.extras);
        renderAll();
        showToast(state.lang === 'en' ? 'Refund recorded' : 'ইমারজেন্সি ফান্ডের টাকা ফেরত যুক্ত হয়েছে');
        return;
      }
      const btn = e.target.closest('[data-del-emergency]');
      if (!btn) return;
      const eid = btn.getAttribute('data-del-emergency');
      state.extras.emergencyFunds = (state.extras.emergencyFunds || []).filter((f) => f.id !== eid);
      const beforeLen = state.entries.length;
      state.entries = state.entries.filter((item) => item.linkedEmergencyId !== eid);
      if (state.entries.length !== beforeLen) writeStorage(STORAGE_KEY, state.entries);
      writeStorage(EXTRAS_KEY, state.extras);
      renderAll();
    });

    document.getElementById('addExpDueBtn').addEventListener('click', () => {
      const category = document.getElementById('expDueCatSelect').value;
      const personName = (document.getElementById('expDuePersonInput')?.value || '').trim();
      const desc = document.getElementById('expDueDescInput').value.trim();
      const amount = Number(document.getElementById('expDueAmountInput').value);
      if (!desc || !Number.isFinite(amount) || amount <= 0) {
        showToast(I18N[state.lang].toastInvalidExpense);
        return;
      }
      if (!Array.isArray(state.extras.expenseDues)) state.extras.expenseDues = [];
      state.extras.expenseDues.unshift({ id: 'ed_' + Date.now(), category, personName, desc, amount, payments: [] });
      writeStorage(EXTRAS_KEY, state.extras);
      if (document.getElementById('expDuePersonInput')) document.getElementById('expDuePersonInput').value = '';
      document.getElementById('expDueDescInput').value = '';
      document.getElementById('expDueAmountInput').value = '';
      renderAll();
      showToast(I18N[state.lang].toastSaved);
    });

    document.getElementById('expenseDuesList').addEventListener('click', (e) => {
      const payBtn = e.target.closest('[data-pay-expdue-btn]');
      if (payBtn) {
        const edid = payBtn.getAttribute('data-pay-expdue-btn');
        const dueItem = (state.extras.expenseDues || []).find((d) => d.id === edid);
        if (!dueItem) return;
        const descInp = document.querySelector(`[data-pay-expdue-desc="${edid}"]`);
        const amtInp = document.querySelector(`[data-pay-expdue-amt="${edid}"]`);
        const payDesc = (descInp?.value || '').trim();
        const payAmt = Number(amtInp?.value);
        const rem = Math.max(0, Number(dueItem.amount) || 0);
        if (!Number.isFinite(payAmt) || payAmt <= 0 || payAmt > rem) {
          showToast(state.lang === 'en' ? 'Enter a valid amount up to remaining due' : 'বকেয়ার সমান বা কম সঠিক পরিমাণ লিখুন');
          return;
        }
        dueItem.amount = Math.max(0, rem - payAmt);
        if (!Array.isArray(dueItem.payments)) dueItem.payments = [];
        dueItem.payments.push({ id: 'edp_' + Date.now(), date: getTodayISO(), desc: payDesc || 'বকেয়া পরিশোধ', amount: payAmt });
        state.entries.unshift({
          id: 'tx_' + Date.now() + '_edp',
          type: 'expense',
          date: getTodayISO(),
          category: dueItem.category,
          personName: dueItem.personName || '',
          expenseType: payDesc ? `${dueItem.desc} — ${payDesc}` : `${dueItem.desc} (বকেয়া পরিশোধ)`,
          spentBy: dueItem.personName || '',
          amount: payAmt,
          linkedExpDueId: dueItem.id
        });
        writeStorage(STORAGE_KEY, state.entries);
        writeStorage(EXTRAS_KEY, state.extras);
        renderAll();
        showToast(state.lang === 'en' ? 'Due paid & deducted from balance' : 'বকেয়া পরিশোধ হয়েছে ও স্থিতি থেকে কমেছে');
        return;
      }
      const btn = e.target.closest('[data-del-expdue]');
      if (!btn) return;
      const edid = btn.getAttribute('data-del-expdue');
      state.extras.expenseDues = (state.extras.expenseDues || []).filter((d) => d.id !== edid);
      writeStorage(EXTRAS_KEY, state.extras);
      renderAll();
    });

    document.getElementById('copyExpDueWaBtn').addEventListener('click', async () => {
      let total = 0;
      const lines = [`*${getSanghaName()} — ${getEventTitle()}*`, '*ব্যয়ের খাতভিত্তিক বকেয়া তালিকা*', '──────────────────'];
      (state.extras.expenseDues || []).forEach((d, i) => {
        const amt = Math.max(0, Number(d.amount) || 0);
        if (amt <= 0) return;
        total += amt;
        const who = d.personName ? ` (${d.personName})` : '';
        lines.push(`${toDigits(i + 1)}. [${getCategoryLabel('expense', d.category)}]${who} ${d.desc} — ${formatMoney(amt)}`);
      });
      lines.push('──────────────────');
      lines.push(`*মোট ব্যয় বকেয়া: ${formatMoney(total)}*`);
      const text = lines.join('\n');
      try {
        await navigator.clipboard.writeText(text);
        showToast(I18N[state.lang].toastExpDueCopied);
      } catch (err) {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(I18N[state.lang].toastExpDueCopied);
      }
    });

    document.getElementById('addInKindBtn').addEventListener('click', () => {
      const t = I18N[state.lang];
      const date = document.getElementById('inKindDateInput').value || getTodayISO();
      const donor = document.getElementById('inKindDonorInput').value.trim();
      const item = document.getElementById('inKindItemInput').value.trim();
      const qty = parseLocaleNum(document.getElementById('inKindQtyInput').value);
      const unit = document.getElementById('inKindUnitSelect').value || 'কেজি';
      if (!donor || !item || !Number.isFinite(qty) || qty <= 0) {
        showToast(t.toastInvalidInKind);
        return;
      }
      state.extras.inKindDonations = state.extras.inKindDonations || [];
      state.extras.inKindDonations.unshift({
        id: 'ikd_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        date,
        donor,
        item,
        qty,
        unit
      });
      writeStorage(EXTRAS_KEY, state.extras);
      document.getElementById('inKindDonorInput').value = '';
      document.getElementById('inKindItemInput').value = '';
      document.getElementById('inKindQtyInput').value = '';
      renderAll();
      showToast(t.toastSaved);
    });

    document.getElementById('inKindSearchInput').addEventListener('input', renderInKindDonations);
    document.getElementById('inKindSummaryPills').addEventListener('click', (e) => {
      const pill = e.target.closest('[data-filter-inkind-item]');
      if (!pill) return;
      const itemVal = pill.getAttribute('data-filter-inkind-item');
      const sInp = document.getElementById('inKindSearchInput');
      if (!sInp) return;
      sInp.value = sInp.value.trim() === itemVal ? '' : itemVal;
      renderInKindDonations();
    });

    document.getElementById('copyInKindWaBtn').addEventListener('click', async () => {
      const list = state.extras.inKindDonations || [];
      const lines = [`*${getSanghaName()} — ${getEventTitle()}*`, '*পণ্য / দ্রব্য সামগ্রী দান (সংঘের আয়)*', '──────────────────'];
      if (!list.length) {
        lines.push('• কোনো পণ্য দানের হিসাব নেই।');
      } else {
        const sumMap = new Map();
        list.forEach((d, i) => {
          const k = `${d.item}__${d.unit}`;
          sumMap.set(k, { item: d.item, unit: d.unit, total: (sumMap.get(k)?.total || 0) + (Number(d.qty) || 0) });
          lines.push(`${toDigits(i + 1)}. ${d.donor} — *${d.item}:* ${toDigits(d.qty)} ${d.unit}`);
        });
        lines.push('──────────────────');
        lines.push('*মোট পণ্যের বিবরণ:* ' + Array.from(sumMap.values()).map((x) => `${x.item}: ${toDigits(x.total)} ${x.unit}`).join(' | '));
      }
      fallbackCopy(lines.join('\n'), () => showToast(I18N[state.lang].toastInKindCopied));
    });

    document.getElementById('addHandlerAdvanceBtn').addEventListener('click', () => {
      const rawName = document.getElementById('handlerAdvanceName').value.trim();
      const amt = Number(document.getElementById('handlerAdvanceAmt').value);
      if (!rawName || !Number.isFinite(amt) || amt <= 0) {
        showToast(I18N[state.lang].toastInvalidIncome);
        return;
      }
      const key = rawName.toLowerCase();
      if (!state.extras.handlerAdvances || typeof state.extras.handlerAdvances !== 'object') state.extras.handlerAdvances = {};
      if (!state.extras.handlerNames || typeof state.extras.handlerNames !== 'object') state.extras.handlerNames = {};
      state.extras.handlerNames[key] = state.extras.handlerNames[key] || rawName;
      state.extras.handlerAdvances[key] = (Number(state.extras.handlerAdvances[key]) || 0) + amt;
      writeStorage(EXTRAS_KEY, state.extras);
      document.getElementById('handlerAdvanceName').value = '';
      document.getElementById('handlerAdvanceAmt').value = '';
      renderAll();
      showToast(I18N[state.lang].toastSaved);
    });

    document.getElementById('handlerSummaryList').addEventListener('input', (e) => {
      const settleInp = e.target.closest('[data-handler-settle]');
      const advInp = e.target.closest('[data-handler-advance]');
      const inp = settleInp || advInp;
      if (!inp) return;
      const key = inp.getAttribute(settleInp ? 'data-handler-settle' : 'data-handler-advance');
      const val = Math.max(0, Number(inp.value) || 0);
      if (settleInp) {
        if (!state.extras.handlerSettlements || typeof state.extras.handlerSettlements !== 'object') state.extras.handlerSettlements = {};
        state.extras.handlerSettlements[key] = val;
      } else {
        if (!state.extras.handlerAdvances || typeof state.extras.handlerAdvances !== 'object') state.extras.handlerAdvances = {};
        state.extras.handlerAdvances[key] = val;
      }
      writeStorage(EXTRAS_KEY, state.extras);
      renderHome();
      renderCounter();
      const row = getHandlerAccounts().find((r) => r.key === key);
      const badge = document.querySelector(`[data-handler-badge="${key}"]`);
      if (row && badge) {
        if (row.balance > 0) {
          badge.className = 'due-badge due';
          badge.textContent = (state.lang === 'en' ? 'Due (Return): ' : 'বকেয়া (দেবেন): ') + formatMoney(row.balance);
        } else if (row.balance < 0) {
          badge.className = 'due-badge unset';
          badge.textContent = (state.lang === 'en' ? 'Payable (Get): ' : 'দেনা (পাবেন): ') + formatMoney(Math.abs(row.balance));
        } else {
          badge.className = 'due-badge paid';
          badge.textContent = state.lang === 'en' ? 'Settled (৳0)' : 'মিলেছে (৳০)';
        }
      }
    });

    document.getElementById('handlerSummaryList').addEventListener('click', (e) => {
      const toggleHead = e.target.closest('[data-toggle-handler]');
      if (toggleHead && !e.target.closest('button')) {
        const key = toggleHead.getAttribute('data-toggle-handler');
        const card = toggleHead.closest('.handler-item');
        if (card) {
          card.classList.toggle('collapsed');
          if (card.classList.contains('collapsed')) expandedHandlerKeys.delete(key);
          else expandedHandlerKeys.add(key);
        }
        return;
      }
      const reimbBtn = e.target.closest('[data-reimburse-btn]');
      if (reimbBtn) {
        const key = reimbBtn.getAttribute('data-reimburse-btn');
        const amtInp = document.querySelector(`[data-reimburse-amt="${key}"]`);
        reimburseHandlerPayable(key, Number(amtInp?.value));
        return;
      }
      const addBtn = e.target.closest('[data-add-adv-exp]');
      if (addBtn) {
        const key = addBtn.getAttribute('data-add-adv-exp');
        const catSel = document.querySelector(`[data-adv-exp-cat="${key}"]`);
        const descInp = document.querySelector(`[data-adv-exp-desc="${key}"]`);
        const amtInp = document.querySelector(`[data-adv-exp-amt="${key}"]`);
        const category = (catSel?.value || 'exp_other').trim();
        const desc = (descInp?.value || '').trim();
        const amount = Number(amtInp?.value);
        if (!desc || !Number.isFinite(amount) || amount <= 0) {
          showToast(I18N[state.lang].toastInvalidExpense);
          return;
        }
        const personName = (state.extras.handlerNames && state.extras.handlerNames[key]) || key;
        const linkedEntryId = 'tx_' + Date.now() + '_adv';
        state.entries.unshift({
          id: linkedEntryId,
          type: 'expense',
          date: getTodayISO(),
          category,
          personName: '',
          expenseType: desc,
          spentBy: personName,
          amount,
          linkedHandlerKey: key
        });
        if (!state.extras.handlerExpenses || typeof state.extras.handlerExpenses !== 'object') state.extras.handlerExpenses = {};
        if (!Array.isArray(state.extras.handlerExpenses[key])) state.extras.handlerExpenses[key] = [];
        state.extras.handlerExpenses[key].push({ id: 'he_' + Date.now(), category, desc, amount, linkedEntryId });
        writeStorage(STORAGE_KEY, state.entries);
        writeStorage(EXTRAS_KEY, state.extras);
        renderAll();
        showToast(I18N[state.lang].toastSaved);
        return;
      }
      const delExpBtn = e.target.closest('[data-del-adv-exp]');
      if (delExpBtn) {
        const key = delExpBtn.getAttribute('data-del-adv-exp');
        const expId = delExpBtn.getAttribute('data-adv-exp-id');
        if (state.extras.handlerExpenses && Array.isArray(state.extras.handlerExpenses[key])) {
          const target = state.extras.handlerExpenses[key].find((it) => it.id === expId);
          if (target && target.linkedEntryId) {
            state.entries = state.entries.filter((en) => en.id !== target.linkedEntryId);
            writeStorage(STORAGE_KEY, state.entries);
          }
          state.extras.handlerExpenses[key] = state.extras.handlerExpenses[key].filter((it) => it.id !== expId);
          writeStorage(EXTRAS_KEY, state.extras);
          renderAll();
        }
        return;
      }
      const delPersonBtn = e.target.closest('[data-del-handler]');
      if (delPersonBtn) {
        const key = delPersonBtn.getAttribute('data-del-handler');
        if (state.extras.handlerExpenses && Array.isArray(state.extras.handlerExpenses[key])) {
          const linkedIds = new Set(state.extras.handlerExpenses[key].map((it) => it.linkedEntryId).filter(Boolean));
          if (linkedIds.size) {
            state.entries = state.entries.filter((en) => !linkedIds.has(en.id));
            writeStorage(STORAGE_KEY, state.entries);
          }
        }
        if (state.extras.handlerAdvances) delete state.extras.handlerAdvances[key];
        if (state.extras.handlerSettlements) delete state.extras.handlerSettlements[key];
        if (state.extras.handlerExpenses) delete state.extras.handlerExpenses[key];
        writeStorage(EXTRAS_KEY, state.extras);
        renderAll();
      }
    });

    document.getElementById('copyHandlerWaBtn').addEventListener('click', () => {
      const hRows = getHandlerAccounts();
      const lines = [`*${getSanghaName()} — ${getEventTitle()}*`, '*ক্যাশ থেকে গ্রহণ ও ব্যয়ের হিসাব*', '──────────────────'];
      if (!hRows.length) {
        lines.push('• ক্যাশ থেকে গ্রহণের কোনো হিসাব নেই।');
      } else {
        hRows.forEach((r, i) => {
          const balTxt = r.balance === 0 ? 'মিলেছে (৳০)' : (r.balance > 0 ? `ক্যাশিয়ারকে দেবেন: ${formatMoney(r.balance)}` : `ক্যাশিয়ার থেকে পাবেন: ${formatMoney(Math.abs(r.balance))}`);
          lines.push(`${toDigits(i + 1)}. *${r.name}* — গ্রহণ: ${formatMoney(r.advance)} | মোট ব্যয়: ${formatMoney(r.spent)} | জমা: ${formatMoney(r.handedOver)} | ${balTxt}`);
          r.items.forEach((it) => {
            lines.push(`   • ${it.desc}: ${formatMoney(it.amount)}`);
          });
        });
      }
      fallbackCopy(lines.join('\n'), () => showToast(I18N[state.lang].toastHandlerCopied));
    });

    document.getElementById('copyBankWaBtn').addEventListener('click', async () => {
      let totalDep = 0, totalWdr = 0;
      const lines = [`*${getSanghaName()} — ${getEventTitle()}*`, '*ব্যাংক হিসাবের বিবরণ (জমা ও উত্তোলন)*', '──────────────────'];
      (state.extras.bankTxs || []).forEach((b, i) => {
        const amt = Math.max(0, Number(b.amount) || 0);
        if (b.type === 'deposit') totalDep += amt; else totalWdr += amt;
        const lbl = b.type === 'deposit' ? 'জমা' : 'উত্তোলন';
        lines.push(`${toDigits(i + 1)}. [${lbl}] ${b.note || lbl} (${formatDateDisplay(b.date || getTodayISO())}) — ${formatMoney(amt)}`);
      });
      lines.push('──────────────────');
      lines.push(`মোট ব্যাংকে জমা: ${formatMoney(totalDep)}`);
      lines.push(`মোট ব্যাংক উত্তোলন: ${formatMoney(totalWdr)}`);
      lines.push(`*ব্যাংক ব্যালেন্স: ${formatMoney(totalDep - totalWdr)}*`);
      const text = lines.join('\n');
      try {
        await navigator.clipboard.writeText(text);
        showToast(I18N[state.lang].toastBankCopied);
      } catch (err) {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(I18N[state.lang].toastBankCopied);
      }
    });

    document.getElementById('exportJsonBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify({ entries: state.entries, extras: state.extras }, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `raygarh-kirtan-2026-backup-${getTodayISO()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
    document.getElementById('importJsonBtn').addEventListener('click', () => {
      document.getElementById('importJsonInput').click();
    });
    document.getElementById('importJsonInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (Array.isArray(parsed)) {
            state.entries = parsed;
          } else if (parsed && Array.isArray(parsed.entries)) {
            state.entries = parsed.entries;
            if (parsed.extras) state.extras = { ...state.extras, ...parsed.extras };
            writeStorage(EXTRAS_KEY, state.extras);
          } else {
            throw new Error('Invalid');
          }
          writeStorage(STORAGE_KEY, state.entries);
          renderAll();
          showToast(I18N[state.lang].toastRestored);
        } catch (err) {
          showToast(I18N[state.lang].toastBadFile);
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    function buildPrintableReportInnerHtml() {
      let inc = 0, exp = 0, bkDep = 0, bkWdr = 0;
      state.entries.forEach((e) => {
        if (e.type === 'income') inc += Number(e.amount) || 0;
        else exp += Number(e.amount) || 0;
      });
      (state.extras.bankTxs || []).forEach((b) => {
        const a = Math.max(0, Number(b.amount) || 0);
        if (b.type === 'deposit') bkDep += a; else bkWdr += a;
      });
      const bkOpen = Math.max(0, Number(state.extras.bankOpening) || 0);
      const bkBal = bkOpen + bkDep - bkWdr;
      const cashBal = inc - exp - bkDep - getTotalUnsettledAdvance();

      let mFixed = 0, mPaid = 0, mDue = 0;
      (state.extras.memberDues || []).forEach((m) => {
        const fx = Math.max(0, Number(m.fixed) || 0);
        const pd = Math.max(0, Number(m.paid) || 0);
        mFixed += fx; mPaid += pd; mDue += Math.max(0, fx - pd);
      });
      let sFixed = 0, sPaid = 0, sDue = 0;
      (state.extras.purchases || []).forEach((p) => {
        const fx = Math.max(0, Number(p.fixed) || 0);
        const pd = Math.max(0, Number(p.paid) || 0);
        sFixed += fx; sPaid += pd; sDue += Math.max(0, fx - pd);
      });
      let eDue = 0;
      (state.extras.expenseDues || []).forEach((d) => { eDue += Math.max(0, Number(d.amount) || 0); });
      eDue += getTotalHandlerPayable();

      const recDue = mDue + sDue + getTotalUnsettledAdvance();
      const netDue = recDue - eDue;

      const groupByCat = (type) => {
        const map = new Map();
        state.entries.filter((e) => e.type === type).forEach((e) => {
          const cat = getCategoryLabel(type, e.category);
          if (!map.has(cat)) map.set(cat, []);
          map.get(cat).push(e);
        });
        return Array.from(map.entries()).sort((a, b) => {
          const sa = a[1].reduce((s, it) => s + (Number(it.amount) || 0), 0);
          const sb = b[1].reduce((s, it) => s + (Number(it.amount) || 0), 0);
          return sb - sa;
        });
      };

      const incGroups = groupByCat('income');
      const expGroups = groupByCat('expense');

      const renderCatAnalysisTable = (title, groups, grandTotal, accent, softBg) => {
        if (!groups.length) return '';
        const rows = groups.map(([cat, items], idx) => {
          const sum = items.reduce((s, it) => s + (Number(it.amount) || 0), 0);
          const pct = grandTotal > 0 ? Math.round((sum / grandTotal) * 100) : 0;
          return `<tr>
            <td style="width:32px;color:#64748b;">${toDigits(idx + 1)}.</td>
            <td style="font-weight:600;">${escapeHtml(cat)}</td>
            <td style="text-align:center;color:#475569;">${toDigits(items.length)} টি</td>
            <td style="width:95px;"><div style="background:#e2e8f0;height:7px;border-radius:999px;overflow:hidden;"><div style="width:${pct}%;background:${accent};height:100%;"></div></div></td>
            <td style="text-align:right;font-weight:700;width:44px;color:${accent};">${toDigits(pct)}%</td>
            <td style="text-align:right;font-weight:800;">${escapeHtml(formatMoney(sum))}</td>
          </tr>`;
        }).join('');
        return `
          <div class="pdf-block">
            <h3 class="pdf-sec-title" style="border-left-color:${accent};">${escapeHtml(title)}</h3>
            <table class="pdf-table">
              <thead><tr style="background:${softBg};">
                <th>ক্রম</th><th>খাতের নাম</th><th style="text-align:center;">এন্ট্রি</th><th colspan="2" style="text-align:right;">অনুপাত</th><th style="text-align:right;">মোট টাকা</th>
              </tr></thead>
              <tbody>${rows}</tbody>
              <tfoot><tr style="background:#f8fafc;font-weight:800;">
                <td colspan="5">সর্বমোট</td><td style="text-align:right;color:${accent};">${escapeHtml(formatMoney(grandTotal))}</td>
              </tr></tfoot>
            </table>
          </div>
        `;
      };

      const renderCatSection = (title, groups, accent, softBg) => {
        if (!groups.length) return `<h3 class="pdf-sec-title" style="border-left-color:${accent};">${escapeHtml(title)}</h3><p style="color:#64748b;font-size:12px;">কোনো হিসাব নেই।</p>`;
        return `<h3 class="pdf-sec-title" style="border-left-color:${accent};">${escapeHtml(title)}</h3>` + groups.map(([cat, items]) => {
          const sum = items.reduce((s, it) => s + (Number(it.amount) || 0), 0);
          const rows = items.map((it, idx) => `<tr><td style="width:34px;color:#64748b;">${toDigits(idx + 1)}.</td><td>${escapeHtml(getEntryDetailText(it))}</td><td style="text-align:right;font-weight:700;">${escapeHtml(formatMoney(it.amount))}</td></tr>`).join('');
          return `<div class="pdf-cat-box">
            <div class="pdf-cat-head" style="background:${softBg};border-left:3px solid ${accent};">
              <span>${escapeHtml(cat)} (${toDigits(items.length)} টি)</span>
              <span style="color:${accent};">${escapeHtml(formatMoney(sum))}</span>
            </div>
            <table class="pdf-table">${rows}</table>
          </div>`;
        }).join('');
      };

      const memberSection = (state.extras.memberDues || []).length ? (() => {
        const rows = state.extras.memberDues.map((m, i) => {
          const fx = Math.max(0, Number(m.fixed) || 0);
          const pd = Math.max(0, Number(m.paid) || 0);
          const du = Math.max(0, fx - pd);
          return `<tr><td style="width:32px;color:#64748b;">${toDigits(i + 1)}.</td><td style="font-weight:600;">${escapeHtml(m.name)}</td><td style="text-align:right;">${escapeHtml(formatMoney(fx))}</td><td style="text-align:right;color:#059669;font-weight:700;">${escapeHtml(formatMoney(pd))}</td><td style="text-align:right;color:${du > 0 ? '#e11d48' : '#059669'};font-weight:800;">${escapeHtml(formatMoney(du))}</td></tr>`;
        }).join('');
        return `<div class="pdf-block"><h3 class="pdf-sec-title" style="border-left-color:#0d9488;">👥 সদস্যদের নির্ধারিত প্রণামী ও বকেয়া</h3><table class="pdf-table"><thead><tr style="background:#f0fdfa;"><th>ক্রম</th><th>সদস্যের নাম</th><th style="text-align:right;">নির্ধারিত</th><th style="text-align:right;">প্রদেয়</th><th style="text-align:right;">বকেয়া</th></tr></thead><tbody>${rows}</tbody><tfoot><tr style="background:#f8fafc;font-weight:800;"><td colspan="2">সর্বমোট</td><td style="text-align:right;">${escapeHtml(formatMoney(mFixed))}</td><td style="text-align:right;color:#059669;">${escapeHtml(formatMoney(mPaid))}</td><td style="text-align:right;color:#e11d48;">${escapeHtml(formatMoney(mDue))}</td></tr></tfoot></table></div>`;
      })() : '';

      const saleSection = (state.extras.purchases || []).length ? (() => {
        const rows = state.extras.purchases.map((p, i) => {
          const fx = Math.max(0, Number(p.fixed) || 0);
          const pd = Math.max(0, Number(p.paid) || 0);
          const du = Math.max(0, fx - pd);
          return `<tr><td style="width:32px;color:#64748b;">${toDigits(i + 1)}.</td><td style="font-weight:600;">${escapeHtml(p.name)}</td><td style="text-align:right;">${escapeHtml(formatMoney(fx))}</td><td style="text-align:right;color:#059669;font-weight:700;">${escapeHtml(formatMoney(pd))}</td><td style="text-align:right;color:${du > 0 ? '#e11d48' : '#059669'};font-weight:800;">${escapeHtml(formatMoney(du))}</td></tr>`;
        }).join('');
        return `<div class="pdf-block"><h3 class="pdf-sec-title" style="border-left-color:#ea580c;">🪔 পূজা ও ভোগ মালামাল বিক্রয় (প্রাপ্তি ও বকেয়া)</h3><table class="pdf-table"><thead><tr style="background:#fff7ed;"><th>ক্রম</th><th>বিবরণ</th><th style="text-align:right;">নির্ধারিত</th><th style="text-align:right;">প্রাপ্তি</th><th style="text-align:right;">বকেয়া</th></tr></thead><tbody>${rows}</tbody><tfoot><tr style="background:#f8fafc;font-weight:800;"><td colspan="2">সর্বমোট</td><td style="text-align:right;">${escapeHtml(formatMoney(sFixed))}</td><td style="text-align:right;color:#059669;">${escapeHtml(formatMoney(sPaid))}</td><td style="text-align:right;color:#e11d48;">${escapeHtml(formatMoney(sDue))}</td></tr></tfoot></table></div>`;
      })() : '';

      const expDueSection = (state.extras.expenseDues || []).filter((d) => Number(d.amount) > 0).length ? (() => {
        const rows = state.extras.expenseDues.filter((d) => Number(d.amount) > 0).map((d, i) => `<tr><td style="width:32px;color:#64748b;">${toDigits(i + 1)}.</td><td>${escapeHtml(getCategoryLabel('expense', d.category))}</td><td>${escapeHtml(d.personName || '—')}</td><td style="font-weight:600;">${escapeHtml(d.desc)}</td><td style="text-align:right;color:#e11d48;font-weight:800;">${escapeHtml(formatMoney(d.amount))}</td></tr>`).join('');
        return `<div class="pdf-block"><h3 class="pdf-sec-title" style="border-left-color:#e11d48;">🧾 ব্যয়ের খাতভিত্তিক বকেয়া (মোট: ${escapeHtml(formatMoney(eDue))})</h3><table class="pdf-table"><thead><tr style="background:#fff1f2;"><th>ক্রম</th><th>খাত</th><th>বকেয়াকারী</th><th>বিবরণ</th><th style="text-align:right;">বকেয়া</th></tr></thead><tbody>${rows}</tbody></table></div>`;
      })() : '';

      const bankSection = (bkOpen > 0 || (state.extras.bankTxs || []).length) ? (() => {
        const rows = (state.extras.bankTxs || []).map((b, i) => {
          const lbl = b.type === 'deposit' ? 'ব্যাংকে জমা (+)' : 'ব্যাংক উত্তোলন (−)';
          return `<tr><td style="width:32px;color:#64748b;">${toDigits(i + 1)}.</td><td>${escapeHtml(lbl)} — ${escapeHtml(b.note || lbl)}</td><td style="text-align:right;font-weight:700;">${escapeHtml(formatMoney(b.amount))}</td></tr>`;
        }).join('');
        return `<div class="pdf-block"><h3 class="pdf-sec-title" style="border-left-color:#0284c7;">🏦 ব্যাংক হিসাব</h3><p style="font-size:12px;margin:4px 0 8px;">নির্ধারিত/পূর্বের স্থিতি: <strong>${escapeHtml(formatMoney(bkOpen))}</strong> | মোট জমা: <strong>${escapeHtml(formatMoney(bkDep))}</strong> | মোট উত্তোলন: <strong>${escapeHtml(formatMoney(bkWdr))}</strong> | বর্তমান ব্যাংক ব্যালেন্স: <strong style="color:#0284c7;">${escapeHtml(formatMoney(bkBal))}</strong></p>${rows ? `<table class="pdf-table"><tbody>${rows}</tbody></table>` : ''}</div>`;
      })() : '';

      const budgetEfSection = (() => {
        const bLim = Math.max(0, Number(state.extras.budgetLimit) || 0);
        const efs = state.extras.emergencyFunds || [];
        if (!bLim && !efs.length) return '';
        let efTot = 0;
        const rows = efs.map((f, i) => {
          const amt = Math.max(0, Number(f.amount) || 0);
          const refs = Array.isArray(f.refunds) ? f.refunds : [];
          const ret = refs.reduce((s, r) => s + Math.max(0, Number(r.amount) || 0), 0);
          const rem = Math.max(0, amt - ret);
          efTot += rem;
          const refDesc = refs.length ? refs.map((r) => `${escapeHtml(r.method || 'নগদ')}${r.note ? ' (' + escapeHtml(r.note) + ')' : ''}: ${escapeHtml(formatMoney(r.amount))}`).join(', ') : '—';
          return `<tr><td style="width:32px;color:#64748b;">${toDigits(i + 1)}.</td><td style="font-weight:600;">${escapeHtml(f.name)}</td><td style="text-align:right;">${escapeHtml(formatMoney(amt))}</td><td style="font-size:11px;color:#334155;">${refDesc}</td><td style="text-align:right;font-weight:800;color:${rem > 0 ? '#059669' : '#64748b'};">${escapeHtml(formatMoney(rem))}</td></tr>`;
        }).join('');
        return `<div class="pdf-block"><h3 class="pdf-sec-title" style="border-left-color:#d97706;">📊 বাজেট ও ইমারজেন্সি ফান্ড</h3>${bLim ? `<p style="font-size:12px;margin:4px 0 8px;">নির্ধারিত বাজেট: <strong>${escapeHtml(formatMoney(bLim))}</strong> | প্রকৃত ব্যয়: <strong>${escapeHtml(formatMoney(exp))}</strong> (${toDigits(Math.round((exp / bLim) * 100))}%)</p>` : ''}${efs.length ? `<table class="pdf-table"><thead><tr style="background:#fffbeb;"><th>ক্রম</th><th>দাতা</th><th style="text-align:right;">গৃহীত</th><th>ফেরত (নগদ/চেক)</th><th style="text-align:right;">বাকি (মোট: ${escapeHtml(formatMoney(efTot))})</th></tr></thead><tbody>${rows}</tbody></table>` : ''}</div>`;
      })();

      const counterSection = (() => {
        const cb = getCounterBreakdown();
        const allItems = [...cb.noteItems, ...cb.coinItems];
        if (!allItems.length) return '';
        const diff = cb.grandTotal - cashBal;
        const diffStr = diff === 0 ? 'মিলেছে (৳০)' : ((diff > 0 ? '+' : '−') + formatMoney(Math.abs(diff)));
        const rows = allItems.map((x) => `<tr><td>${escapeHtml(x.label)}</td><td style="text-align:center;">${toDigits(x.count)} টি</td><td style="text-align:right;font-weight:700;">${escapeHtml(formatMoney(x.sub))}</td></tr>`).join('');
        return `<div class="pdf-block"><h3 class="pdf-sec-title" style="border-left-color:#059669;">🧮 টাকা গণনার বিবরণ (নোট ও কয়েন)</h3><table class="pdf-table"><thead><tr style="background:#ecfdf5;"><th>মূল্যমান</th><th style="text-align:center;">সংখ্যা</th><th style="text-align:right;">মোট টাকা</th></tr></thead><tbody>${rows}</tbody></table><div style="font-size:12.5px;font-weight:800;display:flex;justify-content:space-between;background:#ecfdf5;padding:8px 10px;border-radius:6px;margin-top:6px;"><span>গণনাকৃত সর্বমোট: ${escapeHtml(formatMoney(cb.grandTotal))}</span><span>হাতে স্থিতির পার্থক্য: ${escapeHtml(diffStr)}</span></div></div>`;
      })();

      const inKindSection = (state.extras.inKindDonations || []).length ? (() => {
        const sumMap = new Map();
        const rows = state.extras.inKindDonations.map((d, i) => {
          const itemName = String(d.item || '').trim();
          const unitName = String(d.unit || '').trim();
          const qVal = parseLocaleNum(d.qty);
          const safeQ = Number.isFinite(qVal) && qVal > 0 ? qVal : 0;
          const k = `${itemName}__${unitName}`;
          sumMap.set(k, { item: itemName, unit: unitName, total: Math.round(((sumMap.get(k)?.total || 0) + safeQ) * 100) / 100 });
          return `<tr><td style="width:32px;color:#64748b;">${toDigits(i + 1)}.</td><td style="font-weight:600;">${escapeHtml(d.donor)}</td><td>${escapeHtml(itemName)}</td><td style="text-align:right;font-weight:700;">${escapeHtml(toDigits(d.qty))} ${escapeHtml(unitName)}</td></tr>`;
        }).join('');
        const sumStr = Array.from(sumMap.values()).map((x) => `${escapeHtml(x.item)}: <strong>${escapeHtml(toDigits(x.total))} ${escapeHtml(x.unit)}</strong>`).join(' | ');
        return `<div class="pdf-block"><h3 class="pdf-sec-title" style="border-left-color:#16a34a;">🌾 পণ্য / দ্রব্য সামগ্রী দান (সংঘের আয়)</h3><p style="font-size:12px;margin:4px 0 8px;">মোট পণ্য: ${sumStr}</p><table class="pdf-table"><thead><tr style="background:#f0fdf4;"><th>ক্রম</th><th>ব্যক্তি / প্রতিষ্ঠান</th><th>পণ্য</th><th style="text-align:right;">পরিমাণ</th></tr></thead><tbody>${rows}</tbody></table></div>`;
      })() : '';

      const handlerSection = (() => {
        const hRows = getHandlerAccounts();
        if (!hRows.length) return '';
        const rows = hRows.map((r, i) => {
          const balTxt = r.balance === 0 ? 'মিলেছে (৳০)' : (r.balance > 0 ? `বকেয়া (দেবেন): ${formatMoney(r.balance)}` : `দেনা (পাবেন): ${formatMoney(Math.abs(r.balance))}`);
          const balCol = r.balance > 0 ? '#b45309' : (r.balance < 0 ? '#0284c7' : '#059669');
          const expDesc = r.items.length ? r.items.map((it) => `${escapeHtml(it.desc)} (${escapeHtml(formatMoney(it.amount))})`).join(', ') : '—';
          return `<tr><td style="width:32px;color:#64748b;">${toDigits(i + 1)}.</td><td style="font-weight:700;">${escapeHtml(r.name)}</td><td style="text-align:right;color:#0284c7;font-weight:700;">${escapeHtml(formatMoney(r.advance))}</td><td style="font-size:11px;color:#334155;">${expDesc}</td><td style="text-align:right;color:#e11d48;font-weight:700;">${escapeHtml(formatMoney(r.spent))}</td><td style="text-align:right;">${escapeHtml(formatMoney(r.handedOver))}</td><td style="text-align:right;color:${balCol};font-weight:800;">${escapeHtml(balTxt)}</td></tr>`;
        }).join('');
        return `<div class="pdf-block"><h3 class="pdf-sec-title" style="border-left-color:#0ea5e9;">💵 ক্যাশ থেকে গ্রহণ ও ব্যয়ের হিসাব</h3><table class="pdf-table"><thead><tr style="background:#f0f9ff;"><th>ক্রম</th><th>নাম</th><th style="text-align:right;">ক্যাশ গ্রহণ</th><th>ব্যয়ের বিবরণ</th><th style="text-align:right;">মোট ব্যয়</th><th style="text-align:right;">জমা</th><th style="text-align:right;">স্থিতি</th></tr></thead><tbody>${rows}</tbody></table></div>`;
      })();

      const sigHtml = (() => {
        const cName = (state.extras.cashierName || '').trim();
        const cPhone = (state.extras.cashierPhone || '').trim();
        const aName = (state.extras.asstCashierName || '').trim();
        const aPhone = (state.extras.asstCashierPhone || '').trim();
        return `<div class="pdf-sig-grid">
          <div class="pdf-sig-box">
            <div class="pdf-sig-line"></div>
            <div style="font-weight:800;color:#064e3b;">ক্যাশিয়ার</div>
            <div style="margin-top:2px;font-weight:700;">${escapeHtml(cName || '........................')}</div>
            ${cPhone ? `<div style="color:#475569;font-size:11px;">📞 ${escapeHtml(cPhone)}</div>` : ''}
          </div>
          <div class="pdf-sig-box">
            <div class="pdf-sig-line"></div>
            <div style="font-weight:800;color:#064e3b;">সহকারী ক্যাশিয়ার</div>
            <div style="margin-top:2px;font-weight:700;">${escapeHtml(aName || '........................')}</div>
            ${aPhone ? `<div style="color:#475569;font-size:11px;">📞 ${escapeHtml(aPhone)}</div>` : ''}
          </div>
        </div>`;
      })();

      const cNameCov = (state.extras.cashierName || '').trim();
      const cPhoneCov = (state.extras.cashierPhone || '').trim();
      const aNameCov = (state.extras.asstCashierName || '').trim();
      const aPhoneCov = (state.extras.asstCashierPhone || '').trim();
      const netIncCov = inc - getTotalUnsettledAdvance();

      const coverPageHtml = `
        <div class="pdf-cover-page">
          <div class="pdf-cover-frame">
            <div class="pdf-cover-top">
              <div class="pdf-cover-emblem">
                <svg width="46" height="46" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2.2C13.8 5.1 14.8 7.5 14.8 9.6C14.8 11.6 13.6 13 12 13C10.4 13 9.2 11.6 9.2 9.6C9.2 7.5 10.2 5.1 12 2.2Z" fill="#f59e0b"/>
                  <path d="M5 13.4C5 17.5 8.1 20.5 12 20.5C15.9 20.5 19 17.5 19 13.4H5Z" fill="#047857"/>
                  <path d="M3.5 13.4H20.5" stroke="#d97706" stroke-width="1.6" stroke-linecap="round"/>
                </svg>
              </div>
              <div class="pdf-cover-badge">অফিসিয়াল চূড়ান্ত আর্থিক প্রতিবেদন</div>
              <h1 class="pdf-cover-org">${escapeHtml(getSanghaName())}</h1>
              <div class="pdf-cover-gold-line"></div>
              <div class="pdf-cover-evt">${escapeHtml(getEventTitle())}</div>
            </div>

            <div class="pdf-cover-mid">
              <div class="pdf-cover-snap-title">এক নজরে আর্থিক সারসংক্ষেপ</div>
              <div class="pdf-cover-snap-grid">
                <div class="pdf-cover-snap-box" style="border-top:3px solid #059669;">
                  <div class="pdf-cover-snap-lbl">মোট আয়</div>
                  <div class="pdf-cover-snap-val" style="color:#059669;">${escapeHtml(formatMoney(netIncCov))}</div>
                </div>
                <div class="pdf-cover-snap-box" style="border-top:3px solid #e11d48;">
                  <div class="pdf-cover-snap-lbl">মোট ব্যয়</div>
                  <div class="pdf-cover-snap-val" style="color:#e11d48;">${escapeHtml(formatMoney(exp))}</div>
                </div>
                <div class="pdf-cover-snap-box" style="border-top:3px solid #0f766e;">
                  <div class="pdf-cover-snap-lbl">হাতে নগদ স্থিতি</div>
                  <div class="pdf-cover-snap-val" style="color:#0f766e;">${escapeHtml(formatMoney(cashBal))}</div>
                </div>
                <div class="pdf-cover-snap-box" style="border-top:3px solid #0284c7;">
                  <div class="pdf-cover-snap-lbl">ব্যাংক ব্যালেন্স</div>
                  <div class="pdf-cover-snap-val" style="color:#0284c7;">${escapeHtml(formatMoney(bkBal))}</div>
                </div>
              </div>
            </div>

            <div class="pdf-cover-bottom">
              <div class="pdf-cover-meta">
                <div><strong>ক্যাশিয়ার:</strong> ${escapeHtml(cNameCov || '........................')}${cPhoneCov ? ` (${escapeHtml(cPhoneCov)})` : ''}</div>
                <div><strong>সহকারী ক্যাশিয়ার:</strong> ${escapeHtml(aNameCov || '........................')}${aPhoneCov ? ` (${escapeHtml(aPhoneCov)})` : ''}</div>
                <div style="margin-top:6px;"><strong>প্রতিবেদনের তারিখ:</strong> ${escapeHtml(formatTodayBanner())}</div>
              </div>
              <div class="pdf-cover-foot">অফিসিয়াল সংরক্ষণ ও যাচাই কপি</div>
            </div>
          </div>
        </div>
      `;

      return `
        ${coverPageHtml}
        <div class="pdf-letterhead">
          <div class="pdf-org-badge">অফিসিয়াল চূড়ান্ত আর্থিক প্রতিবেদন</div>
          <h1>${escapeHtml(getSanghaName())}</h1>
          <div class="pdf-evt-sub">${escapeHtml(getEventTitle())}</div>
          <div class="pdf-date-line">প্রতিবেদনের তারিখ: ${escapeHtml(formatTodayBanner())}</div>
        </div>

        <div class="pdf-kpi-grid">
          <div class="pdf-kpi" style="border-top:3px solid #059669;"><div class="pdf-kpi-lbl">মোট আয়</div><div class="pdf-kpi-val" style="color:#059669;">${escapeHtml(formatMoney(inc - getTotalUnsettledAdvance()))}</div></div>
          <div class="pdf-kpi" style="border-top:3px solid #e11d48;"><div class="pdf-kpi-lbl">মোট ব্যয়</div><div class="pdf-kpi-val" style="color:#e11d48;">${escapeHtml(formatMoney(exp))}</div></div>
          <div class="pdf-kpi" style="border-top:3px solid #0f766e;"><div class="pdf-kpi-lbl">হাতে নগদ স্থিতি</div><div class="pdf-kpi-val" style="color:#0f766e;">${escapeHtml(formatMoney(cashBal))}</div></div>
          <div class="pdf-kpi" style="border-top:3px solid #0284c7;"><div class="pdf-kpi-lbl">ব্যাংক ব্যালেন্স</div><div class="pdf-kpi-val" style="color:#0284c7;">${escapeHtml(formatMoney(bkBal))}</div></div>
          <div class="pdf-kpi" style="border-top:3px solid #b45309;"><div class="pdf-kpi-lbl">বকেয়া স্থিতি (নিট)</div><div class="pdf-kpi-val" style="color:#b45309;">${escapeHtml(formatMoney(netDue))}</div></div>
          <div class="pdf-kpi" style="border-top:3px solid #6366f1;"><div class="pdf-kpi-lbl">পাওনা / দেনা</div><div style="font-size:11.5px;font-weight:700;margin-top:3px;">পাওনা: ${escapeHtml(formatMoney(recDue))}<br>দেনা: ${escapeHtml(formatMoney(eDue))}</div></div>
        </div>

        ${renderCatAnalysisTable('📥 খাতভিত্তিক আয় বিশ্লেষণ', incGroups, inc, '#059669', '#ecfdf5')}
        ${renderCatAnalysisTable('📤 খাতভিত্তিক ব্যয় বিশ্লেষণ', expGroups, exp, '#e11d48', '#fff1f2')}
        ${renderCatSection('বিস্তারিত আয়ের খাতভিত্তিক তালিকা', incGroups, '#059669', '#ecfdf5')}
        ${inKindSection}
        ${renderCatSection('বিস্তারিত ব্যয়ের খাতভিত্তিক তালিকা', expGroups, '#e11d48', '#fff1f2')}
        ${memberSection}
        ${saleSection}
        ${expDueSection}
        ${bankSection}
        ${budgetEfSection}
        ${counterSection}
        ${handlerSection}
        ${sigHtml}
      `;
    }

    function buildFullStandaloneReportDoc() {
      const inner = buildPrintableReportInnerHtml();
      return `<!DOCTYPE html><html lang="bn"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(getSanghaName())} — ${escapeHtml(getEventTitle())}</title><style>@page{size:A4;margin:12mm;}body{font-family:"Noto Sans Bengali","Hind Siliguri",system-ui,sans-serif;max-width:820px;margin:0 auto;padding:18px;color:#0f172a;background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact;}.pdf-letterhead{text-align:center;border-bottom:3px double #047857;padding-bottom:12px;margin-bottom:16px;}.pdf-org-badge{display:inline-block;font-size:11px;font-weight:800;letter-spacing:.4px;color:#047857;background:#ecfdf5;border:1px solid #a7f3d0;padding:2px 10px;border-radius:999px;margin-bottom:6px;}.pdf-letterhead h1{margin:0;font-size:21px;color:#064e3b;}.pdf-evt-sub{font-size:14px;font-weight:700;color:#1e293b;margin-top:3px;}.pdf-date-line{font-size:12px;color:#475569;margin-top:4px;}.pdf-kpi-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:16px;}.pdf-kpi{border:1px solid #cbd5e1;border-radius:8px;padding:8px 10px;background:#ffffff;}.pdf-kpi-lbl{font-size:11.5px;font-weight:700;color:#475569;}.pdf-kpi-val{font-size:15.5px;font-weight:800;margin-top:2px;}.pdf-sec-title{font-size:14px;font-weight:800;color:#0f172a;border-left:4px solid #047857;padding-left:8px;margin:16px 0 8px;}.pdf-cat-box{margin-bottom:10px;break-inside:avoid;}.pdf-cat-head{font-weight:800;font-size:12.5px;padding:6px 10px;border-radius:6px;display:flex;justify-content:space-between;margin-bottom:3px;}.pdf-block{margin-bottom:12px;break-inside:avoid;}.pdf-table{width:100%;border-collapse:collapse;font-size:12px;}.pdf-table th,.pdf-table td{padding:5px 8px;border-bottom:1px solid #e2e8f0;text-align:left;}.pdf-table tbody tr:nth-child(even){background:#f8fafc;}.pdf-sig-grid{display:grid;grid-template-columns:1fr 1fr;gap:36px;margin-top:32px;padding-top:10px;break-inside:avoid;font-size:12px;}.pdf-sig-box{text-align:center;}.pdf-sig-line{border-top:1px solid #64748b;width:72%;margin:0 auto 6px;}.no-print{text-align:center;margin-bottom:14px;}.btn{background:#047857;color:#fff;border:none;padding:10px 18px;border-radius:8px;font-weight:700;font-size:14px;cursor:pointer;}.pdf-cover-page{page-break-after:always;break-after:page;min-height:262mm;display:flex;align-items:stretch;justify-content:center;padding:6mm 0;box-sizing:border-box;}.pdf-cover-frame{width:100%;border:3px double #047857;border-radius:14px;padding:28px 26px;display:flex;flex-direction:column;justify-content:space-between;text-align:center;background:linear-gradient(180deg,#f0fdf4 0%,#ffffff 32%,#ffffff 72%,#fffbeb 100%);box-sizing:border-box;}.pdf-cover-emblem{width:76px;height:76px;margin:10px auto 16px;border-radius:50%;background:#ffffff;border:2px solid #d97706;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(4,120,87,0.12);}.pdf-cover-badge{display:inline-block;font-size:12px;font-weight:800;letter-spacing:.6px;color:#065f46;background:#d1fae5;border:1px solid #6ee7b7;padding:5px 16px;border-radius:999px;margin-bottom:18px;}.pdf-cover-org{margin:0;font-size:28px;line-height:1.35;color:#064e3b;font-weight:900;}.pdf-cover-gold-line{width:96px;height:4px;background:linear-gradient(90deg,#d97706,#fbbf24,#d97706);border-radius:999px;margin:16px auto;}.pdf-cover-evt{font-size:18px;font-weight:700;color:#1e293b;margin-top:6px;}.pdf-cover-mid{margin:24px 0;}.pdf-cover-snap-title{font-size:12.5px;font-weight:800;color:#475569;margin-bottom:12px;letter-spacing:.3px;}.pdf-cover-snap-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:480px;margin:0 auto;}.pdf-cover-snap-box{background:#ffffff;border:1px solid #cbd5e1;border-radius:10px;padding:12px 14px;box-shadow:0 2px 6px rgba(15,23,42,0.04);}.pdf-cover-snap-lbl{font-size:12px;font-weight:700;color:#64748b;}.pdf-cover-snap-val{font-size:18px;font-weight:900;margin-top:4px;}.pdf-cover-meta{background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px 18px;font-size:13px;color:#1e293b;line-height:1.8;max-width:480px;margin:0 auto 14px;}.pdf-cover-foot{font-size:11.5px;font-weight:700;color:#047857;letter-spacing:.4px;padding-top:10px;border-top:1px solid #cbd5e1;max-width:260px;margin:0 auto;}@media print{.no-print{display:none!important;}body{padding:0;}.pdf-cover-page{min-height:268mm;padding:0;}}</style></head><body><div class="no-print"><button class="btn" onclick="window.print()">🖨️ PDF সেভ / প্রিন্ট করুন</button></div>${inner}</body></html>`;
    }

    document.getElementById('pdfReportBtn').addEventListener('click', () => {
      const container = document.getElementById('printReportContainer');
      if (container) container.innerHTML = buildPrintableReportInnerHtml();
      const win = window.open('', '_blank');
      if (win && win.document) {
        win.document.open();
        win.document.write(buildFullStandaloneReportDoc());
        win.document.close();
        setTimeout(() => { try { win.focus(); win.print(); } catch (e) {} }, 250);
      } else {
        window.print();
      }
    });

    document.getElementById('downloadReportHtmlBtn').addEventListener('click', () => {
      const blob = new Blob([buildFullStandaloneReportDoc()], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `raygarh-kirtan-2026-report-${getTodayISO()}.html`;
      a.click();
      URL.revokeObjectURL(url);
    });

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

  function initCollapsiblePanels() {
    document.querySelectorAll('.panel-card').forEach((card) => {
      const header = card.querySelector(':scope > .panel-header');
      if (!header || header.dataset.collapseInit) return;
      header.dataset.collapseInit = '1';
      if (card.closest('[data-rep-pane="dues"]')) {
        card.classList.add('collapsed');
      }
      header.classList.add('collapsible');
      const icon = document.createElement('span');
      icon.className = 'panel-toggle-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = '▾';
      header.appendChild(icon);
      header.addEventListener('click', (e) => {
        if (e.target.closest('button, a, input, select, label')) return;
        card.classList.toggle('collapsed');
      });
    });
  }

  function syncHeaderOffset() {
    const hdr = document.querySelector('.app-header');
    const main = document.querySelector('.app-main');
    if (hdr && main) {
      const h = hdr.offsetHeight;
      main.style.paddingTop = (h + 12) + 'px';
      const subTabs = document.getElementById('repSubTabs');
      if (subTabs) subTabs.style.top = (h + 4) + 'px';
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
  initCollapsiblePanels();
  syncHeaderOffset();
  window.addEventListener('resize', syncHeaderOffset);
  registerServiceWorker();
})();
