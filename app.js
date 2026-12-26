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
      { id: 'inc_bank', bn: 'ব্যাংক উত্তোলন', en: 'Bank Withdrawal' },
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
      handlerNote: 'কোষাধ্যক্ষের কাছ থেকে নেওয়া টাকা ও তার ব্যয়ের বিবরণ দিলে বাকি টাকা দেবেন বা পাবেন তা দেখাবে।',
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
      lblCashierName: 'কোষাধ্যক্ষের নাম',
      lblCashierPhone: 'মোবাইল (ঐচ্ছিক)',
      lblAsstCashierName: 'সহকারী কোষাধ্যক্ষের নাম',
      lblAsstCashierPhone: 'মোবাইল (ঐচ্ছিক)',
      lblAcctSection: 'হিসাব পরিচালনা ও মূল দায়িত্বপ্রাপ্ত (ঐচ্ছিক)',
      lblAcct1Name: 'হিসাব পরিচালনায় (১)',
      lblAcct1Phone: 'মোবাইল (ঐচ্ছিক)',
      lblAcct2Name: 'হিসাব পরিচালনায় (২)',
      lblAcct2Phone: 'মোবাইল (ঐচ্ছিক)',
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
      lblAcctSection: 'Accounts & Operations Team (Optional)',
      lblAcct1Name: 'Accounts Lead (1)',
      lblAcct1Phone: 'Mobile (Optional)',
      lblAcct2Name: 'Accounts Lead (2)',
      lblAcct2Phone: 'Mobile (Optional)',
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
      acct1Name: typeof savedExtras.acct1Name === 'string' ? savedExtras.acct1Name : '',
      acct1Phone: typeof savedExtras.acct1Phone === 'string' ? savedExtras.acct1Phone : '',
      acct2Name: typeof savedExtras.acct2Name === 'string' ? savedExtras.acct2Name : '',
      acct2Phone: typeof savedExtras.acct2Phone === 'string' ? savedExtras.acct2Phone : '',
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

  function getEffectiveCategoryId(e) {
    if (!e) return '';
    if (e.type === 'income' && !isEmergencyFundEntry(e)) {
      const pTxt = `${e.personName || ''} ${e.expenseType || ''}`;
      if (e.linkedBankId || /ব্যাংক উত্তোলন|bank withdraw/i.test(pTxt)) return 'inc_bank';
    }
    return e.category;
  }

  function isEmergencyFundEntry(e) {
    if (!e) return false;
    if (e.linkedEmergencyId) return true;
    const txt = `${e.personName || ''} ${e.expenseType || ''}`;
    return /ইমারজেন্সি ফান্ড|emergency fund/i.test(txt);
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
    let rawInc = 0;
    let rawExp = 0;
    list.forEach((e) => {
      const amt = Number(e.amount) || 0;
      if (e.type === 'income') {
        rawInc += amt;
        if (!isEmergencyFundEntry(e)) inc += amt;
      } else {
        rawExp += amt;
        if (!isEmergencyFundEntry(e)) exp += amt;
      }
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
    const bal = rawInc - rawExp - bankDep - advOut;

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
    state.entries.forEach((e) => { if (e.type === 'expense' && !isEmergencyFundEntry(e)) allExp += Number(e.amount) || 0; });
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
            meta: `${state.lang === 'en' ? 'Fixed' : 'নির্ধারিত'}: ${formatMoney(fx)} | ${state.lang === 'en' ? 'Paid' : 'পরিশোধিত'}: ${formatMoney(pd)}`,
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
    const items = state.entries.filter((e) => e.type === type && !isEmergencyFundEntry(e));
    const total = items.reduce((s, e) => s + (Number(e.amount) || 0), 0);
    const container = document.getElementById(containerId);

    if (total === 0) {
      container.innerHTML = `<div class="empty-state">${escapeHtml(t.noEntries)}</div>`;
      return;
    }

    const map = {};
    items.forEach((e) => {
      const cid = getEffectiveCategoryId(e); map[cid] = (map[cid] || 0) + (Number(e.amount) || 0);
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
    const list = (state.waMode === 'today'
      ? state.entries.filter((e) => e.date === today)
      : state.entries).filter((e) => !isEmergencyFundEntry(e));

    let inc = 0;
    let exp = 0;
    const incGroups = {};
    const expGroups = {};

    list.forEach((e) => {
      const amt = Number(e.amount) || 0;
      const cat = getCategoryLabel(e.type, getEffectiveCategoryId(e));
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
      mLines.push(`   • ${toDigits(i + 1)}. ${m.name} — নির্ধারিত: ${formatMoney(fx)} | পরিশোধিত: ${formatMoney(pd)} | বকেয়া: ${formatMoney(du)}`);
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
      sections.push(`👥 *সদস্যদের নির্ধারিত প্রণামী ও বকেয়া* (নির্ধারিত: ${formatMoney(mFixed)} | পরিশোধিত: ${formatMoney(mPaid)} | বকেয়া: ${formatMoney(mDue)})`);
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
    const ac1NameW = (state.extras.acct1Name || '').trim();
    const ac1PhoneW = (state.extras.acct1Phone || '').trim();
    const ac2NameW = (state.extras.acct2Name || '').trim();
    const ac2PhoneW = (state.extras.acct2Phone || '').trim();
    if (cName || aName || ac1NameW || ac2NameW) {
      sections.push(`──────────────────`);
      sections.push(`✍️ *হিসাব ও দায়িত্বে:*`);
      if (cName) sections.push(`   • *কোষাধ্যক্ষ:* ${cName}${cPhone ? ' (' + cPhone + ')' : ''}`);
      if (aName) sections.push(`   • *সহকারী কোষাধ্যক্ষ:* ${aName}${aPhone ? ' (' + aPhone + ')' : ''}`);
      const opsList = [];
      if (ac1NameW) opsList.push(`${ac1NameW}${ac1PhoneW ? ' (' + ac1PhoneW + ')' : ''}`);
      if (ac2NameW) opsList.push(`${ac2NameW}${ac2PhoneW ? ' (' + ac2PhoneW + ')' : ''}`);
      if (opsList.length) sections.push(`   • *হিসাব পরিচালনায়:* ${opsList.join(', ')}`);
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
    const lblPaid = state.lang === 'en' ? 'Paid (Auto ৳)' : 'পরিশোধিত (অটো ৳)';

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
              <label class="member-mini-label">${escapeHtml(state.lang === 'en' ? 'Returned to Cashier (৳)' : 'কোষাধ্যক্ষকে জমা (৳)')}</label>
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
    let rawInc = 0;
    let rawExp = 0;
    state.entries.forEach((e) => {
      const amt = Number(e.amount) || 0;
      if (e.type === 'income') {
        rawInc += amt;
        if (!isEmergencyFundEntry(e)) inc += amt;
      } else {
        rawExp += amt;
        if (!isEmergencyFundEntry(e)) exp += amt;
      }
    });
    let bankDepAll = 0;
    (state.extras.bankTxs || []).forEach((b) => {
      if (b.type === 'deposit') bankDepAll += Math.max(0, Number(b.amount) || 0);
    });
    document.getElementById('repIncome').textContent = formatMoney(inc - getTotalUnsettledAdvance());
    document.getElementById('repExpense').textContent = formatMoney(exp);
    document.getElementById('repBalance').textContent = formatMoney(rawInc - rawExp - bankDepAll - getTotalUnsettledAdvance());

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
      const ac1N = document.getElementById('acct1NameInput');
      const ac1P = document.getElementById('acct1PhoneInput');
      const ac2N = document.getElementById('acct2NameInput');
      const ac2P = document.getElementById('acct2PhoneInput');
      if (ac1N) ac1N.value = state.extras.acct1Name || '';
      if (ac1P) ac1P.value = state.extras.acct1Phone || '';
      if (ac2N) ac2N.value = state.extras.acct2Name || '';
      if (ac2P) ac2P.value = state.extras.acct2Phone || '';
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
      state.extras.acct1Name = (document.getElementById('acct1NameInput')?.value || '').trim();
      state.extras.acct1Phone = (document.getElementById('acct1PhoneInput')?.value || '').trim();
      state.extras.acct2Name = (document.getElementById('acct2NameInput')?.value || '').trim();
      state.extras.acct2Phone = (document.getElementById('acct2PhoneInput')?.value || '').trim();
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
      lines.push(`মোট পরিশোধিত: ${formatMoney(totalPaid)}`);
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
          category: 'inc_bank',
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
        if (state.extras.handlerReimbursements) delete state.extras.handlerReimbursements[key];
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
          const balTxt = r.balance === 0 ? 'মিলেছে (৳০)' : (r.balance > 0 ? `কোষাধ্যক্ষকে দেবেন: ${formatMoney(r.balance)}` : `কোষাধ্যক্ষ থেকে পাবেন: ${formatMoney(Math.abs(r.balance))}`);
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

  const RAYGARH_LOGO_DATA = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAVQAAAFOCAYAAADZ3+VIAAEAAElEQVR42ux9d1wc1/X9ue/N7sLSQaBi9S6h3rtAxbLc7Vib3pzi9PbLNz0B0hMnju3E3XG3ZS1W75UikJAQQg0VOhJCBUSvu/Pe/f0xu4Dc4iR2Yjtz+CxISCyzZc7ccu65gA0bNmzYsGHDhg0bNmzYsGHDhg0bNmzYsGHDhg0bNmzYsGHDhg0bNmzYsGHDhg0bNmzYsGHDhg0bNmzYsGHDhg0bNmzYsGHDhg0bNmzYsGHDhg0bNmzYsGHDhg0bNmzYsGHDhg0bNmzYsGHDhg0bNmzYsPG/g5SUFNH7qw0bNmzY+BfAzAQAUsrr/m7DxvsBhv0U2PigwOv1SiJSp/LPzWqsq386JMTxMBE9zcyCiLT9DNn4b8NOmWx8YCLToqIiZuaQ8wVlLz7xuycmnjl87mFmHkVEzClsv5dt2LBh4x0RqpclABzbcOzZX96RwtMwueOrs7/CuS/lbgpGr/azZMOGDRvvINUHgKrj1bf/7ZsP8Y1ysfnRsNv1CkryP/jZP3BdQc3dvUnXho3/Fuwaqo33fapPRJqZo7c+uO7R3enb2aUdZPgExckIcXx3AU+cNeV3zLwzlVI7Av+f7WfOxn8Ddt3Jxvsa6enpQgjBh9fnPLtn3e4b2mvbtVOGCtPPkMIlGi7V6/3b9o8+uuPkX35Jv9SZqZl2lGrDJlQbNl6PjJQMw+PxqLL95/7foZ15d57KPWXGOmIlKQENiS4TcMswmbc7xyzcffhL1XnVn0xOSzYzUjLszMuGTag2bHSn+ikpIjkt2WTmhMJ9BT/NfS1bxYhYKfwSBiQECIIJUhsI8YeIfa/u0kX7j6Uxc9/a07XMtujfhk2oNmxYddNMQDCzcejV7JdyNmbGmNcUQjmUiAlEgEGAA4BgiXAjUjTW1Ov8XXkjTm049hNPukdlIsl+b9uwCdWGDaRDJKelmWd3n/jD/teylp8+cka5nSESmiE0wdASkgWICUwEqQixMlzmZR1QBVkFX+JqnpqclmzaUiob/2nYtSYb7yt4vV5JHlIXTl1Ysvv5Ld/bvzXLjHJGGVorSBYQr4sBWGsADCEEsU/T3s27QweMGeBl5qlIRbvd9bdhR6g2/mdT/fT0dDBz5Ons40/seXUnUyeEwQ5IHQw2rx/dJxAAggIQIt2ipuyCeXBbzsiTW46lUBrZXX8bNqHa+N9EZmamTE9PV8c3Hn24cEfByLYLrSqcIgUpCUFBXuTXEWrgM0sY7ESCM04W7D6kCvcc/g5X+WbYqb+N/yTsN5qN9wUyUjKM5M8nm1cPVXtyNuf+ep93j4qiSIOUA0wCDIaVuBOIem4WxRK0IAgAITCI/QqXLl+S7j5hi17Y+spLiemJXUgCZWVl2am/DTtCtfGhT/WDEqn+eQfzHtu7fjuHmEJISFDgTUpMCH6AKRCbEhgEAkMyQzJBa0KUK0pcrbxiHs06Pvbc3tMPUxrpxMRE2+bPxnsOuyll479NppSenk7MHFKw5vDq/esyYlvP1+toI1r4TT8IEhQY0bdiULou8beiVA2y7gsMwG8yopyxxsHtOWrouKGfaSq99mrUyLjtts2fDTtCtfGhRmZmpvR4PKp8T/l3Dm7PXXz64HEzRoQKKEBYNAmwAjPj9Q2p69/GgYiVAT8IQhsIaQX2p+/hgozCPzgcDqR70olhG1LbsAnVxocQXq9XJicnm3yNJxzLL0jZuXG7cjtDpSIGswBBgKABqLekUnDvEoAIkCqBFSFUuGXFmTJdsOPwxJId577pSfeozBS762/DJlQbH8JUH+kAMzsyN+55PDN9bwgaAekPIRNOcKB+alVJGe8krLQaVQJCA2CGhkCYI4Ly9+bowtxDqcw8KDkt2bTNqG3YhGrjw5fqp3vU2Z0n0o7uyJ9/rrBYuYVbOvxGQHNqCfatt2jwbdrTpCe2biAGB3T7BIKEgGCLhBkMJzmE2eLnA1tyYvNeynmemZ2ZyBT2Liob7wXs9MfGfyXVv/XWW9XVs9dW5mzKfHz7c5tNN1yGkw2LKBFsNhHYskEBejWkrg9Le74b/Fnrm5bkX2sNhxEiLl24aEZER45IiEtom/LZafuTkGQ8n/W83aCyYUeoNj4UqX5o7racP+317mGXzxBuOCEC0iiQtN6a3NNswj9I+oPDpRqADvwssQEBJ2AKhJBb7l63RxfmHP85X+MJdupv472ALZuy8Z9N9VMzpSfdYxa8mvdQ/qac8Q1ltSpWRkqtGZo0QAKke4iUeuJPvH5KqjeRAujVv7fkU8QEESBlp+Gm5pYm3r1+T1ifAbFPMfN8AECa/ZrYsCNUGx/E6NTLMjkt2aw7WPORA9uyvnQ8O9+MMcKkMgEFQAmLMq3ufu+olN72DUxvxrLEQKCZJQCQZkQYYeLM4VOqYO/hObUFF28mIm3vobJhR6g2PnhkmsKCPKSYedRrv1z99O51O3UInJKUBMEJYg3SPkt2+gYSfeuJUe71r72j1ev/TGANSE2IMsLp4K4cPXDMkEeYOS+VUuttRyobNqHa+OCQqVU3JcNhIPPFfS/v9O6I9rf5VbgRJrSSVmrPVo+ewG+V3b8lob5dGaCbmImglYYBQzRdblB5O3IHDx019Nk0pN2WmJ4oYQXJNmzYKb+N9zcyMzMleUid3n3824W7Ds+8WHTejJaxEiyBwOioxXv0nr0lhSY4tAGndiJORMszuSfVicwjt3aeu3azx+NRbDtS2bAjVBvvd3RPQ1Xz1HXPrP71gS3ZOlpGSwMSijU4oBkFGETSSs+hA99796SiBECSBDPDgRCEskn7N2XyoDED/8rMualELXbqb8MmVBvv61SfiDQzh2U9mbE6y7s3XHSRdgonsakhJIOUCvCmCIyRvjfHQmAQMTQRNAjh7khRe+Wa2rc5a3j0gPhH04g+mZSaaQAw7VfOhk2oNt53SE9PF8ysj68tfCZ7beaY8lMVKsGdIE2lQRC9XPgZFs0p9ExGvTvMGpRSqcAfiCxRFfs1Ip1hsiDjsDl05NBPNB6q2Rw9q/+r7GVJHrLrqTb+Jdg1VBvvCTJSMgyPx6MuHK76REFmvid3134zUkZL1WU1oCyXfQNv7Oa/NyFqkFgJDM0MNjWkTyCcIsTOdbv0/tzDf2TmgalFqcxsC/5t/GuwC/E23n3ySmExLG0YM3PM3ld2bHrt8TXukE4HuRFKmruHQ62vHAwb32a89N/L9bu/EAV2UDHArAEWEMJJdS3XFAvE9E3oG/fRL35sfVJSknz+eXss1YYdodp4P6T6iekEQB9ff/jx/F0H+3Zea2U3hQjWFrVZc/q9xkpZvjdk+nqiZwaYrXIDOUAkISEQL/sYx7OPqfxdeZ/lMt/M5GR7D5UNm1BtvB+iUy9Lj8ejLhRUfbkgq2BV4f6jZowzSjIzTKGtkFT3noAKkut7+1bsNTwVuAloMqHZBycMuLoMytu2H1l7Mp5j5rCA34DtSGXDTvlt/JfIlFnQBGJu58F7X9y5YfOzGxyyQwihJJE2IGEEItTeTEfvaVz61rYqZFn/sQIxw2EIqr1yRblDIvrGR/ajhT9ZuMd2pLJhR6g2/ltkSqlJqUJKyTmrs57IWLcnwne5jUN1CJG2Uusee733xRGDtIBgCbCGNhXCZbjI2Jqp8rPzf9RypiXJXkFtwyZUG/8dpEOkZaWZ53afeThvx4GbKo+XmxEyUkpTwgkJIgaTifdMaPovha89JQcBA1K4iDtAe1/bQ/mZeU8zc2jwYmG/wDbslN/GfwRer1dO8ExQtccvL81av++RnS9vVW4zRLrYSSLgow+y6qTE4jqH0/8qUwVWphARBEloBhzSRXW1taYr1NUnPiKuddGdSbYZtY13DFvYb+PfTvU9Hg+YOX7Ho5v/vvnljYx2k5wylBRrEAUnoMRbEuh/M2ZlIggtAQaksAxUQqVLZm7bp/qOSvhx18XWXa4bwo9yCgtKs1dQ27BTfhvvITIzM2V6ero6tiH/T9mbs4Y0XKxT4UaUIG1ABGbnEVi0J/D+G5MnDoj+hXWEAMNBktDux4Ht+yMPZxQ8IaQISsFs2LAJ1cZ7FN15WSYnJ5vXiq6uzN+X/8nCjAIz1hVnwBQAHAAIItDSZ3D32r3X3/7rj4MADbaMWpggNBBlRMqqkxXm0b1HZlRmVn7B4/GojIwMO6OzYaf8Nt4DEkphERjTTNj24IZHcjdmiUgRwQ7lBAKxKAf0noEBeryfevzB6LR32UEQAWSAICCIEUZumbV+jx4yctCD3NSZQ1Eh55hZENmpvw07QrXxLiMtLU2fTD/64KEtB4Y1X2jUbg4V7OtJ8RlBAykCE+H93Cvv7veztYIFmhAmwkg3+jlnfUb40S35DweNsgl29m/DJlQb7xK8Xq+kX5Iuy634Uc6uAx8/lnXMjHBESOULmjRp9LjgiZ68+n3GqNetnw7UHwgMYg0woE2NMFe4LC48ZxbsPXpjZVb5j8lDal/KPjuzs2Gn/DbehVQ/YG/HdTxr3dNrf7f11Y0qSroN9gPEIrC+JLAYisQbc+z3sX2zdXgEZqviq6AhpYFQ4ZabvJt0zLD4nzDzaiKqtLv+NmxCtfFvIx3pMBwGMjbv/dX2lzez0S5hCCMgixLdm0ze4Lf/PjTC57eKWgOfDDjAfoZLhlJLa5PK3ZoRNmT40D+CsCoTmTIQituwYROqjX89Oj275/QPN7+w4cbKokoVL+Ml+2Wgm89vSKc/cI8RCoBlgM0QlvDfVIiS0caZI2fUyYPH7rly5Mrdfaf3XWebUdt4Pewaqo13RjRsrYHuqu6amrM589eZ6/epGBEppF9YnXEmawrquhvecHu/w9q+GpjqQrDuKyC0gRhnDGVvyNb5GXmPMXO/VE8qp6Sk2OeQDZtQbfxTZEqplApmDt21cXd6xpYsQ7SBQtggQEOTwodl2p0gAQ5eIAAKPD5FGpKdovFiM+dsyUk46D34cBrSdGJiot3yt2ETqo13jszUTJmGNF208WRq3sacEQ2V11R0aIwwlSWPMpi7naT+0e2DQao9BYDuMgYTtE/B7QyVR/cfUUWZx1Y1F9bd5fF4FKfYK1Ns2IRq451FpzI5LdmsO3L5rsJ9h39wal+BGSOjpOnTYCHBJCECfMLv4Pa+f7yBjyC1EhMkJJzsgKEloBTcOoQObM7i/P2H/87MfVKRCjv1twHYblM23o5cUlhQMjEz35Dx8p6tax9dE+JqN8hgg6AZRAEXKSJ8mLfZMyyDPyvKJjgMJ9U2XtNasTsuKi7mo1/5+KbMr2eKtPQ0tt81doRqw8abIj0xnZiZ9q/JeWH3hn19Gutb2ZBuIVhAwmE1bQIz8B9uBKlUWqbUJiFSRIsjmQWqIKPgXl9p+3zykLLNqG3Ysikbb4qMjAwjOTnZLM0u/Vbh3iNLzhw8ZUaJSENpbTVuAqGbIEDyG1SnH64IlRhMgNAMAYJmwBAGkQ/I2pIpB40d+CQzT0ulVD8zExHZkaqd8tuw0ZPqD/v8MMW1PGbP6u2rNz7zmsPd5RShcBJIBFJ9S8YfFBh9qAlVvE5fSwTNDHIY4lLdZSUk9Y2P7hPmeeVjO5LYNqO2U34bNoLkwUzpp61U/+DmfS9lb82K5A7mEOGyli6TdQ3u2Q9F4A8pmQbtBywJlXXRCMrDBBOggKiQaHl470F1Ivf4d9vL2hfZe6hsQrVhowfp6cKT7lHnNp+6P2db7ozqc9VmlDNGCnaA2ADp/z3ZJTN33wKVDggwHCC42IDLL2nnmq2cuzP7OWaOLvIU2YL//1HYomQb3fB6vdLj8ai6kw13b3jmtbVrHl2t+rriBXUykY8C45hW4bR3lfDDWjFkAjRb2bvoNnrRAZLVYNJQBAipUO9vUIvuXCpXfubWJybfPe0rzCyJ7LFUO0K18T+b6q/yeDQzhx3cm/nEbu8OjlBhpNp8RIoAIaxaovjf6reIwJrBN3nGwAAMCDhMgRhnrMzelmUW7s+/r/10/WIiu+tvE6qN/1lkpmZKAvj05oLf5W/P7dN8sUGHsUtILaEVB+z3/0fTOKJe0rCeuS9iCtSUDQhTwuGTInPjXs7NzX+UmWOCFyr73fW/A/sKasOSSH0+2TxfUHHT/vX7Ht732j4VIaKkoQ0IGN1RWs/H6xnnQ1o7outJ9XpCDdinEAFEYCY4hIOu1l9W4RERfWNjY/XiW5P32Cuo/7dg61DtVJ+ISDNz7KY/pf9lz9qd7DAlCQDEPWOYQd/o68nlf/Q568W1wchVEKBJIs7VVx7dcUCNGDnwq1zT+RINCDkdrE3b7zY75bfxIUe6J11IKfXh9P0v5WzaP7b5YpOOFBFCaAFmAl7X4bYRjFFFYMBB9Ny0gMM0iBoUDm3NjT60++BTzExFRUVsp/42odr4sKf6KSmGJ92jivcVpx7aemjliZwT/jhnH0mmVRfk7pHLwFei//no9G2jVmZAA05HhDx7vMzM33NkXsW+kl+l/TJNI90+1+yU38aHOdUXRGRyHY975cGXfrR/fbaKNqINmFa0JUl0C/dtvNPIlaBZQZsMh+GSO9ftUINHD/tpa1lrNg2nXbbDvx2h2vhwkimlpqYKZnbsXLPlyV2vbHGhWSPEdBJDQAtLcSrfxHH/rW4fSoJ8B483+GfiQG2ZJAgMJxmk2kzsTN+Fw3vyf8rMlI50u+tvE6qNDxsyMzNlWlqaeWZb0ffzdh5ccL680gw33FIIac3pA2CID+1I6XtKwkQQLMEmI8IVKUtPlajTBwsXXcm79EmPx6MyMzNtZY2d8tv4sMDr9crk5GSTr/CUl//43M8P7TygokW01KY1Tglh7VCy+lHXL96z8Q9z/kAKQDC0A6w0whAqcjZn6uFjhj3EzBlEdDFQbrGlVHaEauODnuoHOs799nl3vpyzLjPU0SXIyU7SQa1pcJsHk02l/9KTbJlRG+yAVA6EIIRa65p5/9bM2KPpuU8ws0hPT7dD/w8p7PTjfwhJSDI+n/Z5dVviTa9kvrZ7QXFBsRkpo6SAAYsGrCirt87SPvPfeWRK1CP77177wowQp1NcvFit4hL6jBk44IYTM5fOOc1elrbDvx2h2vigBk5eazfU5QNVXynYnXfb4T0HTHdomMFkgGAAUFBQYCgIZhBr2DHqO+TTYLMqkMRrAlRwIIIE2DQQaropc12Gzs/Ie5SZ+9srqG1CtfEBhdfrleQh5atom5Ofefgvezbs0m4RKoUfgNJQrNDjyieCLsp2fPpu1QDAcEinqL1cx/u37+9buPHwX9OQplMTU+0n2CZUGx+o0zkg02FmOrT78IPbX9oW4qvrYod2EZmA0NZMugg68QNgFm8g1OAIKr/uw8ZbRK2BIQgBETCjFgiXkbIg66g6uPPwR6qPXvmavYfKJlQbHzBkpmZKj8ejijPOfvnQnrzZFacrVYQRJbUZWDgHhsGA1EECFXZc+m4SKwKzZlrA0A64fC7KeG2Xzt+R81tmvqGoyDaj/jDBvjp+uKNTMSx5mOJOHrXrxe3rd768XbqVW0h2ErGEhIAMRFEMyzUJb3CV4jfQA6Ct6JRso5Q3ZdA3/LXneTWkpJbWJt3Z1hbaJyJ28Ce++WlvalKqtB2p7AjVxvs81U9NTQUzy4w1e705mzLd3ORHCJykObAnCQLMEiYRlCAwsUWWpMHQADRADC0AkwDdPSLEYNLQxGDYzavrCPQNU1UEwcJSADAHVlCHyXNHi9TpI0V3dVS0JNl7qGxCtfF+RzpEWlqaPral4IGcLRlTys+WqVBHqFDaBMOEEgqmUFCkwKRAUAD5wcJvfSU/NPkDdEnWZyIQMQQJCBaQOriszybUf+JSBwGBELho//Ysmbf34NPcyv1sRyqbUG28X0/ZQFe/40zripPZx76Vty3XjIBbkLJ2IQmh4SANARMkNQQUBBSIJQQbIJaQ5IBBDkhY/w7ycZtuMFu5QTdzC/vQZemESFsGy3aj6p1FsIGLUbgMF1eLr5iHdxwacTLr+F/T0mxHqg8D7NHTDxlSUlJEqhXtDNz50NZndq3erh3tQhhCktAEMggKXfBpzYq17tSarbSdwIG3gwEJwYIMIYVhEHWyn7WTafzkRCO+fzzYD1SeLcOV8itwameg2moT6TugU+t5IgF/FyPCiDQO7cgzB4wceE/96au30njaYl0MbTNqm1BtvC+QlJQkkpOTzeVjl/5538Z9A65V15rxzmiDTAlhGPBRp27xt2jDEWK446JldFwUYuJiEOZ2A8RobmpCc2MT6q81oKW5BZ0dHWafQX2N2z91p5oybeqDAwcO3KtafbevfuT5r5SWlKpYESsVcyDtp9dTx3uaOr85Yb3PCZWFZdZNBGEytN8UmRv3YdDwIX9i5szU1NT2wBYF+wplE6qN/26qz5KSyaw5XPmpNY+le45kHDKjZaTB2nqlm80WFdY3XM6ZsUjcMHJw+w0jhheGRIdtkkS1EWFuQ0jpq2+4Rq2tbX2h9U1XL16eUlVeGT10zFB9x713fzRyaORah9PA5j9uSik4XgAJRWATPVVUCkS6li/Au1URfHNqeeM3+U0UB+8HWmLqIXuCAQGGgNX4CzWcoupMpcrfcXjMkGEDv5GWlvb71MRUCcCOUm1CtfHfTPXJQ4qZB7+U9vxju9bu5DAKky7hgp80d4o2TFwyWc5cNvvcpJkTHxmyZPRWIip/m7v8AzNHXj1avVxKozpyaOQh7yqvHHfviJ9vf2nr7JoL51WcjJRSMQQAk6zNqFbLRQes/+yS4BsInnqWHFrCf4kwI0xk7tynRkwc/GtfadseGkkFtiOVTag2/lsREJgykSlSOVXkvJD5zD7vnnA0KxVmhEufNhnRAjetuo2S7lry1zE3jv8JEbUCADPHNRy/Oq64uOyWhobGWZ2dHUafiGh/TFzM3lGTR++8fPnyuf7TB60FgJTFKcZH137UXLPolZuPHTsNzQ7F0im1doDYAaYuS5fKCswCRDaZvn3UbW1KhQZccJDZ3oE96Xtkn359/yKkWJieni4YTAQ79bcJ1cZ/FJkZmTI5Odk8Pf/Ur47sPLz06tkaM84Va7SrTlbhmlfd91EsvXvZN/vP6P9IgEjlmW1FqRt/+9qXC3KOJFw+X4vW1g44TB9CDRdcMaFLo8cl/DbpoytKmXk6MtH+ZPGTtC91n5FgJNxvfM71YObGfQOKDpxQ4awoTEKQUt1JvyBrRJUgYPsBvAmZwppH02xFqJKBcCNMlp2uUId25y0o2XbueyNWjHrA6/VKeOzU3yZUG/+56DSwG6r5XPPCtX/3/iB7814VGxIpSRNzCKs77r1b3ui5+eMJU+LWAADX8bjMv2c8lLtt//KCzDy01bf4FQxtwEUxYKHQQiVVDWqwMdrpIHkcQCclk9nrV6Yzc87QYQMfKZySf1fG+n24VtOgoqRbCBbETAAxBHN37ZDe842pHyyVAXcfrQCYIVlAaEKEI1zs3bJPDRh7wx/5oi+fbnDm2CuobUK18Z8j0+A0VNTOv219LuO1nU6Hj7TT6aBrHY0q6e7lxpI7k38QJNOacxdu3vryRu+OF7aFFZ884wt3RzqnTJvpIClwtbYWTTWXESZdZpy7n1x2x81XFty+4MtE5OP69sGnjp693+EMKR6zcNzviegSM68aNnb4XX2HD/7FgZ0HJp7MzIdDOXSIDBPa1GBiaPZDkLCWLbMVrzLLN1Df2zWvgh1xK03uTZ8iQE5BM1LulU6//2NU3f2YAo9GMdzsIpN9yN97SA6fPOo3ICyKL4q3Q3ybUG38R2BNQ6m7p9/6wP5Ne4dfKa82+7j6GM3tLWrEpFFy3vL5GSOWjrkfALiJx6x96tUX0x/xhtVUXPSNHTPCueyulc0jxo/+KxlUffXqFU9Jwdnk3L2ZxoJblmD+jQtSiaieBOHA7rznt7y8OcntisCSc8uS+Cp/i4gKAbzGzDsGDu//84Gjbvhu9rp9jraaRn+4jDAgJBnKbxEGEwAJJrII8p8sAzD3OF1R4HP3PdAH2wqbyHL0DliCIcwRKouPn1U527IWVu0v++qQBSMes6NUm1BtvNfRaXAa6lzjsvTHV997fN8RFSOjDSiBLqnEpOSpHTM/Me+76vOKmNm998ltr25/YXPs5YpLvvFjJzhv/8zKkpu/d8/tFEJnA3f5+LWjV1eOWzD2V864sEtDZw1+AQAqD5Z+df3T3qSDm3N9IQijmuOXF5SWnMmqyir9xeBFI54loiYAP2woadk+bOSQRw5vzBp/LPcUTL9QEdIlBROIDWiS1noV4jek58x8ncnK6//++nSZwD0Sqe5GeM9SwQ9iG4fBIAYcLGH4DLFv3W49ZNjgP/PVrkOU4Cq0SdUmVBvv1cmXwiK1KJWZOXrPg1ue37dmDzuVi8iQaDXbVJ8x/WX/MQPzKUQcB4Cz207+6vD2g1NKTpzzDR4z0nn7V++5ePO3Vi4noqoAgYX5GjHGFUPbDaex3fSZQWJLePm3L/5iz4Y9OkpEGG4ZIS6W1ui1j56PuFJ6+S8zz87+DF/zfZ3inAdjRkVkMvO8ESOG/Gz4lCPfzNmW6yo7V6rCpFs4jVAiP0PCAcebujG9XWTaE9EyVPdoqwjYDF4/6iq6d2F9IONVIaFNE2GGm2pb6nX2xuzQwcOHPkBCJNnv+g/IS2g/BR88ZCJTpKWl6cK1R/+WsSFzQGNNo3YIlzA10AmTh4wahOHjh28BM3ETjz6079A3DmUcMvvExcs7PnunufCepI8TURUDxDW+6bue3V7w4qMvFOTsOvAT02di20PbXMxMTedbJ/m7VL+WlnahlGYpDbidbhHqD+P967LM1X94burff/1U1rGtJx9g5jAiahp926T/+9T3Pz/v09/41OYbP7Jcthqt1OC/pqRbAUYXNJnggKidoaHeoonN3MsZgHqIk4ggAs5YHPxK2vr/zOAPqMgo+DhBEmwSomSUrDxZZR7LPLb4yoGaj3s8HpWRkmEHQHaEauPdT/WTzYqM4h9tfnHLJ4vyi8xwZ5Sh/AqawATDSOgfixGjh24jIs7dcfDPRQdPOdpa230f++qnnLOXzP1i5A3u/d5VqyT+5h2667Xte598+KkoOIUeMe6bNzPz75588kn95JNPGsnJyfunzpv0Lfndz/8xb9OBkItnL6pQI0IYwqA+4fFGQ1Wjfu2v6Y6yk9XfvVg2d3lrWdOPw0dEbaEb6Cgz3zF06vD7bhg/+DeHduXFXjhezqHkYJJOAWUZLoPYal6BIHo1noJVUquNpQEoMGkQCxiGQJdq113aFBpChzldQjAsK0IVsCB8ky5X72/9p0sCvQ+JX9dDC9aHCcL6HjEEC7gpDCHSlLnbM/XAsQMeYeY8IqqwBf82odp4t8jUOpkUX+LE1/7+8q8z1u/SIcopyU8AGwBMOFxAWGxEI/o5z2ut457+4SMrC44d1ouXL3LOWjzrocFzhv592zcfct38t2935d6W+cdNz6VHlReXdX479QchoyckPpqamkppaWn+Xr/2r3yZsyaOGffL/bty78jZnYu2hjYVppzSJV2ClcH5ew6p8rPlE86fu7i5YH3Bxml3TvsWEZ0H8Dgz706cPP53+XvyVuVsyqTGmiYVaURJAQJrCUmWXXV3gEZkebUSg1l31xYNEJQkdBkmj5oxTsQPTEB5xXlRdbKUw8lNVqBLYMYHKuXvqRUzNFuPWYCglAmDBLXWtuoDOw/EJIzs/zQzLw+soLbdaGxCtfHvpYRMqampgplDd/191ws7X90hRTMrJzmFZAMQgAmTQ0Mc5AoNaQXQWn2o/Obys8UIjQnB7JvnnZp4z7QfelO8zpvTPF0V+yt+vP2F9Xcfyc/zrbzllpAps6Y8OmBUH29aWprO23bgOy0NzQsnTUhc3X/akNeoH52QDuPOSwervjh4yvDfHNpxOKFw/xEO1U52wS3iZYzRcbFDr3vkNZSfLL6jurxy9uWCC//Xd9rAV4moDICn40zrioGjBj1xYGPukGMHjulQCoXb4RbQsEZWWQMgEAkQGJoUQBqsA/QoJRpVo5o6c5q84967cqbeMus7uVtyHtj0xGuLSg6fU2EiTAotrSoWvf8dWvkNYTJ3fyEmSDBgakQYYfJEdqEaNHrQkoFDBnzH4/E8ELiw2oRqE6qNfxUFTxQYafel+e9ZcM+P8nfmTbt4qsqMccQYbFqEI6FhgEgrCUM5whxOBx/bdTTBEe2WN3/yNsxdufCnROQHoJtONN28Y83W3+7YsNM/dMhwx4Ib512efFPi94jI5Cqe/vfHnn5g76adtDh50d0F6fmvTblr2neJqDphxg1PM/PuMYnj0gaM6f/Zg9ty6FpVnRkq3NJpOIUwnSjKLlTnz5T2qzpW9uKspXO+wNf4mxRHp0LHhe9k5nkDRwz77eCpIz+btyUX9ZV1cJMLhnBA6yCpBLYFaAKTgCITwmD4lE+HxYeJ2bfNrZ362VkfJaIaZv7MtZq6k1XlVe7O+g52y1CCVmBI0Pt4u4918eDXRaiBiBUUUIJZq2agGG6Eit3enWrImKG/41rOAuGo3fW3CdXGvwiv1ytneGb4G0/ULfc+99qPcjZnmjGOSElagiCgocFsAsTU3talWy+3RPvP+ydsLzy0dumdK79vGFgdNSp2E2BNSu18cdsrO17ZqttbOnHTR+7CxJkTf0hEXcxMGY/veSInPZuull3xbSxZL8/mn72n+HTxvMuFF3/Qd8qAVwLKgM/VHr+8fuyEMT87uOvgjMOZeehqalMxrmgZrqNlV73Je1bv1aXHy5MqSioPl2eX/mjYwhGPEFENgM9dPlH3Ut+EhN/kbcqeXnmqVKguQUIYgUg1mLKLQFOK4CcTXbJL33r3SmPs7HHfI6KaimcrQoioqmR3+U/n37Lo4V0vbVYuSMkBoTyTuN6I5H0Sz7EOttp6CNUqbVA3mRKjW8GgmBHmDKWr1+o4e2OWc8DAgd+cgumfyyjKsAX/NqHa+BfqppRKqczMUdsf3PZo9up9YaGdDu00nARlWEZwAtAEgAkOGDi4Nw8jJ499aeXXF91FRImAlQlzVefNe1/e+bfVj3qjKisq/dPnz3RMmjfjmUHzRr1ARCjZe+7/Cncfnn617KKKdsQ6pYNQWlisLp6/MKCyuOSlaUumfb6h4tKvY4b1z4yf3G8jM28eNmHsl4YkDv9l4e4jCVUnS5VDKxIiREhyyYozF1Rl2erQ8qLyh2aemPOxq0ev/jV+avxBAGduc9/64KDofk+/+vjq0NKTFRzqECRNbTVnQNDQEExwCgP1vmY1ffkMY+qyaS+OWDT6pYyUDGPo54Z2ecO8ctzNo/+696kdH6kuLl9cmndOhRqhkpUGyATgANi6t54xWKsx9J8lWOr12dI3kASgNUxtQkoBkADYGkW12FQHLi4MYoEoZ7QsyMpXiVPGf6qjtOWF0JER++wo1SZUG/8kMlMzZRrSTM+Wu/+QvydvZOOlRjPGiDCgAtFNtxmJ1RMPFU5x6XwNr3suffK1hobC06+d/gMJs6Gp/trdL/35heUZm3NwoeyCio+PN+bdMqd+/qfn/yjlMykiVaf2X/frNb/O25Or3eQWrAldnT42tR8NtR1Y9+paFJ8/u7RTtS89cfjIHybOnP6zVCKdBjzBzFvGT078VX7mwc9npO9GQ129ijCihUM4pfYrztqwj0tOFs89m392bmxcdAuUCr92sY7OHD2LlqutMBxOaA4Y/rEO7KySIAJauUX3GdxHzL1pbsX0e+Z8x7vKK5OQpImIvV4vTL+JRR9b+qXmy03HasouhegGxUIxSc1BWrakVT37Bf9Lm1qtphOgIYSAFgRHmAMhbqdua2ghoUHEGpo1tODurbKCBfx+EyyZXHBg3+bdsv+4gY8y89TU1NQu24zaJlQb7/QU9LIkD5lXD1zybHt5y31HMwrMGFe0If0Cmk0wGEKQRay6W6mJcOmm0sJSfanqStTg4UN+K4VCc20TqisvsstwI4QcWLBiAc2/aeEPiKhWSIFbVq/8Y96WHIdq9alQV7S41tmsneFSTJ01W/Yf3r/dFeO60im7Trd0dnJLZ6crMzMTWJwiHpoU6yCiiyTo3qq88pyEAQk/OLHv+JhjuccAH+kQwyGiZQQ1ll1TO8q2wG24IwQziJglOQgsYcCAUqp7HaC1MBAwhUKTauYbb1sh5t80/0tEVO+1JsQ0AHg8HsXMkohKyjLO/mruTQt+t+2lLSrGcEuYCoIlAA0TAYf8XlIl+o/qAKwU31IuMEhI+GFi9LRRWHnrCvHK0y/gUuklhAgXGAo6EM4GN6cCAqSAMBkqL5deUId3HhgzaOiQ+9PS0r6RmJhom1HbhGrjH6GXYXTf11LXPL5zzVbt8hvC0BLdZ1yAHKAt8xHNAIQATEY4QoW61snnao9rAcAJB6Ic4bKpq1mNmzxKTls6ffeAGQP/DgDnM8vu3fbC1k+cO3pGRbjCZF3HNTV0xii57K7kaxNnT/3jmKVjvAAuBppa1yMLZrA2OHjWsGeY+ZVJk6f+cMjErF/kbs4S1RVVZowrVsa4IqXfp6C0YIcADBAxEzQLkBYQgTkoJQPyIelHvb9BzUieKWcum/tSRGL83rdIcTWnpAgkjXl05Omyz0ZkRo5pOt+oo2S4EFoBOjhR9d8sOfYet2VAK5CLMXTy0M5Zd8x9qLjm3Lc3P7PJ1dXmJyEIpAEJstJ/CBCsiF0ohTgjSh7adlANGTXy674y3xrnCOd+O/W3CdXGP6ibpnvSiZmdWU/ufm53+raYjvpWHS6jhFK6uxZn6S4D0U9AcqQACE0QxDAgKdQRIQUJSC1gkmIjXCDp7oW+hSvm/5o1EzPHrvuV91cZG3fqSFcktba1qsTZE+Vd3/TsXPDJ+feRoCowwMxRxVknPl5WWpEEU9ygOn2mAGmH4YAwHKfi+sWVjh435gSAA6NvH5/GZS3rhg4Z+NzhvQem7d+1H9BaOyhEKOhuzaiwaAOSrUegBEGDIR0C7bpNxw/tK5PuXHph8p0zvrFq1Sq5atWqNwjaiYjZy4KImmuPX/7hlQtXNr74wLMqTJAwlACx6N53FSxP/vegrchbm9od6RYJwxIaaLT80cl1hVx+puJHedtzVbjhlk5ygILPEQkwEyQkiA0ILeHqErQvfTcPGNLvKWaehFSYdupvE6qNt4bwpHtUeXZxWv7uvJvOny43E4z+BptkmYJ0OzYFesGBuUVLLqSt1Nkam4LJgCABPzTqfY166arlctKSWd+kAc5sEoQjrx569MD23AGNV9tUjCOGBo0dKW/9/B2nFnxy/ieIqP7IE084XMOmfPaVXz7xs6N5J4bUVV1FZ5Pf0odqDRICYeGRS/oO6o/4gfGIjI8uyX4++1Rjs/nwku/dunjQqMGf6T9q8EMns04aFUXnOdQRSuwHNBtW2m0F2NBCB2qoAkr6mVzMy+5Z2Tll2cyvEFGT1+uVb0UY5CHFXpaYhC3jKyc+O33x3M8X7j6i+jvcUjBBkQlY81iBS5EVDYtAgeHdjUTfcHQBxYK2HicYXejiPgkJiO0bXQgGTbhzyoPniovvKyw4GtVV28Fh0kUK1iQZaYACRAx2QmsgzOESjWVX1IF1+8b0HdjnT+PTpn2LE9lO/d8PJ679FLzvolNrGop52NHcgu9mb8tSUTJKWvl87+50rw2j1oiRRbHBMUzqVnRCa6BNd6ohE0bIGUtnZw1PGv0YALpw8MLS/OxDnjOFp5Xb4RZNZismLZziS755yTcsMj3imPnVr/h9fv9XfV08pKGuFZeqalF3sdbsuNyuOq50qc5LflVbcs08ue+YueeFHbzpsXWjXrn/hbte+vNzGbse3J7Td+jQys8++JUpd33xo3uGJA5Bl9mpLW2Q1XGXQWJja70fBNBudqqldy2X85bP+XNCYsK2jIwM4x+ltKlFqUxEPP32GT9MXplcljAwXnToNq3ID6LA76DA7V0n0t7kef1HkMAReD0YGiYUx/WPQ3RcXDYAJqIrM+fO+mnyymTRxV1asQlAQQQWHTL1FA0YAGsBlxEmsjJy9eHcI1/jWp5OHlJer1faZ5AdodroneqnpxMziwMvZz+fszHTbXRK5ZIhpE0OOCyJQIqvr9vySbBICoEIlkhCA/CbCiQ0d7lMzLxldueCW5O+q0xFzCw33J/+m5wtWXB0CWjWHN0vVsQP6XuShlBWSkqKmHHfDD8AGjFxwvKJE2Ylzl+cnFRUcPJrGWv39ispPMcRIoIkGwARDHaAwTB9StcXX+Pdp/fgSHbe5Iriiq2T50z726QJiYWFQwYtqzxWqoURCtI6eNQBCbs1r9+qOvSgiUONWSvnHhtx45hfeb1emZSU9A8jr7S0NJ2RkmIQUW3L0cavXKyq2r3uCa8mPyDZgAHZPZNK9N7Y/PUyILxup5YOfDBZulIFJUIjwxARFVUcqJcbgxcOfW580fhvHc3OG9t5vlW7hFto1pAQ3fP+CEi/tAZIGkSmwZkbsuTgIcOeZuZ56enpPjv1twnVRhDpEB6PR5XuOJVycHP2wpKCEhXjipH+TgWDje4I6M2Si+41ztwTFTERWBCadIualTTbmJo04zeUQIUAcHrbqZ8X5Z6cXXfhioqRMbJDdanoyEhERkRUpHCKQFrPXUcPjq4HsB/AfmZ+KSImcscz9/99VGtlk44gQ4igrpMFJJMQMBDhdKH5QqPe8Pgaunz6/DdKBg1FUd4JhBuhUnBQ3E6BnjaDhUIHt7Hp0rzgzoXmpKTpnw0MG7zjMcvktDQzIyPDiJgWvedQ+oFnS4rOfP5U5ikVymGSAuT0nl4QSUMHfEuYzSC1BhpilhEMBwrSUhOcpmRmppLtJZKIOhqL675VVVS+a8vj69iBEICtydw3EHZgw2y4ESYqzpaq45n5U4aOG/BNj8fzx4yMDMvUwYad8v8vIyAHUs1F9Ytyt+em5mzNVuHkFl1dPijB11Ep4R81VygYiqGLfTruhjhj1tJZxyfdNOm3AMDnfTMLc4/+NHdXroqWkUIKK+71t3Wgs6Ut5Jf0S/36yNnr9cptD21zEVHF9ORFX5uTtACsCYZ2wFAGKKD7lKwh/Cbg8yNEhopYRyydzC5UW1dv0S0NXTBYgJQCMaAFQwuAhYYWJhp1o05amSTnLJ77U1c/14lA3fSfclYKRLM0656535+xfE5TaJ9w0cE+rXtttX6vwjcNDUV+mPCDhQYLBZKW9kmz6rYjlJDcXNuES5euzCcivnjoomIvy5gx8bunzJ62ZtKMKbLVbDMtnb9+3WUzUDhQGkIT+obGi7zduepYzolfcCOPSE5ONpnZPq/tCPV/O9UnIs3MYdsf2PrcrvR9LDoMcmiDFBgIjFEC2hrP7OVM39uWzpoAsiaMNBQgNXfpTr3y9pV68W3zfhqI+FwZT2c+nrthvzR8UAIgZZpwGSHi0uVLfK2hbqnWeiARXQxaxQUiRMXMmr/FAsDJ6Bh3R4jT4dZ+ZpMEEQI6T2ZICBAzNPxgLRBhxEqCRSrBWjACLlJMGoKANn+LGjNhnJy3ckHOkMXD7veu8r5pV/8fpt2W4F8SUX1FXllaTfnVBzY+sUGHOsIglB8SApoEhAraB/baVfVPMG2PP1avMVIwJFvpvpCELtOnWfsgpFMEAlNIJjgRIs6XVuNSxYWPMnMKEXVkZGRIZqbp8yf/7nxx5W1nzha7zHaTHUISg0AsIFhZxi/kgJAOCM0wlKT2hnYc2JwXNmTYkEeZ+bb09HRlp/52hPo/i8zUTEmCuGDN4b/nbM4e1ni5QYdKtxAsYbCzO91/Z1GSgAJDE6O1q0XPmDfNmLVk1vNRYxK2BlL9nxTuy59Wffa8GSbDJLSwOu5kECnoytPload3nvgZAC54skAy91D2k08+aRARN56qS+xq6wgxzU5F0CSY35yM2BqnZC3AbPmVmmDoQH2RSYOI0QXFjphwLFu1sn3enYu/QERYNX4V/6uE4PF4lNfrlcPmjPjLzIUzd06YOV62+ZqUIA3BytrCSv+ehup1LScr+mSCFCFgh0QLOnXkoBgRcUOM8LsUtFODhBVhhjocouVqvao4XTLowtGqewFwUm0SP/HEEwYNDz+eOG/K/fNWLJKdvnYlheWTKliAIcEsLCJlggEBUoyokAh5tuCseXDngRtL9xT90ePxqPT0dPvctiPU/z1kZGQYycnJ5tWDlz629sn0jx7LKjCjHNGGNA2IQLe+Z80HvS6tv55vdGB1sxBAF3Xp6H7RYtFti8um3zPruwAEX+Nxax545Qf71u9SoRQqBQyYZIKEgGZGqCNEHtyXq/uNG3Bfw7mGnTFjYtbjPlDK4hQjKQlIvu8+PwCUnSj56rnC00IwKwkr6ORA1777EJktxye2jAas4JWghQSRgNYKRBpCMBr9bWrlXbcaM5bP+h4lUHFgQuzfkgCtKlrFAGj2J+feW1laXnKhpDLEbPGzIEkgAU0UkCT9q6za0yiyzE00BEkoIdGgmnn+inliwYoFZ6Q2Wo4fPDYrY9tusKkgiMBaw8UCpwtP8Oiz4z/LzI8gFXxf2n1+ADT6pvG/ryyuvKu04PSkhsp6bQinEFpYgjjWINYBhYRVM1c+jXARJne/tlfFDYz/Bl/kF+gGOsopLCjNNqO2I9T/EaSkpIhAzWvQvl1Zf9m1focOE6HCUIGFdm8g0LevoDI0NPuhhAmf08fz71hAc1bM+joRtTAz5+7M+fOBPQdC2MdsSqVb/G1mq24321Sb2ak6lGbWbummTc+sV5v+vu7VK/trvs/MjrSsNDM5Lc1k5vBjG449u8O7Y9XZo6e123BLa52zfJsUHAHdLEOQJVBnBkzWMIVGm2pTkxdMMWaumLV5+KJRT7CXpfio+Lf1lJRG2uv1CiKqmb5o+i8WrEwSbejQLDUU+6G1+S5UU7tjUyho+Enjmq9RTZw3iW799O0vzP9GUuL42ZNeIynQ2NaoTdMPU2v4tIImEhWl5XS+7PxEAIMojXT7tfZBzBxKRJ0zF838yaQlM7hZt7GfzJ5mV/B1DrSrNDO0ZjhZELUzcjbsl7m7s+6XUiI9Md12pLIj1P+dumlAIkU5q3Oez9qyt19rY5NKMOIl6WBHGL22hFKvgildHyX1JhLJ6NTtKnFGopyZPGtjzLR+OwGg6mDV13P35q44dOhQ16CYAa7ouFjEx8chxOWC6fOh8VoDaq80oKujk6Vp8NonXnNeOFd9//DtIz6/86HtZ6CBNT9+edLJw8dHnThwVIcb4QI+qx5p9c/1mxxPIDgiYSm6AgyrAyl3u9mh4wf0EUm3Ly6Z7ZnzOfVRRYHlg//0hSk1NfUNJYJVq1Zp7yqvHHvjhD/veWjPHRWnyhZePVulpAiR2tSWApb+PTLtKb4STPg5LCZEzLtxbmOiZ9K3mpubY7ds2/yb3Tt3IdzpJqffAaUEIAQ6VSe7w8M4MiLiAoC64syKqVlbsrJCIuUJZl4qpNia/XTGgWMHjs0/f6pSxUqHFDqgiutVM+fAmhhmK0otP11hHsk4sqQys+S+QQuHPxHMgOwzzibUD33d1JPmMc/sLfrZ0W2Hk8vzz5qRRqTB2hox7Dlve0Wk3XU/Da2DWsfg/A3ArODTfg6Nc9PsmxY0TVs195vsYTDz6NW/f/k3O7buQNLtS1yjEkc19e/b92BcbFx1SKizwfT5XU1NzYMu1lyedrX86pDKU+XGiRPHefvGLSo+u+/4mIjI8S5poLWpFU1NLSrMcEtSIjCZRZCs3lCTZBLXE6u2ygLBJX0QGqbh10mexcbk5MQUIqr/Z09+ZiakphKlpem0tLSABUoPqwcdqVS6QtKt8797ueb8Ye/5Krg6wCQEKWaANAwmCO6RN9H1l4M3/93UUycmwQCZ6FKtavbU2caw8YPTiajp1L5T36ssK3dcrbvUFeeIkqbJ5HKFo0OZ6KROteL2O52jJ014gYjaj6w5nLLj+S0RI8YPnJ84dPwdrNk7cc6UtOk3le4qLS6DhgIFjzHQxCcGICz5AjNDkoEQCpU5m/frUWNH/Jk7OYNCqNie9bcJ9cMenQoiMvkaJ6b/9eWfZG7cpyIdUdJJDghTvLFc+sY76I6QiK1o1oQJJTTadZuev+IWOT1p7veJ6AIzh+x6aduzR48djfzYFz/ecNMtN/158JzBzxNRNQC43CHw+X1gv4bL5ULj8bolB3MPfX3Y/mF352zNNepqr/p9ze1CKsEO4RJuR7gkU0H06uu8kwVHFgExoABpSNSb9eas5bONmUtn/a3frGGr3wmZer1eWVRUxGlpaTpImNbTyTcA8BFRbU/8aO2TJrImiGiIs+DklmP3V545/8MDmw6oKBEpldIAaatxhuvsS955aYG6fx8bLoccNGFIx/ilUx9gZqo4Xlo0aW5iHZlmn7oLV9BU24SuLgUJAysW3yxnL5u7bsLSCb9qONayZOuL624rPnDSvFZ1QU6YOuXnzLwZwJ5x00dvmjpv6u3n9p9W0TJGWvLWHqoX3etSBZiBEEcINTY26JxduWF9Rvb9LTOvyszMtFN/m1A/vKm+5dLOzoPPZa/JWrMvVLYKHe4KI+XzQ0Ag6N/+Fj/ffSIzFIKmH0oyWlSr6jfmBjlp8dScAXMHPAcAFXln72u8Wj9v/pL55+788t23E1ExAFw+Wn5HRXG1p6rywhLD4fINGjx00+T50x8LGUD7AOzrLGm7Y+LEKU9temFtfPHxMzpcxkjBDgglIBndW0m7A1N+6yiOA1NCDIZBEq2qTccN7GMsvmtJ5dhbpv4MDMrMzPyHzZNglMVer4QlqYqpX7/p8f3f/8GN/Qfc4G/JzHk6Innhj1lrSUQq+BSuWrVKp6SkiAm3TP71xapLHy86enpQ24U27RYuYalHg9E+9RqQ6P7TW7hVBSnYUipopTgsLly4+0ZWIgIlAbLfycwT5i+av6y64vy4S5cvT7lypS7WHRmOMePH7JmwfFLK+XNXF21bt23TptUbOArh8lpZrS7NL54wZvKE+26YMehB7uT/u1BStbL0ZInsaupiBzlJByvp3RUHSz+noEEKiHRGysL9x8yRE0d9JKFPwn3JycmPZ6RkGMlpdupvE+qHDOnp6YIEqVPrjzy+z7sj8eKZahXriJfKVIGpmn9mZ6cGICGkACSzKRXm3bbIv/DGhd8J+AH02f78hp9FxEQ0rLz9pruJrPRvduL0L2dvyX507VNr0XalHQ5HKAaNGfGNE0cO33d6z7HfjF82JS1kVNhGrucKV4hY88KDz469UnJFRxuxgnVA/MrUvUue8eYaTmIKrInWlgZVEPwGs5asl65awZMXTP0aETW9XVc/qKe8cuVKuGiq/4nD5f47DRlSxl6v7Bgw8Je1mVmrql58Ec3x8dBfUj/iCxc2EdFBZpYAXETU3suRqrX6SHXKglsWP7v2sTXa7XBAKALIMnbmgAKBNHdfuCTeyvqvJ6YNOn5prcB+JQ2noTJSMoykpCQQ0RUAL/c8KddffKpKqvvKULhd4Qa11rYgXESIzE3ZHD/0hv9j5leIqLhox/Hfly8u+3nOuv0q2oiRrKzxYklWqSJgFWDN/msG+SXc2i0yX8tU/QffkMrM24io2u7624T64YpOA8RRdaTic5kvbv/8ge3ZZozR19AKUNSza+id0an1/0XAAKXd166W3bncmL1s7sPOIc4CANi3dkeaz2f2GTh82PepT8jpjGczQpI9yZ3lx8/WGGGuinHjxw87WXeSWxvb9OlDx/nkkTxDt/pSK7KLa4ctGv0YxdIJZr71ysXLx9Y9ujZMtfhZkiDSFHRk6U7lxZtFqL3ZQwDSQWjyt6p5Ny405i6Z+4u4xITtGRkZBiXT20VOBICjHY7hNcWlP/a1tN3FnZ13UkjIucZ9GaG1Vy8jgthP9Q2CG1uk2dERwtwYW3Pw0PouUA0zfyJ49eEUFpiO52dVzrq35nTVwuMZBSrWGSWZKdBS05YnVaCD9o9VsD1FAimlaKpv1JdKakZdzLz47X7z+z3Ua3yXnvjyE8YrT77CWZzFT0z/shj0mTvFyv4rTRpF6VzPxQkyYt36J9cOu3DqPJpqrunCfccGTEic8EsAXxm/YtLvyk6VfqL4aPHw1upWLeEQkkS3Wxd15wsMkAQxwWW4RGNNvTqwM6dvv1EJTwK4KT0x3TZPsQn1w4GUlBSR6kllZk7Y/NDm3+58dZcKp0ghWULDH9BEGoFcLmAuxxSQT3Fg7bAIeHoqACYEKUAS2rhTxw3ta8xeNufMhBUT0gCA63xznvvrk18ygYY7vnTPy8xMqampPgA0fPLYjcyckTRz+ef2Tt9z/5onX3G21bRxuIjUe9fsoAFD+/+SmV9JT09vIaKyUxuPvVByvOJr+VsPmtEy3NDgXjJMbR3XGzgQYDJB0BBsgiSjg9v1DeMHGnNum39uzK2Jv/euekfGJwwAzpiYi01XLlTX5B8fG03OPVxV/XVI9/qRNy272UGUEBkaLQbOmH7e6Nt/+DXvjj9WlZXO6DN1arFVarWyZE5hyz+V+TNXzlefLDtzJsx3rU274BYmCyjBMGCZdQctEfVbXN6sFV7W62J5ugqEy3A6uOMAxfbp+4dz28vCRi8YvhHhqAXQTII6gz94X8GTCgVPAgBOeb1OiqXjnafb/q/yXPXa4pNlKkKGiyM5+WrEtJGfbC699iIR5V46eem7NRWXN237+xYdSgRpShAMsLCE/sHFhlIH9amMKEeYPJJxWA0dPXiFv7jpVsfoqC12g8om1A8FEhMTyQOPWuld9ujBjZn9m642q0gR3c1ERMH2TqBix29MLYO102DWrQlwCGaHoXnx7YvMuTct+gwRNTFz+J7HNzxbkF3gWLByWS2Aq70kRRxoijUDeNh/wX/C19W5YeOTGyLRxqKtvpErzlXFNRfXz/N4PNuYmXAVTxXmHv/S4T0HDb/pZ4MMentlkw7UIwnMAgoEP/nZdBIvvntJ16wb53yBiPzvxPik1yjptY6CvGebC878fN/9fxq49FOrNoaPG3W039jJNf2GjI+H2Q4f/JHVz730ZMGuPSJu8jgM7N/3OSLS7PVK8ngUpXXfV2Xt0cufqjpbuWH7s5tYCjdbVgSiO/LHOy29BB2sGDBYUleTD1tf2uQqOVf6mz5b4n7dp19ck9sddm3vI7suO11OcjodOjwsLD9+UHx+/IwBm4iojZlF29GmdqE0pBTo5C5u7mrjuqba8Oq6mk8x8wEAWyfMnbi1pPDcLecOnFFOESahew6RA+WfIAQIQgs4tIv2rN/LNwwf8BQzT0pNTb1mj6XahPqBRjAquJBf/pltT274yJmsYyrKiJZKUWBR8ut2s/fytuDe7/ugTIYIihlsCNT76tXCpQuMucvnPO4c6TwCACW7T3790LaDY6tOVeKmu6PcAEIBtDFz0BNUMzNt/9Z2p2OQI/P4hqMvlOeXf/PE3lOmoUNwraaRLly4NDzQCBJer/d4RN+IsrCY0LH+q13aKV3EuscF/40cE9CkMqCJ4ROEq11N+qY7VshJ8yd/3z3UnctethpH7wCrVq3SgRHY302ounSL43L1tK2//V3XkKFjp0X2TQARw+fr4ivNTdG1NXXmqPmzxeRF8w6ETp7818DPddcNg2Op8dP6bcx75cC6ijOVdxftP6XCjEgJk7stESlgKsiBZPqNDzKwWiWwBoBZA4rglm74mzQX7jikSCrD4XZGu0JDo52h7hHSYcCQQESUe0GfIXGYuXxWScO5Kx4iOnZ+b/GAuvorXK/qzaFDRrgWL1ku5i6ZvyEkIuz3QfJj5m+WnylfXHGyLMxsUeywupuWb0PgebdsHAOXNCUQJt2ioaZe5W3N69d/8OA/pqWlfd7eQ2UT6ge3bprCgjykmbn/ul+tfih7Q5Z2cxgJ06o/vpFMg80cdKf6xPw602gGBMHHHTpyQIwxZcWsqjG3TvohAHAnj3k+7dkfHth1WAshRHNNQwyAWGZu790SISLOSMlQGSkZRlhY2NXI8Eiw1jDIQGdbF7U3d0oAWNBvgUFEXbse234+Mip8bMPlDmbobiK1vnKvu9bdX0kwSAo0+ZvVmGnjZdLdSw4k3jT5wZSUFIM89I47zkTEnJIiKC2tg7ntjqnhxpq+Q4fPO7c5E+UlmWBfOyLD+5B70CAs+czHjX4L5ux337jcQ0StKSkpIiiz6iboolXWkO7H8d2y4rKbzp04G+Jr7eIQaZA1M089TxS/TbTKortSHNA8ACbDKVwUK10Ga5N1qw+qzeQm3cJd6AKhCxLMhw43q7aOjlHRg/p/lZm/kvnK9k+eu1JM825Z6Fp52y37Fict/JFzbFh+gEgjiKiFiCqOrj36XOWs0m+c2HvEdEEYmlU38Xd3p4DAhlWG1ALxjhhxNLtADZ049jNXT15dmzAxYcu7Md5rwybU/yyZgik9MZ0Mp0MfeHbfC9npe6Nba9tVtBFtzV+ywptP/1JAX9o75eeeAgABTMydqh0r7rjVXHjr8s8TUTMzO3NeyHwse1tOjPJJpdinKk8Wh1XsPvvV4TeO+4k3xevgFDaRat3Zk08+Sffdd5+/YPWhOVcvXIEwNHWYXYiJjUV8fFwtAIwKPI5c575LYa5QNEMwc7CzTdc10nr+bA0bgBg+bXJImItuvPPGpjl3zv88a02pSNVpvTo274hU09J0IFWtZublwwYMvi9q7qwv1ZdVDNV+FRoaGXk15oaBxeFjR61BYuIzRNQedPF6432RDkTI5ysyy35+qej8n3em71ShRoy0tKsywE2WqfdbLTbpfj245+/WBtoAwZKDJAgGKxKGE052QrABw0EwOISaaltVZ6s/DoCD3GLCyk/c1jx29Pg/T1gy+ZfaUhqMyXx1zx9fe3LNzMO78v4468Y5D95www35CQMToKDfJD0Ipv3cTa6CGQYMCpEhlL0zSySMjH+ImTNSKbXDTv1tQv1AITMlU3o8HrM04+x31v1t7bKSk+fNWGeYQVrBzzqwBsRq6qDXimPLoi24m91yjiKYII2AYYpGq9miJi2cakxPmvlS6KjQDAAozij+v8O7DyVXnDhrxhpRBrPk/KxDetTEcd/lCt5Pw2g7APTiMj/7eOaLP3lmScmZUyydBplSYWDiQAxdMDQbAA6dqFc3g3h3+9ah7a2doO4h0p64rPcJrUmByZrbZ/KjndvUHZ/yGDOXzPgxhVBxRkqGkZ6YzpyRYWQCSKqt5UBeb10r3u4EJwJnZBhE1A7gLwD+wszRAMIAXOpNnoH/95ZRMHlIe1d55dDFwx+aVTbtjtIzRYsuF11U0UaUhF9aVUiy7P6sS4RC78fdE5f3UjIEonUi3T3lb33TgGEGpE0OASEBbZoqZmCcMyohopSIfJdKLy3tN6JfGxFVMHPk2e2nvvz09//6g0MZefF115pw33e+/AtmfvTImiOD6y7XQYGYqXvwNGAsHmwGWpGzYECB0WX6EeIOFXUlNSp/e87wEWNH/CkNaV9NTU+1U3+bUD8g0WlwGqqVJ7+Y9vTvdm/epaKdsZIgwFpb2yyvm8/vSZuZeqaggpEqkxXRMimY5GdXhIPmrZjjm5406wEAxMyDXvvNyz/K2JGlwhwRkpQDEg7qbO9C+t/TQ1ra29cfX3f8uUlLJ/0FkagBEFJ36NJda3796h+2rtkW2ur3cbvvmlpy53LHtHlT7xdSVLOXJVZBpSI1ZN0vVw9tbmgCkUG9Q7bgOpFAIaKnMSIIDf4GNXHuZGN68szXhi8e+dg7EZcHRfuvJ9agNyuSk01ICTbNYSitHNqZd2CcNDvjAMPPJ09WYOCwEkSHFRKRGSgTvJXukgMWgZpr+b7zZy6cXFvuFaaf2CmcllYefijSsPyaBd5oTMPXR6vE0GQJ7S1jaApYMFhfTQl0kMnt7Q16ZOJg54yFk1uGjx3/VEpKiug/sv8pAKg+fOneTX/akHZwR/bAozmHwV1QEE7sX7c/ZtyQMetbq1vjyk9WwgmnoO5BBMsvt9snFwyIgKBOW9twuUshUrrlkcwjauzMyV+pLa7fT6PpFbvrbxPqB4FMg2ugQ3Y/sv2ZzLX7QkL8Du1yOYj9JsAiQKjA9UpvKyrVrLv3c1pDjQwNAachoBwKTV2NauWtNxmT5k/8A/Wl48wsdz295fe707eFt9U1d0WKcMnaJIYQka5war/Wyluf2eCqOFF6X/7uvC9ExUTW+PwdEVdLL8UczjqEuvpaswsmZi2d6Vi66sYd41ZO/JHWmjLjMymZkvnKkeqPXq26OqSloU3FymipVa/2cnBFs9BgDWgmsCR0salD+0bS3NsW1U356PRvq48pSkpNUpzKrqqik1/qutYQGqHhiokIuxwSF1qDhBvq4I4qJCJ/8Dns1YwRgUaaAxXnV3adOvW1ur/+bXZLVXW0bLwG7mgHSSdUVAxk/wFm7IQxh7mi9Dc0bOS2biJ+0zICaa/XKymezp7fXfyHmtLLP92/IVtFC5cEBy8Mynq9ekXiwYbV68fDrImwgAtU92iwpQ/1CY0mf4sZmhBmLFywRM6/aebx6QvnfC20L5VBAB0VHcn5+/K/k/7o6tszN+5BW0OTihaRwuEMkZokTh46zru8O2/WykBLfQscwiFYW9tQdff4aY+7F0FbogWyZGBSAwQHjHaDNjy9lmP7xz7AzJtSU1Pb7dTfJtT3d6qfmik96R7z2Iaj9+dszJ52tfySGWVEGuxTkCTAJN7EizNwApJlNMIIThkxE4FIEGAItPqb1KDEwcaMm+bmDklK/A0AXC1vmBsaFv7x+KEDMKD/YFdLXTMartSjpbkVje0NkCSYumAezjykCw8ccQgHBnf6OwEf+8LDI50DRw4xpi6chvm3LXp0xl2zvx+cLKqtrWVmduz92/YfFuw7Aje5ezWhrj9uoRnMls+oj/xoVi36Y59aZcxcMed7RFTzxBNPOAJSKYevq+tzLhLTffXXcKbgGC7VViMmIgqjhg07zqcKn0filEeJqItTUkQgCtZcUzO+a8uuRy/nHlrcdOAA2qvKYNY3aOrsMgUxsyRSrhCJkHDj0oih84bfc+dWPnLk20T08NuRatCRatCyUanTzs66ufxs+dQrxbXKLcIltLa0wKR7FuWBgEBK/XrtmOVTapVo/FpBCUBKQJudqoN9YlrydGPOyoU1sxbPSOk/f8jTyjTBzINObTqRuuZvq+89sCUX5edKdBiFUoKrn9RKo93XoTvhZz+1yedffZYdCNUOODhChgvhcAltWvpkgoQQwRXjGmACqaBVjLAm25gQaUSK+osNZuH2w31HjBj6jbS0tN8nIcneQ2UT6vs0OrW6p2b96fpb0h9/9TtH9xeYEY5wSWawd9zjc9rTzQ8QE+nukUJFjE6zC8JlUJffxy44tVYK7GBefteNDfM+k/SZQOMl9MKpyofGTZ3wu8lTZ2+pqSwf3VTfMK++9tr4hobmsdfqGuJUqxKqQ4v2xja0tTRDwYeoPtEIj411RvWN8w8fPyxr/KQxDyRMS9gefAxJjyRRVlaWeXrHqd8d3pc/7nLlFRUroyUH50y5d3RN3ftLhSC0+pvVjKUzjKmLpj0+YMaAFwNppd/iRmpl5lmtpaXjfC6ZqAzc62tuXnFu83ZUtTZOnrZi2QM3LF92DzPfTURXmJn43nunN2fs33bhuZcS6g7mqUhmwCEptE9fEda/r9MIc6Kt9iq6Ll7hqA4/VP4JdaaqhvxkPMC1tQeI6EhQi/rGsqzlSEVEZvup5m9drarJWP23V8j0OzhUSFJag6yrX+Bl6p1RvHG+n7SCMAwYIQIdXR2602ynYeMGyVlL5uh5y+a/OPbOST8mohpmjirbd+7na1Je/uK57FNRhQeOazaJ4xyxkpjgVwotZqvu0y9WTE4cCRHepf3Kz05yy/Zr7bhQdh6dTR3aJdyCfbBInghg1V3hpWCzjAJtQ7L0VBEUJvP2HNRDJg37BTfxeoqic2930bFhE+p/LdUPpKZR63/32uPZ6bspRDuEYINAAooAQVY015OfyUDdNJhSBpJLhw9T5iSqUdPHNdY2NsSVnDgrq86X49ZVt2HGwtmpRFQOAHlb8/7YcLl+WkRY6NFpMyd2Tbl7+nNdHV3PBY7HgS4MvXb62tCGuoah7W3tA7vMrr5CAmERoWVRUfGX+o/se1zGy5NaaaSsSnEiPc0kDykhBS4XVH1v04tb/m//7lwVISMFtICAgmb5+l4RmAkQjHbdpqMHRou5t8w+N/X26d9L4RTRazdUULKlARQBKJKG4TUrzn/qhv7xTx1/8DHj9N9e0GZt3bzBoA3MfCMRtTRu35l6ed26hLq9u339nRHOtohwxN+UjL4LF3c5Y+Oy/S5dT22dM/jI2RFV69ayq+6iDK2pNmu37zbCRw7/DTOvTE1NfcuU1uPxqIyUDMM9ITLn9MYTv6yuqPll7oYsFYJwKYRl5kzdj7nnIsIUjFitWqbS1roETX60mq1m1KAYY+myRZi6cNq6OQvnP+Ac6c6FIFzOu/Dlrb/f8P8KcwpGF2YfAdqhwp2R0tQMMk2QodGKdj1z6Qwx+5Z5hZOnjX984MQRBxAGf1tJ/dDzlZVLzx4rviU/+9j4swdO6zB2CaU0oBkycGFm9NpKGHzqA3aFDhjU0dahszdlhN4wZMATzJycmZoZ9IK0YRPq+6Rump4uhBQqPz3Pe2BL5sC2K/UqMqSPVD7uaWj8o0oVEfysdWi4WyTdurx6wQ+XT7966OrAs2eKftDW0XxjwsD4V4ctG/0YAFw+dfn2bS9v+Mbqx140Bw8e9sWcCaO/+Og3H2q4Yeig44OGDVrfXFqfHzky9lSfaX1K3sljSEtP80lDgv3m6IMvZf957ZPeWzM3ZnGIzylDyAVr/XNP7dAaEgC0VhAk4SMT7ejQd991izF/2fzvEVGHlYzTG7aoAqDMzExR++ijTIMGvMTnjoeKqotPFj/2vK5ev9sfd8PwOeFxCR9n5jXVD/518dW8w9zHGe4wSerE224Vzk/fcwhJiz9JQpSBGcwcgVHH/tDPbP5q8VNPqRBDiMbyEm6qqRwbCbjS0tLeViaUlJqkUpAixt0+8aGa8xe/cObIqcEd1a3ayYYgiO7mW89oEl9X/yYChBQwhUany4+Zy+YaM5bOPJO8YvG3Q0dH7wYAbuXJh7fmPrP6iVem7d+8H811DWaUjJIOckrls5YrghjN/hY995YF4hNf/dQjQ28Z9T0i8vU61HOwXKx+OWzj+PR1Ys1NZzOOKYNCpSK27uOt3qMANAsIBsKkW5afKDWP7D28OG5I3+8mpyU/YDtS2YT6vkF6errweDyqIqMkbeMz6288e/CE2ccZZ2iflSZaO4DE66qm9CbErGEIEu1Nbbxj445B7dK3Y8kdy/6w9CsrPkkM+H3+ICmF7Hp5xxNbX92kQ5sduHLioqopqhERbndMVJ/YpH4jBib1GRSHqL7RrZsf2nAmOjb6VERE5LHohKg2pzu0IS4m7pwz1OkDQO0NTdHXaq+NamxqmXe+7MLUv3zxzzPLCs4YF85U6DCEU6gOgTAJEgQFCUb3MQBkpflsMJp8LWrOzfONGckzXoyf2m9bYMzzTdPs7vObmTJSUw0xftpTzatf/VK/SRNmth3MVxe27mLn5NFfipk56VpnfV0EOjoRBsAkjasXqzis6kJC6LkqzcxU88SmUCJq4bKy7bFx/b/qMNzo0h0IDXciLCyk853UBwOpvyCi5stHL/5kSuH0lzc/s1EnyDgYVknSkoIxAtNt4rrIT7OGw2kAoYJXrrrZXPqp5b8fvnj0bwKbZuNPbT32oxd/+cyX87cfCK8oqlBOEUp9jD4GTIBEYHMAafjg0wPHDhKzV84pGX77mG+wpUcdACAcQBeAi0RkBkonn6ytuXjkwpmyoY0XWnSYI1Rok0E6uEa8t5wr+ECt45ZaIlJEypzN+3XfYQN/zk28maKo5M0GIWzYhPofRVB6wjU8/bXHXvlp5vp9ZjhFSGE6AiYn/I6XbDJrsGK4yKDS/NN09cqVGSWnz6XvfHjD4XFTx/3ghlkjstZ410gAyh3h3j136aJPH1yXI3yNHWZsaDhEp+TmikZ9uaKWFUwZEuYMj4gOnxkWEzEztl8fhEeFwxXigiKCQwpNpKmz3Udd7V2ovXYNV6uvoPVKI1zaoaJljBR+a9OmtTcpEKFSL9s6JhhOBxpVs+4/tr9cdNfiiql3zfiOVpqKior4nRAZe73MSiF8zNgnY2ZNndl47JToPF8Jf3HZDFTXzAsfPqRYDhk0sv1sMdxEojxjr4oIcQ0bEtfn/hBmzw1WLdllbt/9o5rD+TC1Sc1S8Jh580Xs6NGvEpGf34LcX5/6e71e2X/6wFeyXtj3xbJTZcmlh8+pOCNGUo9rYS8xvxWaalj7qVr9zWrQyMFy2rype0YkjfkFM7sv7a/8xoZfrf75sf1HE07uPw6jU+oEZ5z0Kw3WGoo0tFDww6f97IMinx4zZbQYPm7EZq2069C23Ode+sOLN165UBvlNJz+QYMGFZfsLXl15JKRDxFRfVnG2b+OnT7ugazzmcoFKZzCgeDK6h4DG7qucRZ87VwyhFrb2vXRHYeih48c5mXmmemedLa7/jah/vdSfTClp6eDmSnr2T1PZG7YK1WrqVxGDGmTrB3wYKtSytTT13gLaAH4ScMwCU4ZiqaaJv3qs2vU0MNDZ33qe5/JPH3i9PNjJ46998knn8RXv/rVz1QfvbJ7+Iix9x/cnNH3xIF8OODU4c4oGaZCoGBCd/q59WK9brhYxxWnysBQgdaRFIAW1no5AYZQEpKdMCjSiBAOklL7NUwd0PELBcH6DWU2QxoAgY0Iycs+ssy/YMXCjxFR/T812hissU6asNE5dMifKSYq0llXrVryjsm4WfPnJ8yZuc08WfydyrIqs6uznV1KqNaaavg6WwYEatYJKivr79Xrt88rz97HLtWJITPmyPj5SacxY94fXj/P/7aHUrSKPeyhOUvn/19d5bX9F0uqnbqN2QmDlLLE/UFy1QAgNJS2Outd7OMbhvbHkCFDj9blX16+89GtDx7ZnTe+KPs42hrbVLgRLgyHU5hmoHEkAQjmFl8rxyTEiZnTZ6C0ooSi+kZh4IC+q+vLLi0tLyz+2FO/f4ojEEUCQrojwyYtv335pOama/2Y+Tt1Ry/tD4+NBIilqf1asCCndBIpgTfbzWXZlzOIAFMx3EaYLDl61izIODil3+j4X3nSPT/2pnttwb9NqP8dZGZkSk+yxzy3u+j7hXsPTT9/pkJFOmKlVtRjmkEELd66fkqBdSLdmRrIGn80JFp9rTx91gzHxGVTmoTb+QJrMzNQk9QAMGBK/IvMvG/YyIE/HTVlxBezN+13VFdfNOMd8YbQBIMNIuGQThLQEIBWgazPYEbQSJmIQFKwVSskBcu2jmSgo2/dLOMQASITpK3BhC740NzZqBbescSYunjaL5yDnYffgcfpG6PUlBRBRLWdu3fuSJiWuOrClipcO3GW+xw/OSNq/OBdMTctTTeVXlW9NweGwyVH3HUzYgcPeJZbW/u3b9iwpTh93bT6bftVZKcS6BtLQ26/3XTNnvPtgBLiHXewKY10RkqG4RzgLCjfX/XjuguXH9z87HozwhlpGCwBMzDBxtZwhg6QlmJAkMNQSuJcYck38/IP/PRYzhFcu3hVuUWYCJPhkrQlaxJSwMc+tOsu5YoJlbNnzaHEaYlHp06d2bjmFe8SdjjhMwwd26//UUdI6NVxI0YlnD9R6XcYIdRYU6vWvPAyIkaFfWEaZn/PD7SRIISGhSFpabKoLK3ApZLLcLEBpVS3LpbYUmJYs1WW4sTQVuzqlE65Y9NOPWj8wO9wJz9HIXbX3ybU/1Kqn5ycbPpqePprj738u4wtGcot3AKmpbYOODsh6Mr0TlJ+YmtfPCSh2d+sRk0bJT9638cOzr134ReJ6HQgXYtFE4YhCs0ASonoIoCvdZ5r3TJs9Mg/Z+3IHntodx67lNTRjnApNEHrwHI3ElYtlwT1lkBxcN0zB6zfAvXCbq1l9/o7K+qGIJgCqDOb1JDEocbMm+afGL18/B+93nfkcfpGJCYSALjGjn4uZvpUz8Wcg0LV1enqPTulc+Lw28NuvmO6IzY+3TF3zifdwmmGDenvdU6ZfubkBm9RzdYtMbWFBejv0IKaOxHq6gNXbLTCDX1qAgXuf2qnUnJqsspAhjFsweCHJ1ZMXl5+puSWosOnVbgIkzJg4BxsMBIJy6hQCIQiBOcOFOHc0TORjY317PCD42Uf6WMNmATFBBaAFEAHTJ4wb6qcumx6zYwFU9MGJ4946vS6UyltTc1L2utDoTs6BlN4+NHGM7U3D4jq87fjuUfnVJRUos3fZQybNhoJQ/ruJCJ1btepBVcuX0Hs4Hjc+tnbi/IP5g9c9/RrkV0tXRBEREQBLS31Sv57fdYMh3RQfVOT3rd+b0jCwL5/l1IuSE+3V1DbhPofREpKiigqKmJm7rP74V3P7169y3B2OLRDOwk64Dz0hlHFd1JCsJoUnejUETdEiBUfv7Fk7r0LPURU3V7dPqjqXNkPnv/FM/ecr6zqGxkb5psybWouX/H9nPo6D4SMCd/GzIf6jR6YNnDUwK+ezCyUF4vPq3BHmHDASbKLoJmgdUCsFWgqddfYBMBa93KBv34yNrDYGoYmKAF0oZ2Vm7Fk1YrOpJuXfI2IzEAj6p+vv1lpP2Hg0BzHhHGnIhLHTejKO4yWI4W6Jf/YpNDhY25xzZiaDiA9+CMtZy9McodF1g9eOK9qxvIlbnnxyugL3nRcLa9Szl27XQPioh9h5ltSU1M7/6m6IIGTOEkTEXMnf6/mQk3S2XMlIe2NHezSLnKRE0L0SMdkUA4Hgr9FQbeYHC6jSBKIVcCPAQyTNJQQaPV36Hkr54m7v7TqxVF3jP5RQJdKNVdrVpwvKUNXQwvKzlZ+GcCG6HHxBcy8eMqiGbeUl5aPavV1DIob0v90n6HDX2HmkF1/2/KLE8dP8rzkRRQ3qv8vxhkTx00sKfn1wU25ZoRwGwYcAVcsgTd3zSLAFIiRsbLkSIkq3HN0fsWesi8OTh76tN31twn1P4bExETyeDzqnom3PXdgY0ZibellFWdESGUyBAlr/O91py/TPzqPAym/Q6Bdt/PiFcl6wW2LvhRwWHIeSM95ce+ruxZnb8+C2eGDIeA6PvTIkrM5J5ecWV/wwtg7p32PiK4B+Iav0re6cPbhX+fu3p+0f3MWdEu7GSbCDVIGgmuHg56lQbd3Cpx4vRfA9dBob00CQwiFDrNJ3frxW42ZC6f+H/Wl3IyUDCPZ86+dgIHmlCSiFi4u/l2fxXNfLik6hYSOLlzctAvhw8c+wSWV1TRq6NFTKV5nYiIUjR10gpknwurih+DyxVU+p3ik5eGnXGXbdqjw+Pgkd1T8A2lpaV9J7WGUd3o8OiMlw6AQKj63q+i3c5bP+82+9N3KZYRIVtbUUfd2b1BgxTPAQkCyQaQAE9pKshlgwQD7rdae0DRw9EA16o7RfyCiGq/XKwEMv3L58vSmumY0X2rWRfmnbuws67w1ZETIloBsav31zUsOOZ6evzpjw76B/uYuDBk5sCtiQkT2hAmTdp87e/ZrhQcK+nXWtuswESEknN0uZfQmb0ICwaENhBqx4vDuPD1g9JA/MPN2Iqqx91D9cxD2U/DPIyMlw/B4PKq6oPqjuXtzbynYf8iMdkZJoShgUsH4Z/Ol7nomAU1dzebYKePkzEUzdkWOjs1iZjqTfeZr2ZszF+9dt7Mr0u/meCOW44wEvlbeqNY/tVG/8sirn9n65w0HW8+23gQAzqHO3FmfnL/s7q+s+vZHv/WJjqGThhmd6NAKPnY4BUhoBHdBMzQ0+wHWgdnznltP3Bys7RKUJDSpVjVy6mhj9o0zD4xaMuZhr9crk1KT/r1GxqpVmlNSBEaN8sbNmnw0ZvIEqdnBXHKeq9PX9dPFZ17k9muDJqR5fIiPp0DU2UFEfiJqof4Dn4kdM/rQgKGDKbKrnc9t2qLPHz12LzMPDtr//TOHk5SapLyrvHL08vF/mrZw+vFBI4bITuVTImDvF/AxtKrZOugFazXvZMCjqtvckBgkNLTya0OCOs32qwAurFq1Sno8HlVfWDuy9vxlR3u7T0EbtG3NFrFz7Za1LWcbPcwcIg0JaUgwc9+Ws9c8B57NzNz493V3nso5oWJcEZo7/Vx/9upoImqZOWfWr5NXLhGd3ME9aQa9xQU9YGnDAg6W1FrbxLm798fmeQ8+Lg2D0xPT6Z993uwI1cY7Jz7rJFbMHJP+61ce3vXqdg5htxCBk8eK7Ho7vQfF39ztxB904Q96wpsSENraeWqyyRxKNOem+c2zly/6YUpKigGCatneMtGv/NDQ0m/6tWG4JZuMMBkmQ4QbB/fkq7OnSkZVFpVtP/FawVMTPzLtZ0R0FcDDfIWzhwwf8pOTWcdWZazLRF3DFTNahhnM0lpKB4ZE8ELAPRNAbKkOglpLq30l0Km72BkbimUfXVk3/8alnw08H+LfldoEolTLpau09OcDbrtla8npMsQ2tVFdTrZChGP86FDHpsAEVS2npBickWH98OrVRE8+6fdDc4f2wa0NQkMz2qrLHCgvmQXgPNLTBf6J7nWvsVRfe0n7186fuZC7qXwDtAILBlndfuuiJNhaOWI9W7rXLwn8e2CE1c9+OMPdiIiLbQ0JDW3u6rSMvC9VX066Vn0NDq3Z7TCoubqFX/rzK87TR86sGTxmaMW2h7dUEjOt/dUr486XnO97Lv8MLlVcUgY5qObKVfNqbV1Ic2PDIgYfxEI8k1g85SvH849PunrmqooRoZI5IHwj631ojT2L7vephAa0RqjTLc8cKDJHjDl2a8W+sz8YvGjkHwMRtN31twn13UdwGur42oJnD23NTehoaNexzj6ClQZ3d1L5H1RJgd6m0QoMJg0pGa3+VrXszhuNOUsX/JL60ykAlIY05vn8Q5cpm+Lj+nz38M7DqCmrMUPJKUMgiUwg1hEt/Q2m3vzyVlQUV31pYXHFirojl1Lipvd7iYiOgeCpO3zlnr7DBzx2eOeBPkdzCpRDOylKRgoHO6zaaeCiEFxMxyJgPacBzRqaNFgS2lSbusezypi/bNG3qS+V/jPrTP4hiXk8QXLe5j+Q95tBd638adXfXzTjO4Rxee02RSamDG3q2MONjV+g6OgjSOsxd+XLl+9sWf3q/NqKcu7jckgo0k4WgILrXz2eoDbVPcp9oGDN4T9Xnaz4f8f3FaooI1JqHXCT6l5ZQ9e9wkDvQVUEXmvNkTGRiO4TfdHn67LaQsy076k9N9dUXYCEEPADYeQmX53J2d5sDos+Oiw0InQY+xXaWprR1NagQoxQIkkiblA83XbTXc5x88avHTp4wNOpKamURmldXMtfqCmvOZBe/ar0t/nZYCIRcKCS6vpaKgWVHJAQcMKhtNz86kbVd1js79ur6g+4h8Tm2jZ/NqG+J6l+sifZrMituHfbc5vvOHX4nBkmogw2+ToHd7xlK+p6MuVuTaCAkALNqkkNnTbMmLR8ctGgxYP+GoiIYwC0ElEdgO9xtX/rqEnjfpG3L2/RkZ2H0dLYpiKNCCm1ALEQ0hmC0oOlqr6ybnDFmfJnpy+b/Rmu9f2A4p1H+szs+xozHx09ecQPB04d/uWMNbvQernZjDZipJCSWGtoZVrSGpJQRBBs1YQVTJgOjUZ/s5q5fIYx48aZm/rOGvDKe7RKgzklRYiF83/WuW3bVH/DtZuvejeaQ0MijbrNmfp8Xeuk2JKKbLV33xrRJz4fQjvQ3DKu5bXNn7746iZHeH0r+7VkFR2FsBuGdGDUqDwAwDsYNHjzSsQqnZKSIqZ5ZqZdrbnyqari0oS2K23akE5hKKNXHfotLhIc0MVBQ4M5NMyN8HB3pbWXCwwg/krFxcH1l2rhMkLIwQ5AOxBCgqKkm7qafbq9sZklCE64RIKjj2xRzXr83El01+fvOTY3af4PabhjF2ApTzIyMgyKpyNHNx19cULhpHuP7zhi9nFGGf4uE6YAiJzX1fqIrdxEMUF1AiEON3U0teDA1lwaOmrYzwGs6GkF2rAJ9d04w63ivOJrnPjao68+sGfdHu0S4VKwBCn9hq2lbw3dq2pqRX2SBMhg7hJ+zLt9UedSz4pPEpGPmaN3v7h9l1M5QtqKm1PDRke+RgMde5k5a/TEUfeNGDviZ7lb9vcrKyhRIXCRQU5BXRrhMkL6r5m87cUt+kT+8eSqc1W5JfvKHhiZPDwtYKpy39UTl/YOHz38/v1rswaf3F+IULh0aIhb6A4N0pbmlBEYidQAhES7btOxQ/rI2bfNPz/xzumf01qL1KLUd32iJqBLJa0U4cYbP5vQ0b6nw6cml+/I8A9wuB0defm65NzZ0H6TJ34ubMjQzwk3oeVSDWqPnoXr4hWEGS66oLQv8aN3OaOnTnySiMr+HV1lr7HUlmtHa+69VF69dcOz67RQkpklQXdbg79hRxjIWrLNgZUkGiZi4qIQGRNxPvhfKveVf+paRV2kv8U0HTLUYDKsTQHMMMkHQVqEGoZVxWaJDr/Jsf360Ip7bro69/OLbyKiK0888YTjvvvu8wejyCNPHHFMvW3qT6pLz99WefJcXGdth4aQQjHAEiB9vZSv9/SXMBkRRqQ8m1+ij2eeuLHpeP3tUZNjN9lRqk2o716qfzqdQNA7X93yROaaXVFGo1Jucgtrqlv1tPCDY+pMbxKdvi7dD6w3MYjQ0t6il9y9VE6fP/3HFE7HASBnbcb9e9fsnH7h9HkU3Xg6vWDD4eem3THz50RUDeARZt40bPjQPx7anvexnF0H0FjXqGIMtzSZoP1MUTJSXj5brV79yxrn+dPnfzS7eNZyvsrfpQTanzCpv5eZswYMGvp/w8YO/3bBzgNGVVk1RxuRJLW1i4jJarxYa1eYfWzykluXtc1fmvwlImp4Lxe9BZpIgojquL7+jpFG6Mtud/T88vWbuK/q4ugWv27btUc3kgHT4QdMH1wiTCgyudZJPO6TH3PGrlyS5Vqy8KcBX9V/i/iDqX/ctAHbjnuPPnPh3Pl7j2TkKyec8u06Nj2XWItsNZgiYyIRExdVECBrXLpwcUVFUTlccAPsCOh8teWvajmdAgG/WSZCB3x62rQZctjYYc8S0ZVtD21z3XzfzV3MnAAgBkAFEflwH65cPHT+uxVHzr60e/UO5RYRIEhoZmh+E/KHAkEHfCccMHwKu9fv5v7jBjzHzONTU1Ov2l1/m1D//eg0QBwlO0/9ePXfVs8vKypX8Y4+En4AFHBz75bQBERG3RGr5c7ErAJ1fREgXYKfFfxQ8CmfjhvaR05ePPX42GXjHwZAXM1T/vbbBz9dsKdAOf0C659KF2VFZZ87X1y97MLhyh8PnDnkZSK6AMLHmwub0weNG/SX/ZszBp8+fFI7EYowI0ywMhBlxEm/z+ScDXt18dFj06tOn8s+t/noX0bfOjWViK4A+D4zPzj6kTFP7311241n88+wVE7SEFBM0MQQ8KHerFXTl8wxpi+ZvbnP+Ohd/+w01L8YGQZJtYqZlw2S8oGu/lFf8R8ukI0lpejwN5BD+SFMhS4iUGwYhQ8ZhnHJSei3eNE63Jj8+cDe+3dlNn1V0SpOQYqYtGrqD85XV95+7sy5OHXJxy5IMklAQ0EENtRS8IMZJgAtpJWRQFN4QiQSBvRrAgCt9ZBXf/Ts/JrKyzAQIgWLnsk0BgQLKKFhQkMIsCDAgETsgD6IioveF3hsXYV7Cu577S+rf1Nz/kL0gEFDyktySx4aNX/UI4PnDXt52183fv1kwYm5dSV1KsSIlFpJMIxeyxTFdZpjDYbWGiFwi5bqFjN/e35M/4E3/DQtLe2bqRmpBtJsmz+bUP9FeL1eSR5Sdacv3rjx7xt/m7s7R0WFRAjyB5ZOMlup8XUxyZvVTYODRr3WEhNBSOYWbuNbbrvNvPHemz8dSPXFzsd3PpS/u8AVZoaqcBkiDYeBikPnzKrSioElRUUvLlq56KP1F+p/Fjso9njklMh1zJw7atzwX+XtyftS5pa9aKiuNWOccdKAJJcWFOaIka3VzXr902tRda7yu5NPlCVXZ1U/1NzR6Dj4/IEh0e6Y+nFjx1NpYTFzlzUGS1LAIANdqlPH9I0TC29d0DR92ZQ0TmGRmpn6HzmpepFqJ4CvcX3Nq+bRE1+vO1O8or6mJoqbO2FoBbgciBg0uCl+xPhDjtGjnqUJI16F1giMtL4rx9prW+q1y0cvf6v8VMUr25/ZpEKES/aMzevuqbLr8xGCqRQ7XU4RFh3W5BgWWgIAF/af+9zlsprwjoBOWGvVM1TB1rpwkzU6tJ/JaZLP14U2tJld0gcKMQQRMTfz2Jcff/aRNX95SXbUderIvnGj8A3xt5YLLUURgyKyFt666EeVp8uztpSvI7AJySJQ10Wg6//m2lTSQLjhljm7slW/EQlfrT99dSeNJ3sFtU2o/2pnhCmVUpmZozf/Mf3JHS9uZofPAYd0kFTidQue/+Hp2E22OqCvEpLQ6G/V02+cLacunfUriqCTAFCcWfrVYxnHFl4tuWLGOCIMAnN7e4c2wp1CGk4cyTkKv99/a11X/a3nCk5901+GJwPR5pe53P/a4PGD7j+y68Ckwsyj0F2GCjMipfYrhFOEcGkTR3YVqsrTV6eczj3zrEInOura0Xy1Gdeu1EL6iaSggD7VhASgnVrf+pm7jRnL5nyXIums1+uVaZ60/9gJFSBVQmoqUeyAbADZzDywX3PHIDQ0xUL4nTBCutA/voiIqnp6LYx3ex6dPKS8Xq/sO7Vv+oSFUz5/6tDx5bVFl1SkjJLQvVZ/U89ig+CSbT98HBYWSlGRERUALjFzSMaTOzylJ0sRariE0AFXBQ56rFoOXz7hx4zkmTRq8uj25vYmZ8XFchdFCVxqvTYLwA6Qz9nV0kZdV9rNAY6Bsvliu3/PyzuN+ISY+5l5jpQyO/v5fTvOHDh+0/nC8ypMSkm6Z2vZm5UsRFD0p4lClYP2r8sSg8eM+hszH0pNTb1m2/zZhPpPIzMzU6Yhzbxz/e1/Orwlb0jb1TYz2hFvSL+AhISC7p6B7xl5p7chVAGwBgurv99ldurwfpFi5so55VPumPanFKSI1M7UUa/9Pv23eTtzVYQRLtvNDvgNH42YOlKOnjYe/UYNOO8Od1eZquuCy+EQbW2deppnhg+AWDV+lUHDHbuY+fDIMcO+M3js8J8e3HnIqD5TbYYbYdIwibgTiBCRsu1isz58IYcth1ODCYIcwik5sJaFSYME0Gy2qtkr5hjTkqc93HdS32czMjKM5OT//Dhi0EPV6/XKVR4PB+rI1XhjPkDwegV5POqtX4t35XjMtqq2H18uv5C05vzLwu/zs2EahODGU6ZujSd3l4Cg+8THiZi46DIi4qvHr86qOnN+fE35RR2OyOCeUnSv+COgQ3fq8P5RYuGdSdWLv7E4GYA8m1k0r8nXfI9p+HYyM0kpT2St3r1+6sIZHzmZddIXFdrHcb7ovD5z4OyMadOn36q13jh19tS0ypsqV1SefQk+nw+hwggcY897t7dCRXbXbgnhjihRe/6aynotc0h8Qr8H09LSPslelmm99pHbsAn1bZGRYhHH1eM1Kzf9ff29J/NOmTGOvgZMi0y7U7l/1NR/XRoFEiBBgeVtWifdvtSYu3TBN4moWRoSS15e9Fz2xr0RutWvNAAdpvXtn7oDk+ZOXjNx1qSnwsdGHyaitl5RtIuZowC0BJ3diagRQGprSeumfqNHPFq49+jsvF05kC1QLsMhBTMkKxEm3YEoiqwhycBEjamVNeJt+vWAEf3l4juSj49bOen/eVf9i8Yn7yKCXWZOSRFBQ5VuFBUxpaVpvMedaI/Ho9jLkoZQwbldRalXSy//Zt+aPWa4iDAkEyiwZNGSIwX8EgKlnhEjhmPggIGHAKC66uI9xcdK2DAN7ZBCKK26PWg0AxoKnejUY0ZPELFDovYTUWngEM4BeBawPCW01ljgWfJN1amHuUJDphVmnYKEkw7ty8fQiUPuZ+YsIso7tunkUxWLy758aMcB5Q4Mhoi3eO8KtiJUS4dsIExGyYN7c82Rk0Z84vKJy6/RJFpvd/1tQn1HSElJEclpyYqZ+2794/q/5a7NRhhCBCnuXqxnMqztpW8nQHxdoR/EcLIBAeBaV72aMG+CMXPxjPSESQnbAOB8RsUXVj+6ek5x4RkV54wQ7aIdH/nax8THvv7p20OGhGwGACEEGs7V3X0it3Dy5fOXFq5Oe2lmR3t7k9sd2vhK2gvn2vxdR8aOH4vExLGnw0aGZS8fu2xOyc6qL/Yf1vf+wl0HosuPVyi3iBBSS+p2dgdAgiE1Q0sDihkmOpgNH+atmNs2765FnyQi892YhnrXIsT/drq5Cjowlvr7i1U1t5UdK55z9cxl5XRGSjbNwP4wDWHpg8Gs0Q6fCOkXgX5D+x9kZrnp92vvuXimihwixJIzWUXNgMmehrBq8zRgSH/0G9RvQ0pKiki9LVWWXC0RpSXbkRAyX0+vma6QAiKiS8w8PyEuLm3IyEPf2vHqDufF8hLz8L78USPHj/sugJTJt034f5dLypYWnyga1nm5TYc6woXp75no6/ZwCEi9NAJ6/8AorQtEGRt28cDRA37DzDvSPek+24zaJtR/eK6mJqZSKqcib23OC5lbMoY3Xm5UETLcmowBujWF/0JNFkQSLE0dGRNFc1csrJr5iflfwydBzDw0/Zev/GX/9kwOdYRQp7+dF96ZLG78yMqvhgwJ2fzlL3/Z8auf/2r8scNHHnvo93+Ze/HEebTUNKC1qQ1OpytcSNxguByJrvCwu0sHFOFQ/z6IvyGhJfuvu7f3jQp/5VO/+/TM0SMG/+pkbtHH9m7ah9aGNrhFKEhJSJIgzYEd7owQh8DVrmZ100duMmbfvuAPFEdFGSkZBhHZzkO9ShCcwkxEmpv5C/WVVwu8D7/q7OrsZMmCtBABD1IFFgQTfg6PjhQR/aJbQxMj8i8cqFx1qfRi//or9SraiJGsezuTccA3QcDBThnuDkf8gH7nAosG1Wga7X/98Rx54gnHfTPuU08WPPnDs68da684ei71cF2dWbj/iB49eey3uIOfJaLKiwfKfjf/poVP73xhu3KQggZ3Z1zdm2wZ0NRTABDQMDQjQobKmooqs2Bf/riBowf/1JPu+VlGaoa9gtom1LdJ9TMyJCWTWZp17mcFe/JvPHHwhD9WxDqUT4Mg//UTMFBDVYaJZtWsb7/7I8asBbN+QkR1zOw4uDr75az1eyL8je3aIZ3cZ2B/mThnavaA2QMfT0lJcaalpfl+nfrrAaxpulM4zb5x8UZTxTUYnaRDtYN8Pj/7yccdl7q4sbgOp+ATDpcrYsDQgZ5j0ws9Q6eMObzo1uU/nzJr9s7I2IgHNrywLqqzqYtCEEqkAIKEEoAhNDq7mtToSSON2bfOOzJq2bjfPfHEE46k0WBOCyw4BSg1cPanWjE9sOo0ZY4fTwCQFHzQSUmvr0kHvp2EzMxMJCWmMlaB32KJX+/a6Tu5WFk/k5oa/Mr/gBHRQx//apQccKSKpNNnthf9aPq5igcz1u1WkSJKEpyQLMBQAPnQxV160JChcvDgwWfIQV37Htz101OHT8ItQ61Mgd9YchdEkCCz8XKjUXm8MnnYjcOOM7M4vu/IZ1uutc3qF9UvZ8Ti0SfgRDERdZPslbpLg1tbW+E2wmVbfbPK3r4nasS04S8x8xIAL404Mfbevnkn5l06fUm74RbX2aIFIlRFgYXn2nJNMyBAbCDBFS8P7z2kRkwe/cOO0paM0JERe+2uv02ob3VSCiIyuy7wpC3PvfbD3Wt2qQhEGA7TEeh6U7fL0DtteBAImgPGKQahSTWpkXNGG+MXjd/dd8mAVwHg2rErtxbuOzK3+NhZFWvEyg7TZ8YOjEfcoPitACgJSToNaUgYkLCd63jEintWJlTtKl6af/BI6pYXNrnryus4RLiFVoBTSBjCOpHZBF8qvqyriisQmXV4VuWZqp0rli77/biRYy4ciu8Xc77xghYkSVNA4k0KfvKxiHVQ8j3LO+bdmfzpYFR6X5CEhAAp1S1usNoSaXjT0cS0t2hadH//+n9nr1fC49G9STQFEKleL8Hj0W9Ffq9LO/ltf/fbvFQMAF6vwKpVbyT5QM02Mz6ekmprGatWBeZJkxSDBW7C385XVX71xNHCMY3lTTrcCBHWagRLh6w1MHjAEEwcOTH/0tbzP/D+fc2ESyUXdTiFCQQUI69/3zAYDmGIwrwCjJ437lvM/AyAtuqKi7/NWLN3QLgM/1qf1/qo+AF9ygtfPZQ9Yfqkl4yRIVfX/Pz5j1ZWV3GHbueovlGOcdPGQwt1wSqJkq/u5JW06tLqnd6SNXCZGsZ1fMqBzl6vcepu83GCQzvI19KF7PWZRnx8nz8x83Skwt5DZRPqG0/K1NRUwczOjKf2PLL1pY3hvga/inJEk2QJEwr4FxQ4wQUjmjW6VCdTGIlpydMaZ31i7meIiJm5z8b71/0le0uWjpDhJEiAAQqJCoMrylUMgGsTa7kXcQS720e5i7e7Qpw71jz46oDWK13aKUKEwdpaVWRNxJBTuCWJMPgu+3TOy3tEy+m6H0FqXK26ghCECFYMZSnI4YRCnb9BL125Us5eMu//BSVSq2bP7ttaWnqfeaU22cFwwuXoAKCIYZIUpiGlzy+oXgjRIgxnp+GQpnAafkWOLimpC4ahIYQJCR+gAb8OgzB8cIY2Izy0kIYOPQ1YxijBRhusAEkRkS/N43kz4rw+/WYOBRAGwB34tg/X75FqR49jkj/4Z+F0csCGj0lpvL6hFZiyesuaLXvTZXoi4CGP4mrfvdVnKnLWProhYDdLlrOTJjgpRErlQGF2wWdz8rLDjuUc4VAVIgxtQENAvYmZEzPDZbhETc0lVXq6dFhl3oVPDZs7+NEdj22pqSuvSzhTWqSFoZ1GhBx1w6ARo0ZMHP6F4SOGdBzJKHC1t3fQghWzjWnL5pdN+//sXXd8HNXx/857u1fULVvuvdtyw93GRTKY3kGiBxIChJCekARIcicCCYSQUEINvQYJY4wBY1wkufcu915kSZasrtPd7nvz+2P3VGyZmLSfDXp8Fsvylb29fd+Z+c7MdyaPzeo0pus7rpGglGEdv1jx1tJXR44b/Z3NizfbXvIaJ9oqwY0C45qc5JQCwVASfiNO7t6wS62Yt3REh17tHx6YNfSB7NRWRapWQG0ajgbzZFZWln3D2Gv/tPLTJZOO7NhvpxgdDNIK7O5uYtGgdNo8Smoyshfstm0SbHJmoDMRWALVdrWekjZBjp82+m9EVAQAm2ZtDGyav65HqKje9htew+nvB4frLKg69GIw5RXkURQ4AoGACAaDmPOjOSZ5acv+z3c8VjBky9Mri1YrnyEFK+nInBJBsAYpAimCn0zBWmPTynVKQAqvlKRYQ0FAgWFIjWqrVnUb1leOumDshh5pfZ/PDQSM9MxMu/SLeY8d/fjzW47lLUZbQbANGyCCFBLSMEFSQBkSHo8XpukDPAbIY0J7DAgBkNZgIaENA1owDFshIg2wjEfSmNEhPnp0DDp23Ird+66r27X928XP/a2vsiGVJ86qmDV7W2LfHjMweOg7LnA2gGq0P7+uYMeUwzkfvhbasyfWH7b9hkcK8kgLTNqA0OwVpA0RMrRhEwBlUD1LwwYYJc//zZKGZGahbK9RFt+u4z5u2/HV2FHD1nJurkFuiRhzqA927B0ZqYrEebxJReiUVCS6tF9PmZkqEAiI7OxsSV09y9bPWvn+oe2FN6ybu155zCSplQCzDUmEzWs2Yu2KVbGVVWU6VvqEySY0s1tYRVBRDeyoehUxWAN+ePno7kN8/MixiSA8Z2jU+1gasWQqAQ+HaizetWmP3rBpE5EB/4gxw/Hd++6uGZs26uke0wY9QUTH3es1EJUoDiYFK4edM/TdTQM2fmfD4tWCyQ9oA4CEIKejj1g01NQ6/X7OWQrBIFZIMGLFkk+XqO4Du99v7a9eYPaMX9Ca9W8FVDhRXrZMz0y3K3ZWXJDzwns/XTJnkZ1stJWktMvTi4YhZ6frlzLcoXasYUiBWrtWd+jSXoyaPm53z/TU3zMzHdh0ZNrHr8y4e/2KdSrel2jAUtB2BAYJKi8qQ2lRcTqB/vri0RepMVrO0llZWcgN5CrOZlkVd2xPXGKS825Cgi3tqrHCGfQXrTF0Ew4xFCsBQGu7yVQMhqVCbCQZ4sKbLqkYef65dyhbUVrnywnIAljHHy87hqKiQm0LFmyFHeXU6Pw+zUxh2wmBpWAIgtYalrKhtQ0pCJIkaRaoEQqkFGyfwSHy8jl+6e80cUSgbsWKTsdXrplUvnodwkeLEInUwZI+xHbqMiB59LCr2k+Zeicfq72RiAqjReV5waAAoMsO7v3Wpg8/7F08Z57uxkK093lhS8AWAlIDSgN1XgHFCtDs/F4aMD0mYjwGTNsGeX0ogYa/Xyp6XXfdJGYeRUQ2Hz/ew964PuvYsy9dZ+09EBsqD6PONOHrlILyN95bnDh++J+pd7+POTtbBgIBMeKKsT8p2Vs69fC2Qx2rjlRpn/QK2M7I6JrySggibiMTBZ1QbtdSrxLcGlEBotrKaqqtqeliek2Ea+12tTW10MwkSBBrQCFCQ4cNkUMmD9Ujzx3x9vjLJ/+J4qkAALieB675ZGngld89f32X3r1WZyFr3J3ld7ZTyoZwo3wppDN3rIWxPc4tQhBCwOnkYhjSIBXSWDDjC+7ap8vzzDw0GAxa3/TQ/xsPqMwsgsEgM3PKrGc+enf+B/PYZ/uFYEG6wTP9iq9J5EwwhQYJBRthsDfC0268Qky89Lzvu+2ldLy09OpwTb1ZXVtjExnaA0MYJOEXLI8eOKj3b919aWhvzYX+3nFztwS2eFKzUi1yC1viO8cTZZK9+p3ltxUePgKCYGiGEGgYHk/UQiMsu96QlE7CBE6jQRghffl1l9OE6RO+G9fFu46zWaIgqACg7YBeD/S94uIOnUcM7uPRygQJqVhHlGIJhiE0kYDwIVwPQ0UMf70Fqq2HZWtEvEDEK1BPQpn+WAktwOGI09hgAJ1GDILasSvjwJvvom7BfJ1gM/sT2pLVoQ2O1YVF9foCVbFmgw4XHZ3STtW/xcwXIRhUWQClpaYyAJhe77HeqUOQcqxcYPde4Hi5nUQQMmKRDYC7dkBM20RWcX6hTQ+kTfCAUHesFPLgYR1fXYcar8EiIU6LXpbJYEkkbN6yfVLt7M9mFM6Z075i1SrI45W6xgJXCxve2ARR2aPP5O4HL5wcWrLojzRpygNrXlxjElFx0bIj9xVdUfj2zBc/UCaTIBAMEAQJEMhpoafGduUvJ5I0NGxIjwFofSQSisS/89u3e1SFQhCCUGNVKk+iV5530QUy/fL0lePSx/6Wupjz3O86YWfu1h++88jrP92Yv77tisXL9VXXXze2ckn5fft27hq7f9seGNKAYOmM7HHR0y2gaiihYs2u6pi7EQSBNSHWiJVHtx1W2xYV9Ovep+e9WVlZfwmmBr/Rof83HlDzgnkiKyvLvnb0FcE1ny1rW3u4WrWVyVLbCpqUW/h+Qj8+8CXeqjPKxFG/tKFNRnm4XI278Fw55oKxf4rvEz8PgCAiXbqj9I9pl6T5fYbvO4vmLEbp4VKVKHxCCEFSS+TPzqWO3To9z/V8CfloOwBkZGTInJwcPfru0RYzD3n/wXcu275pO/ulV7JWzuaI+hgnJG8bdVgbuV32aFSGK9WkC8fKcZdNfK7DqM4z1ry4xqTMxqwx9ey/VRjGBGVZ7V0bc9zlK70AfO7bKeza8Qw2b76ifPVGreotIXwm2nbrxDHDBxMG9P4EPTtlodSW8PstVNTEwLQJhwsDe196Y/rBL+baQwwyI5KBjknoeft30KVdSk3R5wtiaxfkyu2zZtrDBvadljJq7DTKyprLzDKKRR3S0wMdOndbj3PPnV5UsOXSmlWbOpUtXMwdyyrZECw8PXty31tvEKpbl09Cgg4b9apamNKk4uKbSt6e0b548VIdO3SQOPfbt7Ls1Ss7khT/GLNOOf7mu+8dfvmN9vWr10WSpTSthBjRYdp42KaB4o1bULdju1r1110YYcj7ee/efOrde+6W7C2ejhO7vLM2Z+WVu7Zsz9i8aLNK9CRK2ApOHtwph4qG9Y6B01Eu+KS7SRKgwdymXRtOSmpzBECHUH2d/1hdme03fMY5E8/B+AsmFI1Kn/j7nuO7vehOT/AfWnHo23Oe/vSHG5asHbh6wQpY5ZZKofZy7eer9eDOA/5kqQj2b90HL/klQYK1RmMMJhqCl6ikH7NzLuSKEZLSMFkigeLFolkLded+XbOYOYeIDn+TFam+0YDK2dmSMtPtkhX7bpz91uzvb1y4RiUZSdIdsu6UVZ8ESqeXiGJmaMGotepU+96d5TnTxi0fNH34/QAEM3sA+Nzxz3dUbK34R8+h/Z5aMXfRoHXzVwD1pBK8sbLqSCW/97d/9GLlWVWxuuKXiaMTXyOiMDMLHMbUOX/+9J1FsxbFyDCxSa60/gmlXSc3cjl/01rB9AH1dp1O7JwoRl0wrmTolWODgUBAzC6cfXJiJiuLiahkz+I13b3x4ldk6ye6jB5dHn2MvWrVrcWL8tN2v/MPTYVFFKkPacU2e+ITRXy/Abr7FZdNT54wYbExYdwTTV/7+PsfeCJ79lEbYQpmiTABJUePI760Eu2uuHhrgt87+ND2vXElG0rgOValUVk5CMBc5OURpaezC0QRANkAspm5k5274r6EoQN/WvbJJ1S2oYB5yy7dtqhKeiZOyovv16fh/Xnz5qO+gVsfK8tfZnUcMczrO3fswzR4SBYA8MY1D0Q2r+1atnql3VVKj1cp1NabiBsxFImXnL+n/bp1HQ6+/l4crd1qVyxbzYnDR9wOYG5qyjGno/86/OTIjkPTDu0obBMqqWMTgkwh3Zkyoom8I4FPgT3CzfUTgTp26kSDBgzMWz5j8TV79+3UfYf1NaZNPy80atLIPw25bMTzrpYDanaVXTjv6U+fWLdwfer65RtRd7zajhVeGSP9kkiAQkLkvPoPbXoMkiFBQpuuBxrVEGiQZmmmlUqIAr9oyFQJMKQwqPp4pV7ycW5cu27tnwVwRRBB2TBQqxVQvzmhvmvNO816LOf5ednzdAz7hbAJihz+s3G0RfSGl423GZ0MUnC5JgaDBCAlcUhqnHv1FOvSb13xXTepIhb8Y+7n1WUVqbvztz7dZ8qgR4hoHjOP7TOwxzO9B/e5ddGsJfLIzoN2rBEra4rr+J2/vB6/c92W5zv37fTDzx/9eP9nD33Y9fDeI8PWLtmMYweLOVb6iBRcXrOlki4nrcZNimFICFg6Alta+qobLjLGpo37LREda6mmkLKydG5ursFpaWrbZ59foMvrH5LtEnsB+A5nZ0tkZHQqfvW1v+15670Ee8cOFonx6DQ8VXjjfNi3fSeOr1yP0J6imEHVtX9Wa5akGGMm//r999+XGRkZcWXPvda/7sAh+PwJov2ocxA5dBD68AEc+eJzxHX0jq0tOsLVxwuhBEgZHgG/vwIAcOxYk7msIDALZOaAiI4C+BkX7vsioX/3F/HWB90Pz8+jjTP+gSHtvAHeuL6PYjooO7fdjMLSEfWREBDjEyI+HoDeFABEkFlGPv/03PKtWzkWgsw2SYC2UV8dwv5N6zB8yuhYf+/uiG3bDsLWxDX1UPV2EgAE09N1Wm6uTKf0wgN5e/5wZH/xEx+9MstuI32GRzsdSU7XnOMROpUAznei3fpPIoJ03cMIWxyfnCDadW1XZQz2rgsX1D8/csIocUlmpy8mXZJ2H8XTJvd+7rVp5sbfv//X7JtzZ8xHUXGxSqA2lOCJM1TYBpETtmutUFdlCaVrYZDpACm1lANoTLgSGoVUBLsqa5AOGcEaXiNeblu1TXftu/ryQ4sP/Ljb5B5PfVMTVMY3FEwpJyeHmFnmvz7/9fk58xJrjtWpZE+iaJTf0U1sdZPbi8SXJ6NIA8yQglAVqdEjLxwtR0we9QdqR1sBYO+ivfetnbtm6mcfzkL6BdMemrz3vMu4OBQgos8BfJuP8gvd+vR+fNX8FZOXfroYpiVsHbJl3sx5Oj45YXBMfMxgXR9BTXktCH6OgYeUpUBkAi1MW23QGwA7vJ372TweE6WhCjXukgnG6Kmj30wZ1fml3ECuQZmn6IbKywOlp/PBzxeogrx8u/PA3hcxcxdBdERv2XplZOuuBGvvQeXx+UWPa66kbldfvh9e/+GkTRsnHXjzI7K2HdAbX30LA5K8v9LHDn5E7bqtYGY/STLqWUNpGzRqMOJ7doQ5sxzhvTv0xif/ClmvUXcsZPt79DTMXj2Oo0/Pz+FwH7qJF85wjCMxWOKllwR17vU510au6V1j54YOHImv276TS177R3zCig33VEkDbbp1Q0JSG+gD++EhS9jaBsj0ZwE6CHjqq+u7lldUke0zqPPEiaipr4NYshq8dCOOxbzXMUwapRsLEGJbd+7ZVca2S1oCAMHcXIG0NMUBFpiKFwbvSr133bINvYu37tM+ES/gCqc4dc0Njb+uMdYNoxK1BoQA6lRIDxk2XPYc0ms+ERVvW7nlgRHDR4baDGg3072XffuX7P/pjEezf772i1VtC5ZuYYoQt/OkSGEzEFFupEWuHKCjp2oIo7Fi5YTUGLeYIIv6zGiyJwgaBgQJxBuJtGLuct1reO/HuJI/p0Ta+e9MSWgF1LOJN83Lk5mZmfbGuZuDyz9ZdsGOtdvsDmZHQ9jSLWx2NC2pYfLOl0+KinqxTBrsjrgLK0sndEqQo84fc3DklWMeA0Ac4j7vPPTmg4tnLNJx9bE894PP1fIlK8fu2HbFnJWfL/7T2AsnPUhEK5k5rXvfbj/u2qvj75d8vCh23/Y9qh21IV1p66rjZWwKSbGGTygNYq1guKGhbnaGTUUGoqGchiYFYRBCqk6n9EiRYy+csD31ipH3BgIBkRZMU6cSEIomgLoN6F9UmJtrVCxa2QlDUn/OwM9wvLInlxzTUrOK79NfJE9OP4zpl55HhrGXD+y9wkux7+567tWY0K5tdsXCxSI5dfBdAFYAqJRJiceNjikpdUeK+Vjpcep8wVSU1gscXb9U+KtqIGDCO2aI6JNxFdqNH/0zIio6lcapm11WABTv/MxLsZ61as2aJ7uPG//bvZu36ZpNW0TxurWqTgh9wJdotEtKpkQdoZhIPSA0YDQYk7CAWWkYMQjZzFZiGyROHg+rqAT25j28+6M5qg4Kpq0QMzbV9E0YVmWOH/o2AEJamiIizs7IFpmUWcfFfO2h3QdWvbtvtwhFwuwhEEE69xc3YCsAdgrY2KlZJmkiwmE2kgwMmjQ0dM4VY38dCATEoHFD3o1+3uqtFdPn/PWTP21fXTBi9fylqD5WoxLMRCkMQTqiYUYjEhKO8E2T6r7GibxfvVXMaYtFg+8qIGAwUdWxar1kVr43pXv7vwC4NC+YJ/9pzq0VUL8Wob7NIe797iPv/HL1vFUq2UiW2na6mh0rzA1alqdXKMVgcsb0Klf2rtKu5AsvuhSjpo580FWNN+a/ODdn4Yz5cara0jBYDkkdKnue0xe14VBldV3tSADeAALaBYu/8r5wXs++3X+5btGaG1Z9vhIVpWWqrdlGkg1EIjac8n1yRpQ0ZPV1k6FxTc6eNZgdQFUCXE01fN5VF3K60w1Vk52dLb/Um4gOuOvZdW9iQlxk/ey1Zummsd9n5iextmC/nZIsdlphNa5ff4+/U49XiGgvBwIe6trjY1615pGe+/f9oeDvu1G+ZSuqDx0ax8weIgrV5C6aGzdwwMDadbvUocVrRPywQRh0143h5INTd4f2HTV8Xi/5e3cu8A3u8Tr1G/4xBwLilEX2TqKquzSMfdT/kjADhNiE7YntkmF6BJSyKa5Xb6P/qGHYt34bqnYfRiwpeAyQIAMQZigKzOEFiza26dxtcs2qDXxoy3YMmDYe/e++CYWLVpG3rMpoQ4BOaYuU9In7UiaOvpso5kBToM/McUamUAfasP2LLb89fGD/o/kzclWiMKWwCZJFM1B1/GwnQa5IgbwSNeE6NfmCScawicNfIR/tavich3j88vzlv3njL29eunreMpQeKFZtzHiRbLSRpGQDfeBwIaIxEQa345YbPc6vlh0QTR7tgKoEoJUNrQkxIkauW7ZWdU/tc8nxVcduTR6b8tY3LfQ3vmFgSjmZOcTMniUv576+bGaeX9dBkRCk2IZgAQkTArLhponehMRfdus5AnhKMDymgWOhY6rnsF5y3PRxC7qf2/dtANi/eP+dG/LWjTi4c7+KMb00LH2kvvCmS/NSxw57s82gtrlEdDB6jkEEE4UUldTLux7AjYVrDi/uPbzfbxZ9lNdp09INKpZiyOv1CWFRE06rZV862uniyLQpaCiU1h3XYy6dIM+9ZNKjnh6xa06rFzsYZLed82BKr877YnxiwMEF+d74/v0C3inpv6B1A+9PveWmLjR4oC1Gpb7PgYBAMKg5NVVizKgZcs3q3xlxbbyhqmrUVVV2BNARwMHYtMlPJu3bcVvZ+s1JJdt32urv78jeV1aIjhdcXI3MjMdIyo+gdUNyrCUwdZKLmerwshX31Rw48Jvi2bPXtps68WeU2G4tl5RdVbJ7OypVPWI6duY+N9/CSWnjF3VbsWbc3mde80cKj7IwTEg2ARj10df0DOzzfuKYIT/YnZ+L/bu2svnRJ+hz8w3U7qc/3F5bUjpHhlWdr0uXIzhn+HtEVNHSuWVkZOjs7Gw5YHrqX4ft3nfz7i17hhZtK9ZJ3iSh6y1XS4oaJBQZ0jHM0kKtXaV7D+1pjLlg/KrBFw27z703+mzO2fDDVx558Ueblm2mfQV72McGJxuJEsqZWupk5xVIAIqdNn3R0EoaHRHOzdKV/45qrNAMFtGJWRJe8tKCWQt170H9nmDm/CAFv1FZ/28UoObk5IjMnEy18eM1zy6auXDywYL9Kj62rbRCYZgsXQvsJgnYGQ+BJsAEtJSI0o5XSgSDBZQOsyfeS2lXnl87/popP7BvsomZ27/+u1d+m/t5riJD2nGd2hiTLk1bdf73Lj4vXB+Ogn383ryCe2f/dcb11bU13Ra89NmqMRPH/DV+cLt5nUd3fY6ZP+nRu8dfVg0ZcO2yz5fj2MFjdqIRJwEvaQUIVm66wwn/nV0inASV03EIEgLVqlJ17tVFpl2RvmrwBUMeyM7Olsj452GZO4lUEFGobsHHWzv16t5/76Jluuv4iTe3n5Ie6DV25OW9Ro/4QYT0XEpI2MbMBCLlzPnjfcr07jUTYwfXHquAgPBH3R0i2m9vWf8DP8tX9r7zoffg8hV24b6njF6rV4/vfuH0N1T+gmfEpHEvEcUcpKwsHQVPNEcuAEAbr6n2r10Xu7Vg25RzDxzM53nzd1QsXTJyz4rlqGHm7hefT20vTP8zjRr5S96x7W515NgLR155i8mynG9TCAMAeM0ak7p0WVKbO++JMbff+vN1r75u7fxiviwrOYaUi6a37zElzS+mj3ssmlnn7GwPMjKsE/UDiIg5m0FEkeNbj//weNHxhTlP5bAKKSbBRNodlwLHMDpyeQRbaxaxJk2+OK1q6h3nXwJA78/de9/Mhz94cOUnSxN3rCxgAY+KFX4pIUgrDcHCrXN1IxPtxi98MvFzIoSebp01NRnrAo4aaQJpV4uAGbEiVpQWHVfzPvgipU2H5KeykHV1amqq/KZgzDcGUKNeWPWuksyZL8+4e/n8pXayN8WAZYChIdlNOHE0tPlnGNOk1VQI2ErD8EiUhSv15IvOkxPPm/yzaO3ousUb7hNe6jR22kjUVtVLX5wfCZ0StoTrw3jz8Tdjb/3FrXVrP1/x12Uz8+9Y8NFC1Icj6Naj68UFqwsuXvZe/kcTrppyHxHtJkHX1RRUXNErte/v1+etGbbyixUwQlrFGLESSsPWGkKYANsNiTRiCQkCCUIIYYYfOO+qafXTr7zoTnc88mkrOkUFnf3den7SbdDgqw98slCVLl/pTR494ifmpEm/AHBHNP1FRE2nFNsEJxj1eDzwSU8VgKpomE5E73Bh4c5B7do/0Xb4gMk7Z83G3vlzreM7tyX0nTrtwdgde7/LW7YFkDrwHSKq4YapTU0IbIBiR416ecDuPd8/mpfXbd3zL8SOHTJk5OEdOxEuKbHbDRxoJJ87/jBGnvMIA4T+A9+JGdDrt95uHbpU7z2kWBAg2fnSq6uZAwGBtPN/HSM8ySPjzG9vzPkAhxcvt4u37UzmXbu/12bDult51apnMWbMn4io7FQeNGWSyg3kGsmDk/O3fL7hzwfW7/vlstnL7SQRazgSNgoauoGvJ6FRryN69IixcuTYMW+FNlf1X5K/9LkVC5ePWJ+3Dqo8bCeKWEOQRyrtDnxkahwKCLjUQdOQvqV6lH9xH50CRqL1I1JJtDMS5bblm9TmYf2vKl5VeE2HsZ0//KaE/t8IQA0EAoIySTNz4mfPfPDsnHdns1d5hWAD0AIGmWCyXZfJ4RtPgz5oIOi1YkiPiSqrUnXp10Oekz56Zdep3f8eCASMrKws24yV741KH3M0PX3S6tLi46nsFZm+5LiZzEzBtGCYfkn86Qszx+TOyrXrS+o51kgwSgqO6VmbZ9HujbuvqimunHps7eEHUkZ1fSF2UOLHzLywz9Cev2nfu+NPls3I8xbvO2onGG0MbUiwrSDcaI5dXQEJAnuAinCFmnbF+cbECyc+SB1pU4ve3petaGa939AZ3s6LH+7WpUOnw0uX6fgxo+5m5qeQmVm49le/EjR6tOVepKiv3JHrQl1ClXXQ0gczJq4WQDS8jg7hW83M5/Xs3emhtoMG/qQkf5FvZ26u3vfu+3bs0tUdKseve6Hd5DE/461bnqbBQ551PWAnf+0YBklE5bxv1z1Tb7rhszV/e06tn/mhzaZP+vsNMAbfcRsSxgx/gIgqOSNDkpA1Ne++s0OmJHUJHzrCNgmAZR0ApyQrGGRXaes7vGtD3shu3X5fO39p990LF2D3+zlWQt6S2O7pab9M2Lb1at6w4W8YPvxlIqprKbOdFkxTAQRE6oXD/3B015Gbdq7f2bX2cKX2CL9gdpKZGqpBvNyUhuzSpTNqSqsvn/XBzHtXLVmNskPFKtlMFD4j0WAFgAVMGGCtAZLNPMf/9XLanKmhWcTDXsQRaMGsL7jTgI5/Y+ZcIqr4Jsyh+qZ4qIIE2Suyl/35i/fntzt+qEK1le2l00rnJqDITew0LT1q4eZsotTZ8ABmDQsRjvhsTLo2TU3PnP5Dd5MzAAwbNWwtgLXuExcBeD7Kl25tv5XBQEJM4rqunbsPPVRySHm1j/zklfFGLPau2G2/sf/1NptWbXh+yesLLz332vQHiGgzgF/X7ar7uGe3br9fPWfFtGULV8HQHnilAaU1XGEhh18lQlmkXPUZ29+YeOXkRX0uTH08N5BrIOOrjTNxQthsSUSV4blzPmo/fMQ9pZ8usCoXLYvrMvycp+QHH1zD3/8+MbND5RUUmDRkSIS3bLvIU1qeXF5eZsX27WHK2LijZBh1TTLz7AKRBeB+rj7+bnzq0DvlwKE/PPrhDE/N9h129c5dVLxyWf8R37nlb7xiUS8i+kW04QBwx5IEWFAv+txavPyPQ+/FA1UbNkp/23ZIHDl6c8LEcb+lfr1ncSAgsHWrk6Tzeso51o86diYVwOONNPuszpBGon4j3mTmz9oMTP2xZ+zwXx2fs9AsXLHGLsiZyW2WrenXfuKEpxIunXavdWTXj4ho7omeqnsvCCKqLCsouXvX5n2zP3l1JnthAGw06V1zOpJM6cGm1RuxYdW67ocPHmEPebmD2V4aNgBXX6Kx+N5RqGVqSdyQWwzb/zv5iUYmQYFgGj5RVVapls1b0alDz65/ElLcGQwGRVbW13sO1dceUHMDuUZ6VrpduOzQtz55a/Z3d6zZaccYiQbBdLv/bDc4asyJR2NVOo1wh6HAUqM8XKWnXHauHDl15DPU2bM6EAgYmZmZDTWde9bvuPTwrkMXaHDNkGFDF7Yb0GEZEYU4l4lyCEOGD521dez22/cVHCQSAkIBQjGSjWSjriTE+e/n8dGtBy87snPf1P2Ldvymx+T+LxLRMgDnFc4vvLtLr56PLZqdn1BVXAUhiWylQFrAEAIRGWERa9LUq86vPffGtNuJSAcCAaRT+r+8vTypA99Kmjj5nqSV28yi5avsrsNHXM2bNv2Yhg59qsnDIszc2frHzN8c+CKffYq5Q79+iOvYYQ2UQlMPuWGyaU6OoPjkzQB+xAcLP4vv1eOxknnzhhXOnafDe3bZi59+lkaYP/4579+TRz37fNLUI6Qs0hwICJo84UEu3PtFZPK56Z7ExEMYMOAfRFQbBTrOyJAAYJiGzUyQhkkwTUDIsOuJczOwd4xIKYDf8vHiuW37D3k0btC8c/d88SmO795jle7ehTYHdvbvd9tNb3IoNI78/gMngmpmppP1b5va/rOl7yydv239lgsOrN5tx5ltDAEBKAXtopKhBIp3HYGG4njDT4JNgiZX4i/6kqqJUY+OJT/xJm1ZcuU/TQOctLSCtAhtPHFyw4I1dr/+/b97ZOXBpUT0+tc99P9aA6qbXbSZucsHWTl/nfP2HB2j4qTUBjhaoB+tN/qKTJIjXe/wpzWqWrfr0VZOvGLKwcEXjfidK7GnO3fubN511132/rzdv174jwV/WPHFEkghsWVk6gPnpI9ZVXug9urgq8Gi3ECukTS03add+3db0qFHx0k1h6uUCY/U2oZihoe85DdMOrTlkNq393D8/h1FT52zevT1h+btfUMzKoqKD3cYmDqw/sCmvQmbCzdBkgDBgBKANoGIUGp6xsXG2PPH30NE+/4dhXXKzFQcCAh06bkifujwD5PHDL+maMFcvfntd/WgOPNPvHVDDAYNfxdAJUpKxlVlZz9W/FZO76qCrVon+GXciCEQg/rNPZUHDEAxs0BODlH3zp8zc17bXr3/2GHI8J/s+uADcWhrgbV99mxh9OjwW5LyE7hcbdQ/o6wszQBR5975APJPrAQAAAwezABg2+yzIwpSEkkPKSTKyCk/cxTskzssYebzuqYkf8vXt+fDhXM/b78vL18dWbo8ktyhS3tPu25ZILrtVMlzBpM1zfpt8f7D6W/vOiJUtWZJghgMTRrsFs+b0usUO6lGX5RZgGFAEDUMAYzC5P+nvhM1UYogFiBWEJoAiyAViU/fnsXturZ5hJlnBoPB6q+zItXXFlCblEjJRW/mvZ83c0GyqIP2so/Y7UKJEveNtYD/3Go7PJejVEfEsGCxJcKYcskkNenSKTcTUUVubq6x9qW1dPfdd1sXpk7766JPFv3k3affszyWoBjDixlrt+lD+46OBeTvsrKyvjfuqXEmEYVLVxb9Zf+WPZPmvDEHfuEBBKBZQ7IBZQGGESNJMS+csUBvX7VtYp/UPhOll1BaVIKifUXgGocvJS1gkACkRmW4WqVOGmKMnDw6u+fYnm99aTfU6a5g0AmJQ/yrlH07p5Xu3JKoDxzSB19/20MlhX+gPj3uk4a32jpa1n3vwlyoTTu1lqR6XXyBmTx2TDZ17DqHAwFxKv426nG6Cat6AD/lw8dyR3Tt+JLx9vsdCrZt5I6HjvTTtt2BiIqjfGoTL4w5O1siJYXgqOtrokYDEnTDTjsS8dvhMIRBgkxZB298XfTznQrsXa42DODvzLwgsWf3vyQPTr1yU86H2LxslfaOG3M1a53l1uG26KVmdspcdSB/5+8qDlX+cdZLs22DPQY168ZzK05c5qTxXhQNo3T+Vb/yv4di3IQTkwAJJ+sv40RpSam9afHGzr1T+96flZX167S0tK/tHKqvr4eaA5GZk6m2fL7p/rwPFpx7YOMeu53Z1rBtDRaOddcuf3q6Hio3TId0vAnhEaiqr9Yj0s6RY9PHverp4lkSyAh40tPTIwBwvODYLZ+99cmPsl+aoWJVnBErDBKakGJ04I2LNuqR40bfxMwBIioOBAKi7dgOs/uv7r9985LNA6v2V2pBJCQZIC2gmcC2BtmKkmS8rDxUplYeKmYbNgwQ/NIvDfIQ3HnrmjTqVYgT28fTuVdMODbx1nN/EfhWQKQF0/S/O06diJzyJT/t5k0Fd4XLK7P3vfmaLN+917afOQiZHNsGPrONXV6jI5bStcLgnhddZHa66qqNMRdc+H3WmprUtX7Z+zR6hl1TPuZw9f7B0phb+JrqEA4jFkAygGK0FOyeRlgp7Ah5tIYgCYKIAAj/s+dkRr3VvDxJRHsBXMVbd/7a3zblj3Ne+ruqO14Uj8L9wwDsPWnMtfN8nZ2dLfucN/jRFW8svWDXpj3pO1dsUzFkSgEGtADpaAlfcwgkQksf9QzMWBhgVzzFJI22IlmumL9S9Ujt85Pag7UfxnaPXfV1Df3F1xFLszOyJWWSqttaOWHVF8seWvfFKruNTJCw2Zk3rtE4MvdUxNIprbDTmspg1IZDnNQpRY45/9zD426ZdAcAPDTjoQgztzu8cN/PPnvzk7c+eX228NV7hJ89RJoh2IBX+ggW9L5t++IPrzpwBQCk9UzzEJHdZ1CfVwaOHIw6K6wZjrC14Gh7nwFTm/AqE/EUJ9tRstGBUow2oo0RgxgytTPJwoZCREZQQzVq2jXTxLkXnftTIjqUFkj7j/VWU2am4uxsScNSc7pefMGt/X9+b2nc9PON+pTORlVI8PHSOl3r9Qnq18sYcNdtZq87bvki5urLLyKiMgQCpx3yERFTZqbiF180yRu/yT9xwi3dL5pOKjY+DODYqTzK01mKSVkQrD0+1kLUNwDqPxnwR0RM6ek2MwvOyJA0uP+jbc+b+uDA664UtYI07Ejil91EGRkZbNs2RqWPvXfSVZOqfSl+REgxRBOVfAbOxqC4qTCPQ0tI+MlLRp2gpZ8s9q7LW/MCM/uQ03wYY6uHegaH+pmZmWDmuE+envnmvA8/MwyLtAlJCuz2Tv9rsy6JGsVPhBCI2MznjplAF6Vf+HLxxUemFhYduaBw55HRb/7k5XMObNufsmnFBpb1An54yUIYEbJA0KgLW8qCrQq2bsK2bVuvEEL8fefynQoAevXvPy++fZzFpjCUBhvOMBOnFCo6XtgVBGZy2k+FW1hNwtUyEgoVkUo1cEKqMTxtVH6boZ3fdacS/Ec9giifSucMe5u5Lr/tgCEPlu86cHlFcXFnCkdIxvqqOgzosyWmX+93MGjIC27i6V8Cdbr7bouzsyV17bhgR+68OVIax4moNPAlrainZCwCAWRlZaE+LtYsj4mhCtNAJNYvAIS+sqfOTJyTI2nkyD9smzXzNp8U/eFJWNM0udWyh8+SOtO2A7n7fnXuxZOem/PWJ0qwX5IUTlE+uwph0fI8Ov1G6P93L01rR2QdokFUNUZ6xf6CPfaSuYvPSerc5g+ZOZk/y875+s2h+toBal4wT+bk5Nhr31/9UN6M3L7HD5TZKWZbg61ouYnEP+sUidrNkz0EDeHcJtAMeAyPOLj7EN5+9t1fWLomeOTwQRQdKEJ1WS10PSu/ESslCyhlO/PPfRJd+/VEUqe2sqS6WAo/oKCGK6ViiCjklhtts7UqkxIdlc0sSECScqQEo3PTG/R+ms9yBwDTFKhWIR3XIYamX39B9cjp4+8lIrA7Nu4/7pFEu5co5hCA7zHz71LqKrsDpkBMTKnwePayZTUYu3/LQ87I0IFAQPRPOz8zysEFg0H+yqU4biju6dzxk27XXn5u5/Iab5uevT8BUH8q4ZUv81Y5EGAoRR0G9b/DttCJOnUqaMoFt/xZoLOzs2X3tJ4v9C/o/+2NqzuNLtp+VMVyrNTQ0JIhtdFwMzbkTplAZ2TI3zQxFr3VbDABSjs8cJyMkYtnLlDdenb6KR+JzKAunqVft9D/awWo0RKp0rXF1370yoc/3bRovR0vEwxo6cAgRcOQf83Su5kSEAPaBjxS4sD2/di5dWccc60GLG3AQzGeOOGRXmfQvXZmO0kYrJVNIyeOsi+/5Yofbi3cYcXGervHJXpn5gXzIrmvveYlovr63TXnIaJTrHBImTClo53JrtqFaMJRUIP2KsNVxyKCBQXbZH3tbdca48+fcAe1pQLOZtk0KfMf30rRzL8DIiUASpoZKEczVf+7md1oGVNWVlbNCb/7yucLAO3Gjn+SQ6GPIXxx8KDA7e76l4wKACT3GbjkKwGx05bKlTsqg/t27/10xo4cjnOkbk6tztys//PMA9UGQG16ju5MNq8WFAnX04IPvkDXPt1eYuZzANhfp6z/1wZQ3S9FMXObT//88Z8Xz87nRDNJmGwCSoIhoU4gjYm+OrBGdcuJAEMzYqUHHjKYhEdIYqE1AIugYLuAB5AUMIRBFZEqXVZyTMZ3Sy4YP2ni4hNe2uZ6HrT49dw/bFq2XnogNTEgvkTzikk7XoGEM4DONFAerlJp10w1Jpx/7mNtUzvl5ObmGpRO//WMahRUXF6MGrjNrCym/7AHEuXe/t1N6N4ze0+ABP43Xk84p3V6xosyyWlGGEifLX9/2ay9G/ZeWZC3WSV546WwnNITdkN94rMn5G8KrdEOKsEE1hoJvgRxYMcBtXbB2sHdB/a+v/fEvlm5gdyvTdb/awOoecE8KYSwV7279K0ls3J7Vh+pUPFmvLRtZywINxTu80lgetriECCHqGzyPFIMDyRBO96i4UoEMzn0gIaGZkchP0bEYuemHfTZG7M+WJ+99mkZJ2whyDY0qaqymv4fPfrBLXkf58YX7znKsYZfKKtZNH9KiGdWsISNmnCV6tSvsxx5/pjVvc8fmJWdkS3T0tL+p+FU1Iv8H7zHf+R1XFUsgP5VZr05N/pVnxNEEAGGGJ8x4c6qosqhRfuO9qorqtJ+0yvIFrCEBml2eX+NsyGPLFw3IHrrkhvfSSboCCGW4kTe7HzdsW/Xn3IFv0NJtOfrokj1tciyRUP97XO3/uzzt2c/Me+dT+1kM9lgJaA0Q8B01HjYbccEnQSop9MVRS43pJtyrM4QNVcRRDR4FEIDIAtMGkoIsJAwBCGswohtG4eOvbtCxpkQhjPwrLKkHEf2HEa4JqITzDhhKglbA4oZBrtuaLOQ31HDItbQwkJIKIRkRN36k5vp6ruunuDpE7vq3yngb13/w+jKbToo21J20Zy/z57zwQvv2X7lMUzthe3qn0h2R5kznfHbVpzApDr3qgXhKrjViTDKVJUacM4gecuPbl406btpU9V76mtxr571Hqqbvbb5MJ/z/nNv/jH/wwUqTiRIZSuQ1q4Es3bn9oioK/Gv3fgnmKCG0SJoyBggWvICVx8SECDFYKVhE8NreBEpC/GOoi0qjAiiA0MNGPCbXhlvxgnYgGZuolopTpiy2nTij9MVVW0fV1MvniaHThn2Z0+f2FX/q1C/df0HvJrMTJWbm2u0HdL28/UfrHlv747RN66du0olCFPaSrl1suQ0bRCD+cz2ifiEP8mdlgrSTnJWC7QxEuXu9TvtguVbphQtPvRdmkgvfx0cgLMaUBlMwYIgMTPNeWH2U/NyPvf4wh7llXEUsUKQRO6UyejjxSnje/6KN0tzIqCpt9s06x4V+NVwZX9h2wpCgnyGaZjamSAp3MZJoQiknOfZDbtGgKmlRJojSSxIok6HdcduneXY6eM3DLpk6MMv3vWiufO9nQgEAkYa0k7+EGktcSZAWmoaA0AOck7654yMDEYQQBDIycmhjGhJUPDkEDb4T+o4nbZz4lYobfKVpDmKVCOuHfXjkkNHp+7ftKtT1dFKDXgE2KlP5ZPuQDpD9+XJX7iAcKe0OTOtSDGSjDiZ9/EC3alv+z/xsfrFlHL2z6E6qwE1L5Ans7Ky7My0zF8snbNk8pFdh+yOnk4GFMGEF8RO3WlDnuT/cQ9H/VXWDHa9TwkDUcZRuODreL7UzB2mFjeOm+UXQIhDesyIcWL0mDFvE1Fl00dltdQW9e90Sp3Gc79iGdNJMWwAgYaft2ZsJQDIQAYKSgoIaUDq1lQuGFxAjfYh7dTGIu8E4PonRqOZsTiZ8HRNBv650fiKxsPN+gsiOla+sugHhy/b/+HMVz5kP3thkIDQdDb0SJ1yaXcir6v1B0kEAwZVFpXr/FkL27Tv2eHvJGhKTk6OOJuz/mcthxq1ZHyIh7/y5ItrZv59hogNechr+YjI4xbA6zPoo3KTCQDcDBSb804M3ayI2xUe5lN8eQTUoo7juyfRpTddXtplUOdFtmEflz4ZMsi0pJZhzbpOSGERyCZDKtM0YZG2vH4Pm9IEQdgen6dSECtBwjYMow7C0B5DRGCApZBWjD+mFho2CBImYsGWRoJZBw/q0Zh7UAAsOFqnusnvACeLG6UgLJ/fp7XWsJUN1oxvyAx3aunnjIwMihqMcdeMk5f8+JLwsteXvDLjuZzv7F29S8XJWClUtN6Dm0QrdFZtYSYngQo3qhdMUIbCMV2mLrz1Enn1t6/9Vc+0/n86m2tT6SwFU8rJzBEZ2Rn+T5+atfqdJ94eWFtUrWO1KUzlBZPpBBn/I9Xd00loNVL04oSbrOkkyiik8mltGCcpBQhDwJYKMtZEXKdYwMeQfgOkJQw2ICQgpSNYIQwBIQRYMgxpQERVYsg9F3JGpURFgyGdMSpCOF07hmnC4zcdz4sIQhALkgxJJIRQBAoDCIGgDEOQlMImEKQUFpGwNYGlISNEpAQJW0hhCyG1IQ0WUoCkhCFlPSRbIA0pzeMkSBJThRCoJ0HKMKRXkLBZoF5KaQDCMqSwpJARIUUEQkAa0hZC1HsMIyRI1AmPYUBK8hiyngSFTY8ZlsRKGJ6w4YHNWtqG17BsbZsx3hgLBpwai1hoeGC5X1wI0Yp15xCu8WhqNKT7mGiNhvL6vAoE2LbtRCfM/3QgBB/h6S/96oUvZr89UyUbiVLYwkmGEjtKTmcZoLIbIbKjju2O5dGAYNRSiGt8YX33A/fi6m9dOYW6epZnZ2eLsxFUz8qQPy+YJzNzMu2CWesfWPnpsoHlh8rsBDPeIO3wjdEEEeH0o3z+F60P/8uwe/ILNB+ZRqfxis5jlFIgAPUVtVxZfkyTFKyhoZUjp9bo+5JbMM7R4i5wwxQqdqcbETV5b2qyaSlaU2gzO4US0d8LcivKyBAkDCKKpehwQEGu3JwL0IIgpWwAaSkESDgg74C4gBAEJZWj6CWEM11TGpDCHYUsJaSQENJwzlYISClgGBJCSAjhjHyJfhSnFpicI/p4IcBCwzCiU0Gd8SxMAAkJw3DOUUqHqCEiElKGhNMIbMEgW5EtpTBCgkgLIVgYUhGRlFKyIQ1LCAEhWL3/+7ctKSURUY0QQhEJJUwZcqpL2TKEUSOEDCuiiIC2/NL0fv73j6fu3LANMSJGNIxHiX5zblKVzqZW+Ga0qCvvJpy8hiliSNeGeMmsXKN7jy4Pgej8Vg71f2XpsrMlZabbod3l5735+Jv3b8hdq+LNeGkoCckSRCaEOxOKG9oz/1tk+78fENC/ETg4g90YGm7oLJg85JHQDpAKaTjUh6aGzptocoNauDJNxWJczGwmaxjl8LRoUtLrIHNDeS67wjNMgNYMDeYGZXkXgpltsOvWKbdZ3Xk/9xoz3LCQXdFlhxyJVj40+vJNBZZ1E7MBRIvctEu06ObfIEUfGyWrG3hqalqt7JoB4Xw6KWUMuR1pmp1aYyKR5NgJ0eDlC+GMiDak4fbga0hpuADtRgjU+DmE41GDJMM0CWRp1JaFECoPwydiibV2y/z4rAvzv2wHEaRTwaKBZE8bY++6bWrbms3n1WwtvzBuUNLcszHrf1YBKgc4Ohuq06w/vp+dO3MB/NpHXmESGHC8B+dg3bwO7uu5ovAinNHXrppVg8xbgzixBk4gEhrDxmYI7YSkulEtQDeTj3MBQDcFfbd4TLHTltswD94Z3eYiqTsjo2UiWANuJYMDaAyn7jI6VbOh4Jei/rSL4g2DQFwQjbZlUvPtywRHC6HJP5Ag109vTPlp1iB3cii7zfPMGhytVLKbMeJNBzIzEUFpDQi3xpm5AdRZE2zYIBCr6LObzCRzIwUmWJDSmVFmCI/wwCu0qx3BzGd51Xjz6pfG4YICBjOYDQB+WjJ3EXcZ2P0ZZh4eDAbDZ1uC6qwB1KhgtJRCL315wUu5HyxIrimpUckiWZLtjnx2B9Npt0zp3259Od1b5f9pMFojQAqnRMxtLqBm8OlsRBndlO6+FJAtXeOTHOSoh8rcXOb4xOc0CHYwmgF39P34S2xCQxMQoSGVxVHvuKlj5j6Ym/CH2oVFDQa0PuGcmhS1EaOpsBFravCdm9UXu4lMQqOX3mA0mgx3OIGYcQw64AzNO+F7EkRwNLAbqzZEAyhHAZjA8IK0dr17coeccBOQb7zmRISzKe0fpScoSjEzuzkA5xpoJvhkjDi6o0it+HRpv/ad2z+TlZX13WBqUBKgzhZEPWv0UF3eVG38fNOvF83Lv2zzuo12vJkowRKK3PERwik71XD4u6+zd9rU33O0M8nhSxlNCr91AxoRu34sO0dj6Nh4OOMrTnVQk04d0eRo4XUavEhyedvGn1s6GsYgN/szmtF2g3tXI0Zw47s4OrHkApTDyTqcrWg4nPIc57M7P0UPCSLpPkeg8b/G84/+PfovsiEWEE1+J0763cn/OWVC0v1TuCDqMglgdrrvbACaHaX+BiIi+pivxV3bPJkmWUNAgWFBs4algAQkyOWfLbFXL1p1R+HGw7dRJqn3s7MlWgH1P7eyM7Jlela6zdWcumLu0kfmz5qn4s0EKVi4HoDbiRH1zejMBkHGqekI+grHiV6y40txk4MamgKcXvCov3Zq5vaU70Gi8Wj2HAdyWvxs9K8fgtkBTGZIjv7deTfJ5PwOgGRnjoJs+L0DbtL9T7B0wJMNCDabHzjhZ5ggbjyi/yajBzyNP7dwmGzAhOH82ewwYWgThjYaDsnO4T4DEk5rsnSTeKYgGG69Jp0Gw05n3UFgCHcKhmjoKhQs4UOMnJc9T29csuFJZm5fUFDAUTWzVkD9D4T6BYMLiJmN/H8seHnFnKUiRsWQn/1EttthxM4X4QBHNIj7/yPv+Sv+989Al08TjNFEIbWpRxnt/27qNX5VwG+2GbjJgca57Ccd/8Z/zQC8ycENBzUcjece/WzOJmUIaHIO57Fodvwzq9L0cScaGULL9RjNrkmU5W1qyPiEF3cPoQHZjCtxPFrHI2/hmp7wBfEZfzTe7Y2HowJHMCDJgEESYIKf/FRxsJKXfrIkadPs9X/JysrSLY2TaeVQ/8VQPysry75+zNVPbliwdvyxXcUq0UiQOuyQ25pEQxLgazdPoXWdeUErncwfn8CYnvA4buFxpw5hvun3sGADrDQSPAlydf5q1XdI/xtq9lS+R30SPz0b2lLPaECNCp9UbK2YPuulnB8s/jhfxXGsoLAT4jV1E/4bjXkteTGnk4CiU20LOtVG/Ofv2zLRj//65/3PBzv/6f3wv41EThcc/+l33MK92jRx9b/97v4Hhuh071UiCJYwlAERFpQ7c6Ho0rvDU8ycm5OZc8Zn/c9YspcDATHkBz9gDnGv3H/Mn//xSzP8drkFgzwiOqeGSUMQYOiTCL//3F49Tf7qq7zeSWHxCZuI6fRel/6Ncz79F/zX3/fUTPLZAZ5f/W6KVryeSJrQV/h01JxeoP/09f9/AtTT+YcmFIvWCmQSlZQW2zExMe2S4tqa6Q+mf5GGNOON/DfOWC/1jPRQmZmCwSAMw+ANs1e/nPfB3KSqo+Uq3kyQSkUaQitq6pc2EzTn09q69KVOLf3nbyFu+by4CV3BQEO1IhE1Fjqe+IqnkHBr2avmfx0i6H+wy77Sm5zJ+W4+oSPoBJT4J5/i7Az36d+7Xi1Ed8waIA2hgQQjTq6Ys1R169Pjp3Xb6mbFDIpZdiYX/J+RgJqTkyOysrLU3qW7fzT7tY+mbVi2zk4x2xm2Uo0F4m72U7GGokbx56bFeXwKU96QsiJqMfQ6VZjSkLlu6nhwlC9rVjDpFKWf4HlqatRKjRY286ne94TsR8On40bPhU+CWUJLU5H4NCOklq4XQ59EplCT8D5acM4tkgD8pdQA66/mwTE1fsf0JZqgLV1VPm0gbj74kIia6N7+q2FNCwaNW7bw/C/BErs1sqfRrsz/faN52u3edIKvwQC5Pf6SAB+ZgDCprqYGy2YvNrv07/EUM5+bk5mjztTQ/4wE1MzMTAYBh/YcvG7N4rXsN+PcakKCFM5FZ/emjGa0nTKh5jd+M4e1iSsrGn50e9pbAD86RWfPSTefoJNowWgpeON8yminTxMAp1NtQAI3ZWLoy4Lepq/udnpzc2jnFs6ZGyohTjjn02T7mE/sy0aLTRTUYpJFn+Sh6KZ1B26CsSXVT83REht85XCaIU7z8zb3ltCsvfV0wFSc1uPo3wGxU6rx0Gk/mf9DTj+dzh6JOhgn3Uei0SA0vRfcUe9CA6Q04mSc3Ld1n1qzYOXozj07PpWZk3nPmTqC+sxNSjFQXV1bWVddrUNWtS1AIGFCagUwQbvl6Wjaithkl0StNbvtkNEuF9G4IR2xj2j3iW7MJTGzU//XRHKcmnqkDa2PziSiaM97o4RIk2rPJsjW4HkyN9x11DB7nRv7taMtoNH+Wff9ovMwwdH+Hd3YCcTO+BXV9E2jerB0Mio3FE9FAYybwVpDF0+zne9eLNGQyW6yiYVuxNcotUGn0HFtMm/e+ZVu0sjZED40N4YNYOxee25Uiz0JSE5nYnaT+wPN7Glzj9/5mnTL4Sm3FMKK07u5W/TY6LSeytwyiHHDPYQTPht9qRn5dzxU0vpLo5Av+8QsTlIGaoimiIUzSwsCAgaSPG1k7ocL7e59u32vsqBsdmJq28/OxND/jATUAAJ4iB5CfEqs95z0kbJkT5GMMRMAw4RkBdYKlmZAOd6lVhpghlYaWusGiTStdYNXypqhWIE0gRXDVja00g1iz87Pbuuq1lCKAc3QmhsBxi0m16waNjYr57V1kxuLtWbXC2nwtdg9BymiRfDueBbtmgRBABNrVg7wE7FGVIyam1ZoNvmTG+oa3UlWUC4fS4KgwSSF0/bYrKfeNSzsWhES5HRtEjcDKUIz1ZAotUHsuqPcgqfoqDlRw07lZiDuZLJ1S33p1LR1lRt79JsEAI1G06V8TphJ0wAc1EKpEjcle5oIv5wguNL8KdSi90dN6JeTYUOdFst4ghbAl5xDYxssN7cFLS6tT9ZeYG46UeLEsq6W3+90+1q1EKdlL7Robhsd06Nw4tBMpoagB8oVnFFgsAI4zGLu+59zx+4d/8LMCwBEzrTQ/4zkwaMXqXZHaZejpRVT6kqr4zniKY4INk1hJwIalrZiSGmhNZGyVBK0Vspmv6XCEkyG1trrAKNGOFTvtKNq28NKe6Q0vCDEEVGcYm3YEYtIGB6lLNIKBkn2KYtNFVGktYZlOa1xUApasUEAadaSAQ8rBgN+BkswC2b2RJO9zI6ugLJtKFsDmmHZViMAR5PCmqGj4iJMDpg3EPTOa2hmKKXcxyrn+e7nc0CBoJVyC76d1+PoY13j0tTYRGUpNTNYawgh3fPiBsBRtu0IpbjnwBzlPZmj/DM30Ci6EaiaZNLcv7tOeEP6jU8kEqKiNo297TiBznD79p3+b4qGhXB73Zu2+5NwQ2puFCNkgHSDeIuj+dronzURTWkS9TST02qaw4xGO9xI4VCDeItuZHiizL6736Ng11T3tvF6OY0IfBr11E3PjU4RvnN03hjxCR42NfCtjWb5BJqM4YqcNy0BpKY9zQ1qWZqavy+dOBKoGWFCJ5Aw3Cho0+RlmJoTCtq9ppo0yvRxddGNF8nLvnPlbwdNT304OyNbZuacObqp3+g6YkcfM3o0iioLIRCqC52qRsdwYxoDgNf9XRycEjSJCsTCgrDqLcNSlgAA27IB2wJgIlQXAgCEVIjCNWG/AtlCaT9rNqVGHGthatbCVnaiVjpRsxasWUasiKG1hopYiCgb2rYBDWjbhqUsUrYWlq0MkvCappmEiNbEiGVmL5PwEHGyZjaVZZOtFJQN2EpBKwXbtqG0kspSSistWbuK6kIkSBJ+ALCV7RVCxAAQ2rYBkPM85f4csRpA27Ist0MoGnY6M9m1ZhgsHTUwx5N3QB4MZTvn4micaOfflBMpaM3QGg2ArpUCaw1WzphuRD0Yl0qJ0iWsneGIYG7YlMwEFY1k3EjBiXQajVzU820QIYHzetSkK8sZ7dzIM7HLLTFHP3FUb8rpeGoOWieCThP1rOh8MdcDb2ykbuCyXOJDNBishnMighASYO18DBf4iRWEcORmmKLtwg5NBDexG/WCozoDyq1WEG5LNzXalIbOJ92gCNNE/ITdjjRX9EQ08UabCY+BW6STNETLSUHlGKBqUavNdiZd+6MbS2988Oa+RFR1JnmpZ3RhPzMTciDyCvLoWOoxBjKQUpD3LxiBPOf/zh/Y2n4r5+TkMKumgVRzQZsvmS8fafJzjftn2ZltOQDhKu+faEujNKggAa21q+zvbIhwKBwPwO9eBx8AP2pgIgJyrkIENbU18Hg8qKmJgCyiWmUJRCIQWkgFZdi27YeA17ItgyFiTYs9kYgVr5WOV7aStradCMC2YdsamjWxrTyatWHbmi3LsgSJGAabBPIzkYeZYwk6Xmv2QmtohskMrx22wAxYlhVVx5fKigjNIG3bwrYsgIiUzYaQFKMZTOBYCPKAWZLmeM2AUtp5Phi2ZYM1Exhk27YDaEpB2QoEIq2UC+AgwRICZkPSTmt2Ju/aroev3YhFKbDSUK7hUE2pKuX8zrEerh5sNKpw/66iVI92pBajr6u1o7sYZZ+iBi6qFKQVQ2vLhXMJsAIzIBq0bLlBDDz63oLpRKLVMVcuF0VRUGd2Vc9EQzQjmibf2GqM5UEQggCWzfx1B5/ZzUJEK0icEZYkAaUUeaWBcJ2layuqk1GOXgA24gzS3TqjAdUFNfX/B0MtgvxJvwsGgxSMjv8MOlNB/5U3zEAG8v4lg+EYjTzXdmxtv9U5yRwgBzkMBrSt/9kNxwDItmxucv2rAVSfneGHayiEaJgCEOXqwqEwuQYiaihMN+qIAeAMNal3/6UCCIfCHgjImpoaaKF9AECKpLa0aVkWR1TEAws+y9IxEvDaShvKtuJAIBfcCYARCddLZvKE68N2bU11nRCGRxoyjoVuoxXZVshSIHgFhFcSJTJYMjhWA35tK1h2BHbEBljDjthOI7xmciY2kLBsywyF6tziI+XRYJOZhID0EqQfhBhB7FWWgrIdD5+ZYWtFrLWAYtZKC822sC1lMzO0raXWTKy1IEFCOABHRMKZ1qudcS5aaWjbpZai3L9y6C4H3QmWbbtDKh0KS1vcEAlEl7LqnaJ+IieX4RoJYoZdF4ZNCqbfhD/WD7Rp5ty0hvyt68xe3CSbEQwGKRgMnvrBwZP/fqJhaWYw0loMIlr4ZZpjKvKA1PapDRNLB+cMZuAUU11bTo8wcFYPDj2l0XBiaoIhZQNNIaWB+rpQNH42XKPhPaUTdRwe+KBRBTNsh01Vp+oAIBKq8lhaGspSHsu2YgDbHw4rv9Y6RjB7bGUbVr2FSCSCSL0Fy44YEVvZBDLZVp7K6uqQKaXftrS2LAXTa7YlJkNpJZStBBjSYxrJJGVbAgsFK1mz8oGhlNIeJvbU19fX6kjE1FrHQXKsbetQ9/691l9y52U/JKKKMynkbwXU1vWNpM9b7LUPOvsheIJ1aPb3Jj+etsHI+ydxxQn/7hiOJoOuT554jcEYzC0YEz7Fz2eVkZBSQrN254gJWLYFKSQi4YhwDYNNdGZ2SrUCautqXV/XCONUrXgtBRjB4JdiQRDBZlHH6dBTeS1ZkhZ+ldo+lQtKCmhr+1TOycnkU0QWzYxEdna2vD7zesVnmN1oBdTW1bpa15lObPCJBuJsmjPVulpX62pdrat1ta7W1bpaV+tqXScsDrDIDeQaaKVlWlfral2t698AU24uV3Hi31tX62pdrat1ncYKuNMdl8zJm7Bw5sKfe3weAIDrrbau1tW6WlfrOt0wH4Bg5i6P/eDxslvH38bP/eKFd5k5BXDGabdepdbVus7c1er1nClgCqYggsIwDfuN373z5uqPNiRXHK6sX7A/78baspope5bs/HGfSf1nAJDMrFvLRr65RjeYFxRIg87KytKtV6R1ta4WVobrfc75+4LgbcO+xxfLDOuGmO/ylb4b7QtiL+f7Lv81L3oj73emxwTgFDa3XrVvlsHNQEaz77yVW29dratFMHU2yqpPVp3/k0t+HZlmXmZfF3Obvsp/C18ZexNf5b9ZTfNcpu4ecw+/Hnz9I2ZuC7Tyqt+U1dR47ll9cOwHz8x4P++jvHOa3jutqzXkb13uGjx4MDMzPfqzxx/bsHa9GeOJjQhNUipXM5JJJJrxOLCxyC4pmnfl0QPHUis2V9yUNDRpNZAhmbNbKYCvo1fKTJmUKTIzMxUz+/7xhxl3//V3Tz56aNdB34VXTuvLzONzMnN0NmdT6/d/ZizRegnOnDV63NjvXXT1BQc8SdJTHamwyUuOSAQEpG0gTiQZdgns/JwlfR/99Z8WL3w770ckPlBExK0UwNdrBQK5BhFxDnLU5jnbLnzi7meWznxt1pMFudt91fvqwgWLd4zMf23xnZk5mSoYDLZ+92fIauVgzhRvBEwEYmbu9OYj776++MNlF+zatFsl+pKEaftIkwaxBklGhC1dHa4RqWMHIO2qSa9d98trf0JEVbmBXCM9K91uvZpnM5AGRFZWVnRgTErOYx8+vHTeirt2rt4D1JPymX4hwKisP86jrxld8cfsh4YSUaH7vNYkVWvI37ocy+Z4mUR0lJkv6tmld+CzmXMCaxesg4+lMoRHMkUAUhCQItmfwrtW7bVLS8q+ffDQkTG1+2rvjO0VuyIwNWAE84KqNQQ8K8HUyMrKsr0+L9Z+sP7Gh2979M8b8ws6VxRW6HhPAqQppWIFBuA3fXrzii3JT//2hb8w842ZmZmtzlGrh9q6vsxD2Zy/7dqZL898fu3cDSmqDLYvxmvYSoHcMdKQhHC43tZ+ZYy+eGTo0hsv+t74q8a8Cce9EUTU6rGcDdFJgAVlUdQr7fnGQ+8+v2bemou2r9kBL+Jtn+E1WGloUtCkYZAEgdXR2iNi1BWj6eeP/PS8nkO6LczOzpaZmZmq9Yr+/61W7uUMW/n5+czMhDwY1wczChZunP+P2vLawUXHivuXFB5TsTKeBAQxOXN7PNIjWLHes2Of5/C+Q1f/8vs/Tc6en7OIiCK5gVzjjfw3WkH1TAVS93tOfyNd+Xw+zH1+7j1/f+iV95Z8tHTYoe3FKtabTKbwSLbdcXckQVJwbX2tFj7IYVNT7ZGTh/1x+DlDP/Ql+SL3/uBe/icTDFpXa8j/DQwbnHDdznUSE4e8fu9FOX+a8UjeR0se2JRfgFgjThlCStKAVoBX+IRJHt67/IAKlVb9qPBI4djKY5W3J6Yk7shAhsxurQI445ZL7ygAdu3B2jGv/OWNP7/99PtTinYWwqtjVFtve6kswNTufCapEbFDqjZcK7sN6i5HThq+7MY7r/tRyqiUtfi185qtYNoa8reu0wsHAUAXLNx+x4dvfPT48lkr26BGKJ/pl1HFcsEEEoR6u87mWDbGXDCy4upbr/r+8MuGvAdn5Ae1UgBnhleaSZkiBzmKmRM/+dvnv170yeKf7ly9y1tfGVEx/jhBmoi0AGmCAQElFVdax7U/xZSjpoysm3JR+mNTbz/390TEGRkZMicnpzXMbwXUb7B3kpEtC0oKCGlAamoqZ2RkaGocef7lmzDEvV/41ctvr/ps3YSifUW2zxcjBQsCOxPqpZSwIkrVo1YOOrc/LsiY/uLF95z/fSLSrVUA/7+r4foTsHvpvqs/em/WnzbM29i3ZGcZ4s1EBQkZIQUQYNoESRIhHbYjRtjoOqQjJlww9pPv/vLb91M8bQFAHGCirFYj2QqoravFlYEMOXjqYEpLS0Me8k7q1Y5mgZnZ/PDPHz+e91H+j3eu2YM4jtdSSGGTM0uetAQJ4opwue4+qKsce9noz78X/M495Kf9GRnZMienNXHxv1wnlEK1e/fRnEeWL1h9146V2+GtN22/GSu1jnIyGhAM1tDVVg3Fd46hc6YOL7wgc/qvJ14z5i1tazz11FPeTp062a0JqFZAbd1YWVl69iuf/rJoX0mPjp07LO4zqOf+QWmD9sTExRwL1YZaBNnvB75PacE0DXLwMhq6L3t/ZeYn2XNeXDdvY5KoNewYr9/QrCGVAWICexiVkeO2p60wzkkbVnrdHdd+d/j04bMAUCAQoNa6xf/+/goEAjIrK8s2vSZWZW+45bPszx5Znb++e1lRpUr2JJKHPUJpBSYGSMDDBursajvkCRl9R/fFueeNf/aW313/EBGVABDZGdmU6RrEDGTI7EA2t3qprYD6jVvR2eHMHBu87eFD677Y2Ca5XTJMv0RCm4Raj9/Y2blr56PJKW2X9B7Wfc+EiyasjE2JPVBXW9ciwL539D166aWXrPBRHvLCY89/uOzjlf3KDpXb8b54KcKSTDagiKENC5auVfWiXg5LH4bzrz4vePWPrsgK1dWjtczmv/h9O9y3dr/7Pm8E3nxp9bwN0/as2w+DfbbH9BvCBsAMNhi2tKHZ1qGaWuravxMNOW/onvSrJv901IUjZjehCzQAvSJ3xY2dOnba2WNQj7VRCimzNepoBdRv0oqC1+FNRRP+9OMnlm7N3WX7TC9ptg3NCqbPhM/vgyfWg4SOsYhJ8kVSOrff2rFryvaO3TovGzY+dVmnoZ02E1Ek+pqjMMpci7UWMye//+cZTy2cnXfLjhW7ON5IZJ/2C4aGhgY5DcZcHanSvYZ1l5MumvjJrY/cdA8RHY7SCK3f0H/OcAaDQelSM8aSN5f9eM7Mz4PbV2yPqy2uV3H+RKEAInYSiQCgTeaq+mrlSzSNweP7Ie2yqc9dcveFDxBR5VRMNfI4z+HYBfSnL3z+lzkfzfkpM9uTpkx564a7r32SkmlTa9TRCqjfsHA/18jKSrc/ePqj+z567tM/Ve6psz2mx2C2QARmZtbMrJVipTVZHJaGX8Kf6ENS2wTEtfGjS/euu1J6dFjde0ivj6fccG6ux2uWWBG74Zuc/9bCn+d9uOSxNQvWSyNkKo/0SIaGJsBkDyQRKkLldlz7GGP8xaMKM7936w09xrdfDEBkZ2fTKbxVcg2CaPVmT89oAkDttsiot1967cXVC9eNOrj1KHzwKr/plxFtQwkNAiCJEGFLh1Sd6D24N0ZOGbXm+juv/GnykOQl0dcrKMjgrCyC6TH1+49/+OzsNz79/qF1RyzDlGZChwT0GdMzMvmCc/989U+veDBcH26NOloB9RuzJAD15I+e+SjvvcVXqmpDSTIloCHY2WBaaDAIJgRIClZKsVKKLTvCim0pvCaZcSYSO8UgPiW2tOfgXhsHDuj30fRrpi/0dvJuIyIu2nN82FuPvZ29fNbKAeFKS/sNr9CWAhMghOOqWspWEdTK/lMH2BfdcuEvr7rr0r9G6iOAU17VMPOcmYkEsZAC2tb4ptW0MjPl5OSIjIwM/rKSM2amzMxMkZOTo5g5bsbTs362aPaSX+xbdzBeVSs7zhsnlVbEzO6mI2jNqKc6lkmg/qP6VFx54+WPTLl5ypNEZDdpHwYA9vq8eP2377w79715Nx7eWmQnedsakoB6q8au4iqjc7/OGD1t5MKfPHTv7dSWDrVGHa2A+rXfmOS4ob77r/3t5i1zt/bxq3itmYWSFiQTwAQmgiaAyW4soCJAsIDBBjRY21pxRNdDkS3NOBNJ7eLRrlvbSI/+Pdf3T+330aXfvvAtxKDsnd++/8Fnb35+SagkrCVJqVjD2Z8EEKBJ6Vq7knoO60Zjpo37x8Rp5/79nMuHLrQilgMkmTkiMydTffzyR98rKy2/8eIrrvl1x8GJy0/0xL5uHmZBQQFtzdrKOWhe2xnlwL/MKy34fPv1n838PLB2yfpBRTtLkGgka5Ok0Gw322oEQLHS3jYmXXbbJbkZP7j6Hl9X386mr+dSBxQMBhNeffjN1+a/t+Cq0l1ldqIvyVA2QEwAadgmc3W4yo5N8pkj04cd+dYPb/5W33P7trah/j+t1k6p/8EKBoMEQG+cv63bsaPHeuoIYEpJNllQUHBUFCUYDJBgg02AQQQBKICJEREREEhIQfAbfhBLNkIeXbm7GmV793h2r9k/bn2nTeMWzs5/eHDqgA9VnRWDMJOhTWKh4Xo7LjgAkg3R1mjLReuOqrmH5t2wbsmWG15+4PWF3wrcdDMRFQUQYGbuELgh8PCyvFVtC5bsWvbeox+8fcOvrv0FERV/Hb+npgDki/EhVBvquCl/6zmmzywnohVNQdWt2IALft1y/vTh719+7LXbClbtgFDCbmO0kyZ7hNbqZJFMIrDWLEgIkij3dfXtzA5kezKCGZbbPYVgWlBm5WfZHWX3h5Z8uPiq0l1lkWRfsse2bMCtCAAkyFaUYCSausq2l3+8qgtpfLYjf8e1A6YO+LS17rgVUL+WKw1pIgtZeufebemhiCUV2LJhmTbbLpgSmBWElKgL15IQTvxvClN7pIcUIKRhEMOCUsplD0DgsPSZJiBMtiM2l+2t0CW7y43CNUUZrCyE6ix4hE9wS/0CzIjYIJ+RLCMVEbV35T4u3l087Xh5+VxmnkJElb0e7vvAjpV724pyT2TT3AJz/4b9t+zbvHN63juL/jT1psnPBoNB66GsLH22x//MTGvXrjWsQn3+/h37+xQfPDaxuqS63y8ufnBwybHimGGTUsuYuVcwGKx1PUeRlZVlG6aBFe+su/mxb/31L+vzNrQ/frRS+b3xJAQZWjMisCAFwYlOmryf1jClVx4vrlArclddu2rW2rvGXjnqpQACBgAbALLyszQz069v/M2Q0n1lKsloI21LQQt27xfhbmABrTUkG4ZJiWr5rJVeIWQ2F/Jo6kzbmlYbtK5WQP1arDzkaWamzWt35PcfvHvfsq0retlCazAJsISjhmrB4zUxdeq5VYWVR2RVRVVsbWWtqK2qhBViGLZXS8FaCCEMYZIGyDIikJpBLIiIyGN4hICHI1VKC2KShiHCCMOjZQOkCiInCaYUsSBYpCFgyDbeRFQXhyIbFm0a9u6T79/AIZ73i2vu/2HpkXLVxtPONNmk2pIqtTAnt8OefQee2Htwb4+srKwfn+0lO4FAQBCR3rd2X99XZ77x2eZFBeBqgOsE7LCNOqvOUnWq7QdPf/jzrKysYFZWFgBoDnHvF7Ne/suLj714ZVFBCSQbdoI33rA1A8Qg6YTkltIKlobhMSSipocEtBKI8ySKnWt36S8+mPMIM39IFDweCAREMBiMcrb+GOkbTPUkiSTDYYZA2lUbA4O1BkiDhYRUJONEglrx6cqYZ9s+P4uZJwWDwdJWUG0F1K/VysrK0qmpqTIzM3P7kTXF30JI5S75eAXFG0lMGgTSABFX11cjtn1c6Kn3nrhq/gefxx0pPDpl3/bDU6pKQyMqyqoSK4qOi1BFCOFQPQwYtuH1E5EtwIoYBgABgk1saKncDWdAAMRgECAEwlYYll1PhunVMUIIGxFoMqC0RIzfJ0oPlunao/XD3s16f8r+1fspjuLAWlOYI/B6fFKqtlb5niqh6rQEgIKSgrOahw9mBTkLWeg5sueR8iPlB6oP1HSJ8ySwCY/wmj4R502QJXvK9OoF637BzO8AqPz0pXl33n/Db+/bsXJ7Yu3xkIo14wVpYWhtwSBAaAkm5upwtY5rEy/jYhJwrKSUfYaPWDtJKRCBIcjHPrVp8eZ2bz781h+BrDuBgBEMBjUcFr1teXFlLJQBbQJMAlIbYLahVUQbUhCTJA3peMACMA1Tynppr/psdb8Of+74SFZW1p2pGamtqnKtgPr14+dyA7lGl9Edlqz9dP1dpSVlr+5cvteO9yYYOsKQ0iShtZo3e24HTrJ++aMnf3ANgPnSlLAjdqe1MzcM3bNt38WH9x+ZfGjPgREVxRVG2ZHjqK2uRawZA8kGWDPYYRCaEnbQLCCgEQpX6/6j+okOfTpZK3OXm/XH6pVfxkvbKa6CZGFYdTYSReKda1esNasrqpDoSZbKKU+HUoywFRHdO3SSPTt1yw0EAsa45HEykBbQrld11kX/BGIARJKq/nDbo3sPxRf1kGFTkYYENGwVoTgZx3tWHor9UfqvV9SEazlSYbc9uu8wYqSp4j1JkmwCgyDYhCRCWIdVLWpkr2E95YjJIxa0T0k5OPOVj79dVVinvYZHaGgo0iBIeEy/UVF0XK1auO47BQsK3ko9L3XRZ0995g0gYC17e9mA+spIHJiUJi2VVpBkwCaNxHaJorqmAtoGBDzOd64BK2LD642VRw4WqUXzlnxnz9KDL/U5t/vq1uL/VkD92ixmprxgnsxDHl4LvOYbddk5r33wl48mlhaVfbf8QKWKM+Ika4JHemV1RYW9c8Wuq3PfWPyT9NsmPzWg3zUmER0FcBTAF7FxMajZVTvki4/nT9m1dc9N+3fsH3t0e4lZc6wekgSYFQhRns1hT6UhURuqsLoP6mRecssFf7jgB+e/8fKvk15aPnP51CM7jyl/TKwQpAlKI84Ti7UL15m7tu/iODOetNYNPC8RoLUWie3jrfPvOX/zdJpuN3B+WQ3ScSIDGfT9wPfpWOoxLigo4KiX/r++5giC8pAn8lziJQ1piJ5TUwMQCARkVjBLJd3fZlVcYlx6zZFaFtIAuzMSJYN0hcV7l+9O1iBACZXkSRKkWUILMAAtGCSIa8O12p/ilRMmjwtdcMX0wPl3TXs8VBcS+/YdmJz33uK+GlIzQ7DQgCaQIvgpjvasOUALZix+iZnHEFEdAN1lU89rSw+Wwyu90FAgg6GUxbZh49JbL9mxsWB9yqqF69rGyiQmLYmIQDABpSjem4j9mw6IObM+/bmr6N+6Ef8nBrp1/VfXqTwDZo7/8/efXDrv3YVDTStGedknGTZYaq5TtTzx6vHHAu/cPxiE8pzsHAEAOTlAU2ETr8+L+lB9z1d+8N77s9+cM0bYgglKAAwQEE1GhXVYiTaQV33nkqV3PPyddCKymNmc8/Tch7/4KPeXW1Zs4wTyk6ElNBga7rBVZghIOFWyBBKMUKQOXQd3jky9ZtK72quW9u85oG7AkL4rE4ck1vpj/UXhcD1Yfem9JgKBAAFpSN16jDOyMxjAf8y7dcuFAOCfemOBqQEj9d5UTilIofSsdHvua/Pv+MefP3i5cNtRFeOLl8TCvYLKOXkiBjOI2KkpZeFUT0ignsO6HvWiZ2p3TLpw/Ie3/+SW31FbKpiKqUY+8u1NcwrOf+XxV7/Yumi7TvQkSaWdEN7DgCKFGlWn2ndvK6/47uWvX/erK79bvLz4iicCz8zYNH8bEnwJiFCIIDTC4YjqM6aXvPtX37kgNjmRn/v98/M2L9qqYo0kwTaTAQHAhoLmWq6lAef1qX3607/0IKKyU5V+ta5WD/Xs8EydZIBi5qSFb+RdvWHtpsTO7buEb7jp2gVEtPNg/sHvFu4+umxD3jZ4vV6wBrQmIjbVjjXbO7z/aM73b0Dmw9nIblrSQ4FAgMYljzMv+fEl4fmvLpyyevmy4XaoTscYsVI17BcBsIaQrLWIyHHTJx664+Hv3EhEVm5urkFEFoBfbf5i+5YX//Dyy/sW7zENr5egAQEJZnaiSHKBAwQww+/1o3hXuSf7+Y9vj03y3r7IuxQwWMW08df/cOpPt7fr2KbaF+/fldI+ZauvjedgYkJiwbRbpoUM0zgIApSllOPNZrVk0ikwNSDT0hxPEgBO9Cb/ybVuuE7M3KHg04JOR4tLphQePiLKyiu4R6/u5I/x7Rk25pwdXYan7CeiCPKBqZhqZGdny+5de63yJXo0DBYQDFZOKM9EABiCHeZTw5HYIwIggTpdq814U5w7dcKBCzPP//WUGyb849u/vzWqDqayM7LlsItT57/58FvZhTsLr7eP2coQHmlDA9AgaMSZfll6oFR/8sant29fvWNs4ZEjA/Zu3kcx3kRmzQTpsDfasEW7Pm0ODL1i6Goiqngj+NbrezbtvT1cUa985JXQCoCGISR52KeO7iuJee2JN0cDmJuTkyNOx9C0rlZAPeNWIBAQlEV645wtV/zxO3/92/Y1W7tFKjWksRlrl60Pz/zbx3/pnt79gdcfeu/twh1lt9UWVyvDkFLaHsQJr6jYX8mblm/+ITM/Q0SVTbwLTk1NFZdkXhI+tq1i9BO/euLv+zcf8sR74lmx7eQy2AAzQRgGKuvLdOr5/fV1377iO0R0iLNZUjrZzEx3j77bGHrBwLfeysq+oWhL6SXh6pASUkgCO+lkOI0GgglCE1hK2CoCJgnUkKo4XsPlVElEkErpWNM0RsEADK+RFpcYC+214fWZ+OjVz0LfnXDv1m79usLjN7fHxsXs7NatS4XP51k2YswInTIsZY8/1l9p2zZn5WfZWfnNleejdEJgasBAmptMSg1ysCDIwawg52TnCMokJU2JdZ9tujL/i6W3PnBdIL1kf3EyhQVqQ/WI2BGs926CNA3MSvwEnXqn7Hzjkbe+mHrh5Jn9zu23MD8zH8y8Kzkl/uhBk7qAoQVDAI4kokuiOBbA9UyVslR1XRXHd4sxMu+5Ju+m+6/PIKLSqVOnGnl5eZqIbADIGJzBAMStD97y8yM7jl6Ql70oMZ68LDURk+2IiCkD8Z42onRXhT6+Z+3gMCLweWIgJJNSCiQM1IQqddfUzsaY88Y8RUQVgUBAZNx5bWDDso03bs7b6YkVMWBS0CAIBjzCZLscVLi7eDyAuc8+W9AakbYC6tnpmSILfM/Ge8a/8MdX3l/00TKfAcP2wgfNGgcO7PeEInX3z3r+sx1X3HXxT/du2H/dso+XxiQhiZkksVZCgNSh3Yfbf/TMRzcAeNGdvW47wBpkZk546t5nc9Yv2uiJ8cRq1hCAdjpowIBkVNVXWX2G9TIvvO78YGp66vwXX3zRpEyynOiVOBAIcEbvDBnj8bwfk+C5pKKqlokkWDOihTlCSxC7HVxQYAFIEIhZStPjqHwQWBgGmDVrixkRcHVVLRQrwRqimCv8witHHdpQCNMnRvlj/fD4PTC8EvNS8qEM++gD1wYq2yQnlZLgVd17d7djkmPXd+vR+Uj/c/sfBlDoj/WHs/KzbOS7IOt6uFnIAjKhag9ERr3x3Ot/fPah56YX7ixBfXk9fOyFUNJmEoDUiKhKEAthCVvs33Co/5aUHf3XLFz3g8fv+Wvu9PPTn/L4zFlZ1z6y2PB5brDrbTZZQrIBJdxiena6zBRsXReuFZ26t5cdO7bD0MmDq6ZdNfXPRFQKAPn5+XYwGGwo56cs0oFAwCCiIys/WPmzwn2Fr+1ZdtD2e+MM1hIkJBgGbMXwGj5BgrWXPKQtTQQBISUiHFbSK40hI1P3XHrbxS8H9jmNBX989A8HH/3Wn7fs9h0cxWGtARYs4SQoCbAiEbBSw5zz2toa7rcC6tm3MrdmUg5y9Mvvv/jgxoWbfPE60TINaTrZCANev19tWboN8clxT2b85Mo3Xvzdm0/v2bzj/pp9dbYQwoBgeMlPpYfKeVfB7nuZ+SUiUmBQMC0oIbLs9x8b+s6y2at6ooZsYQoD7GwgMEEIRojrVGxHnznpionzL77j4ocDbwWMu+66y7777rsbzjM1NZWDwaCe/dfZRTExHhzXirSWEOTQsA4VS26dI1g77wDSDh1AbmaZAbKl5eSthPNcCQMmeyGEA79aKW2zgrZs1FaGuJproYnlEV0EaRqdQOhkeAi+OO8kr381PPFexCTGwfCKujbJScf/cNvjxV6fubFz9y4R0y+XdunRtXzEyKE70B5HVn+47so//PIPf9+UvzkucjysPDIGiZ5EQUoQCWEwMRg2SADEEh7hhYLWkUJbbz+4W+7beDB9z7q96c/c89Kcfl36qK3Ld6Cstpw8wgsocnkJhpQm6uxaFnEQo9OH84T0CS9NvmDCu22GtdlNRIXMnLzggwUPjhw18unk3skHmnYqZWVl2dnZ2XLstWPf2LNjT8ahPUcvqS2rsWOEx2AmaJf7FCBAQxBrGBBgQVAU0ZXhchp34Ug741sZtxNRdXZGtgxMDVBWfhZDY2G8P3ZUuM7SwiCH+BUEzRqCBGqqa+oBYOrUEsrPb92frYB6NnmnTmiumLntr6/+5bj6yjDHykSpOALA8faELaSXfSg5UJK0N3/HgC5jev1937odP1u5Z63H6zFYKCKppdBhxbsL9g0u31EzFMCmp55+yvvj/B+H5/09955/vDDjssqiKjvGE2uwYjgZXgkQQZGtLWHRlIsn7b0lcMMtRKQCARYn8pAFBQWUmZnJs56YdU64xoIQkkkIsGYHJYkAisDWFluWIiEkTOFx61qj7pfriLEGu/wiSQeAlNYQrCAhCawlkYIkASncZI7rB7MmZs2s65nDIeY6XQelK0npoyQMGQNwjDSNrv547yjDJ+CJMb+X0C4Rlg7X9+s/oKTo4NHu6xZvQKyRoBJ8MdK2bGjFzjmRgpDO9dFMABTYqfIUpiGF15MMu85SBUu308GtRy7e2ac3wjX18JAUYNvtTGIQAxE7on1tPJR27aSV1991/X3thycvxn0N37t8PfD2uws/XXjh2rHrrwof5Su9nWhLIBAwHsp6yGYwoqNumPnaPXsPbFg+a9UAVWfZBpNBJMDQbmWGQ9ASAZaIqMpwBY1IGyIuvunie3qkd1kSBeqMjAwJAkspErR2qFHt2FToBiEWICEuvrUOtRVQz9IVdN0ZIIFItFG2IvZqN7mjoCEghHAcJjIsWwtJRPve+u1bM7el7LyhtsqyPcJjkEXwkl/VHQ8Zy3OXXMrMm4kofGjN0XFP/uZvT+3fdEjF+2Il7Kir6L6rIbmirpwnXTFe3nHPHTcQUbGT+SZ1ioRZysO3P/arosJj7De80lWbQlRExUI9fEleGjN89LHdBXvbVRRXkjBNOMpJ5Iq4kDMlQABhOwyYgIaytVLwCC8xaxJEJEmSdnL6jXwkCOxcHSISzjwlMuFx6QStmQURswZUudaWtlCDEJXsKAOR8BWtL+nOirmt0Q5Ks4xYCoIIUAxpGhyJRLS2FWu3VF4YAkIK8giDmFjY2oIgksn+trBqbbV1zTbyeTzCgASRM6cLDAiSqAvXcftOXcQVt157X/vhyYuf+uFTXgC476X7wu89+o83vnhn/oXF+47VH9tX1rumvDZvy4Jt3xly3qCPEZ3/RKSZWRBR/dFdZdfqOj1/+eylHVVYWV6PlOxqnoAYNrOut+qYYtgYnzbWuiTz4u9OuXnCa4FAoMHrzcnJ0R6fB3X1tWl1tXXwyhihoeGWTUCzhs/jQbvklIMAkIY05KPVRf1vLtF6Cf6zi7IoihQHEpOTdwovNCC00KYzmRSATRZHZEh3HtDpaI9xPfYzmEZdMPzVpF4J0GFbEAMMASF8VF5UiYM79k8nIuZa7vL2c++8t2XxJjPRiCFhCxIsHc8UAkJI1IarVY8xXeXkGyfelzIyaXUgEDBaUh3KSc0hAPzuYx/8duuS7W0ESQ1yBhsRO4kXZqFtITB48pDdmd+7/iPpNaBADvo1JGk0AAVL2FCGjc692iOxQxziUmKNuHYxhvJasp5CosKqoCq7GnV2rYqoettiy1awlSZbkWA2SIDIhpJhEBSE5iiXS5oh2FERNEzDMLxer4z1JcgYTwIL9mqTvES2JsEMggQTUI9aVaVKSbZRMrl3ktFlUIrReXA7o13fJEPEQ9bqOlFbH9K21koToBXDozwyztNGQPig4IGC4XiLENDQMD2Cq0srsWzBovTsjGx5vOo4/fiZH4ffe+y93y98b9HN5Qcq7aS4ZJ8Z8unls9a0feWx12flvpZ/HzM35VF1dna27NSvbcH3gt+9aPrtFxS26dPWrLXrRH04QvX1IQpZNRT21cmOI9obl9xx4drv/OqWS6d8a8JrGRnZMirLl52dLQHwviX7Rh7aW9RHh4lZsgAxiAkKCraOUFxCHPfo1WMeAKTem9rKobZ6qGdf1B+duZ777pKXD+8q+cuWRQVWG18bBglSpuJj9SUYMnmgMWX65N8TUV0GMmT2pOyFKV1Tdh5aX9QfBK1JCyEh6mvDOHLw6Ghmjnv5/teeWTFvVS9DmzaBDA0NAQnSBEhCyArZid3jjfOvPP8fF1x/3p8DU1vWxXRrNXXploqxf3rw8R+UHizTSUaytDgCAQGwgBCEeiuEdl3bqSuuvWrmC88+d8uhA0d0gtmGbNhOPzozSDierGQB2w5z157dcOHV5x8oqix5bd/h3d0V6xFHDxX6mWlw1fEqcI2WVp2F2tp6ROotaNupbfVqH0zDdLQG0FhDCy3BUDBMCbIdwhbaCWmZFDGcmlB260G1sDhUH6IuPTvJzqkdynoO6b6hbYfkFW2SEqskmZHaquqEo0eKBh0+WHxO4d7DA47tPYaaknrEm0mKDCFtpUCaIIQjWMPUENKDiGCFLJQWlQz+Yfb3NQj1ua8u/sV7L2T/5sDWQjvel2BoS8GERxAEb8jbzNXHq/9UWFg8lZnvJaIDGciQGRkZOjs7W3YY0GEjM4/8/Ln5P1m5dPXlx4uPD7TtCLXtmBxOat9m3rCxIz48/5Yp7xCR3bSeORAIiMzMTDCzePpHzz55aNshwzB9irWW0UY5wzC4RtWLlB5tKy/83nmrcA+QkZHR2s/fCqhnYVLKkXQTAJ48Xl7V2xdj/mDPhj2wIwzyEkZPGYGJF455/LxbprzGt7AIpgWJiOzH73nifW+8+RuqhQbZAkQw2ETlkVra9v6OZ5Z8vPzq2uKQTvQkGmwrQAKO1CbDYktb3ogx5tJJe26+/7p7dz0QEEiDbjHCywFIEr/z2ju/3b5iJ8XLJC0UAabjmYIJFiwl/CzHnj8mr1wf6328tqwTe2zUWFUwpUcZwhAGyBGk1g4EGmRQ/qLFekfhti6XZF7Q/0d/u/det+TLi3p027lsZ2xJYcmIvdv3JoSVPaKqqq7n0aNFcYYWQ0u2lXrLDpYLwU6lJ7lZdSKCFAI1kSoNZvYJvzRhuh/EbTkQjppTBBG2hE0D0/uqaZemPXrVjy97qOnImBO4bu/uRdvTls1f9Z2Ni7ZlHtpcKI/XVKoEX5ygCByOwQ2/HYRnSCFFfV0Y5ccrxxpeg2e+NvPOnNdyHt+/9pCd4G0jtW1BkABpgkkmtTXb0sGNR+wZRz+6tHBP4agdC3bfO2B63w+JCIGpAcrOZulKId7PzA9WHqzshQgosW9ihCQdxDMAbm2uuRr9WRoSH//l47+tnbt+sl2llcd0+BRys4m2Zan49rFGv1F93xVCVGZnOEa+dXe2AurZGfo7akEE4IcFCws+Wrl47fXHj5W3E4IPTLswbfaIy0YsxE+crZqdkU0A4I3zz0tIjv9teWW1MKUJApNBHlQcrYl79Yk3bi/ZVcoJRqJgpcFRGTcwYDDXqCoeO31U3S333nQzER0/lcBw9PfLZqy8+rXH37gsfCyifKZf2tJy6y3dkiu7CoPHDFCX3HhBsFoUFV13xzUrNy/ddvmu7Xsml+8rk9VlFfAJv/KLGCk0YLkigXGeRFG05xjlvDTj5gMH9p+/Y2HBlUS0EsBu9xQ2Nl4kwOMxEa6PdHzy1hc+zj24aAw0aQgSTicSoNiGZYTRvl87IUA4XlgBFREgRQ20MbMASWZLRTB0TOqexz595EaYqHz1kTcufe7Bl8Z4yd+dDFhx8XFLJk+bsqLzqHYFRBQGMBeEuaWrS//6/lszf7l66dqrD20+gBgZowxhStYE4YojkCAIEqTrFVccK+9kha127z7zbsewCsGiOpCIg2ByGEzhDoTWQJw3zggdC6n57+Z2PLDjwIzXHnzrtdt/fcvvKJYOIz8Ld931onl+pzbkAv+epnScqzylQNDZ2dmy4NkCyszMtJnZn/3HGS/MfPXTb5XsLbfjPPEGswIzQ5EGDOKq2moaec6Iuu/+7rbH7/zj7SgYXNAa7rcC6tkf/gOg1GmpCwAsaPjt0w38tQbQcLP/8Df3bP1+/o+KjqOqAwlm1kym9KCypBplhSU6xowT0ABLN42jBTweifK6MnvwpIHmlTde9tNOA9qtzA3kGumZJwsLu1qezMwxj3778UcPFxxFojeJlLYREWEICBATIrDtNp2TjGETh77ce0r3qI/7uNfnebxg/tbR+Z8uvq1g/da7DhYc9lQcqeQ4I16TSZJsgrBMJBttKVRabedm53eoOl41t2BBwV2p56VmZweyPSlI0XnIw9asrZzDOYiELS1NWXTfBQ/Gk2AQhNPyygQhJCIqrONSYsS1t13zeFxczJINyzY/vfijpT0EpAYgyKnVQl24js+ZMFJcdf3lux7KfPQP5RUV55ceK0WoJgREnDpab7zv9rzZiyKvBd787Pq7rvuZv5N/310j7zLbjW63AhLXLHpryS0LP1j47JpFaxOqa+p0vJEonL4idpJwBGImFa6J+NZ9vO6im3908+/z38nHDO+HD21bvJ3jjWTFDKkFXIPnYJjP45OkBO9csYcL9xd9e8vGLRe//fi7r978ixtfIKJDL7kX+K5Rd5nnX3Y+AUAKUjTgCk0jy0amcybhPeGhz/z4+deWfbZyVNmBShXvSTK00iBmCCJoQ6A6XKP6DutvTL0o7Y/kp/2t6v3/Q0eq9RL891d2drZ89tlnqX1+ey6ZWkL33nsvn3CDE9zZQT887yd7C3J39IoRcVprJYgJpvKBiWCLMDQpCBCYCUoQ6lWdndQlxrjyjktfveU3N91x53dfMF966W6rpfOIzhqa8+Knj+Y8+emvincfs2NEjMGkoYQNJsAAcbWq4lGXj6x9JDtrOBEdyM3NFXl5ecjKylJRlOAyHvLeizk/X71w7e271+9FqLZexRsJwoiYBCjAiMCCraupWky4aAKu+9Z11464cuiHTTe3m/HWXM/9f3Hl/Rs3L9jmi/HFMClBQgtIKVARrlD9JvSSt/38pnPHXDVmx33THzyyLW+nx2f6oAGSLKBJwxI2+qcOQFVFBYoOHUUkbMGUHmWSwdEWWpsVbI4YnmSBCZeOKbnnZ9+9PGlIu1VrXlxj/vzun3M+8m0u5FGvvPDqi3PfXTgqfMBir8cgmzWYJVho2JZlJ/dMMDK+d03wip9d9hAAXvvJhltnvDLr5fXzVnmk7VHSEyu1YkhiQDlGAgCEADRYRVRItu2ajK4Du1aOmDTsvdFpo2f2Gtd9iSuK0hI9IUu3l07On73s+jULVn9724od3nDYVj4zTsJmCHYPMlDLdbZsR8Zlt13yxZ2P3H5FTmaOnZGdoVt7+Fs91K8Vp9rwl3wg/+TqagZA9aF6PHDt7w6QEL2cKnoBuLWdipxwnECAFpAgaGhlxghj8qWTlt10/w0/+OiBD+WLL95lv/TS3SdvymiZVIh7/urGwL0H9h7S8Z4Eqe2oJ+W8Zk24Wnfs30FOTBv/JBHty87Ilunpjd4uB1hkZmUStaUtAL59aMXRt2ZmfxRYm7t+ysGCI4gXSTBhgrUJQ3hFrGHq/FnLwFrm7F6y7/K+k3p9Fk2w5OTkEADsWLEjMVRb73NKWZ0sF5OGZs2CIAlcP+aqMVtf+90rL+4r2O01pKEUKemILTvMimCJ7Ru3g7XWHq+HvV6SUkrJrMHaqen0kQmCh+sqq+38GYvae3zeGcx8DoCyvLvykBfMM6gzrWXmqeEKvWruywsGaRuahHQnPhOkNKnyeDWOFB6dTJL4zhF3mqMuG/FW6ZaKHW92eOPtJZ8t61dztNyON5IkaZOcAjEFJoZt2ZCmlH4Ry5V7a/Sx/RsS927c973Fs5d+r2ufLnuf/uHz+R3atd/dvmuHckNwJGLr9sXFJe3++uNnph/ac3jooU2HUV1SC1N4tN+IlbDYgWoGSAiEVJ1FCdo8P3P6zjsfuf16IgoHAgGRSZmtYNoKqN+sFZgakERk//yyX2z0+j1pXMUshMORaqGghXLB1A1BBXRIVdKoSeeU/+B3d19PRCFuoXg/uoIICiKy33l05sN71xyN88kYW2s2pFMB6rCxWmvlUSJ1UurhS79/8ROBkoDICGbopnFMVPk9OztbFuQUyG7jOy2Uhlw459k5P1gwK/93BUu3t7UjmgQZpJWEYI9o5+2oV81ZI2ISPW8x80AiOuZOFAUAFB8u7V1TUQdTeLRgSEZDXRZIEHxe33HYGL9uxYbMkqOldmd/V2Fp5bZs2mBiCC3gFV6wUEJowayliiiLhZRkkpBQ0RIvohgZa4ZqhbU5b3vXWU9/+uurfnzZL6Lee3Yg20NEte/8IefDmDYxvwkV1ytDCEFQbgeYpFAojJKjpd20rU0isnMDuUa7IUmrmHlsu0eSX1g2a/H1hzcUwoNEZUiPq/7MkFJCKwYRyGsa0iPjOFQcUruO7BG71+zt7Uvw9Y6Pj4fpMdzPLlBXU4/y8nLYdTbHijgVJ5KkIiXIJhA7fC1LhZpIrR3TMcZMy5i24QdPfO8KIqpoVepvBdRv/Grfsb087C2BYgY0gYUGk+OZEjvq+5ACleEKPWBCH+PiGy6+idrR4UAgYFAW2aeiHDIzM+09uXvOfyb48s3VhVUqIT7GiFgRKGiAGYYwUFVfzn3H9xHnXZV+PxFVullofQJtIACIzMxMG65ykW3ZvtKlpStCJaHtxTuOTi45dFz7zBgCEQQTpDaErmcuLS5LjhyOdAJwDAClFKQQABQXlvTlsIYBwQ3tru7HN0yT2nRoWxyqClWm9Oi4uffg8NBje0rBGiqGYgWR01gqSEJBcb2u1Uws/YkxMs7vR6iqHnU1EY4zYkhodjUJCDG+OFm0r5g3rtp0HTP/hojqXY5ZMzN98caCdTFtPKguqiWDJaL1nZINocOMirKqPiW7K3sA2J2HNO2WylUYpnHDojdz5839cMETGxZuSaw+XmXH+mOFICG0drrPNDS01ABAwjCMGNMEAM3VrMsrK8HMcGsM2CQJv4wRwhSCtDBYu8JT2kkehslStbqaug/paIy/aMLHd//hzm8RUWUrmLYCausCUFlbTRErokzhdVskqWEzExNIEqrCNXaXfp2NaddM+8uUmyZ+/mVz2BlMKAAzs/jLD597fM+GPYgxPLAjdoMXCACWbamYNrHynIkjloy8eMS7HGBB1zeW2WRnZ8uczJwoj6qZWRzdXHpO3uwFd2Xd+PsLiw6U9Tiy6wi4juA344TWBJAjdk2OlipBgtnvaTjP57Y+xyCgrLSse111CFIYDSdEkGDNWsaYwpfgLYxpG7OcmUcvfHPxbWvy1z1QsGZLz6M7C+FVXttr+mXYimgtbdljQDfZYWBKcbd+3XMTY+O21FWGJi6dt+KSooJi9osY0mRDQYOJhGUpXX28ssfhtYcnAliIHIhgMKjcJopVHz7/YT3D9oFMdkgDZ6iTgKFLC8vkhqUb+gHYnbo1hzKznNHPREQTb5z8Sv3h+sXZz2c/umX5jqs3rCgALKXiPHFEmgRrar71nJhCEEGYhgEQOa2jHBWpYWhWYLJBJGCwM2IlZIWUToAxcvwonnb5xPuu/MmVf/7eH+9CK5i2Auo3fqWlpSErPwsDRw60inYUy4MlhyPJZjuWyiBlOLLPghyxaDOJjQmXjll2zY+vuP//2rvzOKmqKw/gv3Pvq7U3GmhoFtlt2WUTRZFu3DXoREy1S9TRmKEVRz/ORBPHZFL1NKNxmbjMKDY6cV/S7agxCi4s3RFFBEGBbllkacCGBnrfquq9e8/88V4hGFHJRJ1J7pcPH/7AT1t09Tt17rn3nhO7ISYTiYQ6qGP+oUv9eELatu1W9Xt79oa3P56Q7kyqsBWRLlxIKLCWgJTcoZswdvLo9PmXX/APRKQ57nVX9scl64M2koa98fiSq+689jeztqzdMr5lWyu6GruhXeZgMMQSUrDyMjGG9M6U+hmklEGQ81kBobKyUktLQLuYku5OISzCpKGhyf8QcQDLkigY2LvDH6anADzCzL9b/Hj11e/98d1/+mTltsKdm+vRszBfTiqeun/6GSclpl92/NNE1AoAoWgID5TNW/TaptdPVcpVDPYKohqw2OKulm5s2VSXDQCVqESMYl48j2KPzA1vFkExTjCxZiImwBVpBJTU6IDY8NG68QAW1oyu8ftPe+0V4/G4FR4Y3hQMBWaveWvDNb2ef2XuluUbxu7+eA+UY+mAFdUB8ho7sGaAvFHiDH86qv/heXCTcBJ+3s5Kd7mdYMmyz6i+1vjTxq0898JZN484YcgSAIK9qG6CqQmof+MBNVGiOMEE4I6oiBZURf/4wy0rtiJi5eiAFRROWoGl1knVKU6YOXVv2V1XzSaitB9ovrBuysyUoIRm5qx/nW3fs2PzTo6GsggOgaTwukaRQJeb0r3658txJ4y+s2B87oaKWIUk28tObdvWkUgEq1+pLXmnavmVt5xvz6rfVN9zz84GIAlEEHWzZZ5IB9NCg0mDQcKrVwZUCCyIGayTKsmu61hBOvS6s7Qs7KzbIbTSyNzw9zNrKK2Qn5uLrGjOCvufbV0+pzyQf1o+iKgNwF3M/F9vPPbWlSveX3lDYZ++78yxr/oJEe3C5UAMMTm6eHTArrYdTbQ0nB05Nd2UZCEliAGhGQEWcLoVutvbD2TiBOIYYpKI1C0XxlfXh+U41aU50y6BCLAsi1r2t6CttXOatOSfjHexbdv1P4h4zIzh85j5t8ueWfbjlW+vvn79qtqipp1Nor0lCQGhQxTWAQQIgoQiPjDNlPxf0IIVFHc73aylsoJhSxYcXYCRxx2zY+LJk+4+/e9L5ns/BxVBoMY1u/kmoBqfZTcAsFdIurTqqXdfX5i/YP6aqrUR6YTdSDAiW5OtuuiE4XT+pefO+qzpyeHPF5aWlopKVKqiW0fetPmDrUODOqyISDK8EoIgASWgHZGio6eM/PRH9hV3XHXrdhGriOl4wstMFzy54Nza5R8n7v3FfZP21bWga28bLLLcnHCuYAtELCxXa1gIwevl5EBa4LTj6M50GzkyLbJysmT/wgLk9c1KJcNJ72hQpTcQINWdKrzx3JuHuSkXHCD/SLy33HW0g3BuCAOO6rcHAIr6FfHM0pnK39ASRNQI4B5mfkRYorXs1h8jHo9b/rJdFyPuCkmqtbP1zM7uJAJWgMDeHptkr1dAKBBCQUG/Q44Pjo7PJdiV6JGftzKcF/777q4ke1dy/Q8BIYgdRuu+tiLXcS0icj8/XiQTZP06dArAg8z8KMlx9AAAFGtJREFU25V/WFlS9crSc+rr9l7Sure1Z1tDp0i2J+EkFTLdt0AErf3adlCQjEj0HtoTiHLHqHGj3pl0wvhHzpxzWhURNeKKzP+vNA0cfuSOYQLq36RMHW7GJdOe7tjUXPPg3f/12HuLVx9bt21rcvSkovAZpWfcPOm8SZmmJ+5hv45fR2vb3jb61rI7bmnZ1apywnlCwQULBU0MKQXaulp54IT+cvqsk+8koo54fKlFRG5xcbEEoGvW1Zxd9dqySZ31nM6VeaJHMFe6wrWUVn5JUQGCIF2Co12VQhccNyl79e0lexXkIWdATtugoUOqioqGLx534ujXIj0i3m2gGi887drY0MfpdnKhCLAEgfzdawIrKCkipAePGLgFAEpQog/68Dk4sLbCHw1j27Zr2zbKy8sDZWVlzgevvH/Z/DueOtnpSqtAICC13yCLiFlZSkZ6hrsnn3/sRwAQq4kxAIzxx69MmDr2k3Xv1KJttysiIux32PLfI0Vo2dcyGJ0oALA7kUjQgWroIR9qdPDr7AawEMBCZv63ZU8vm7ahdvOMpr3NU1saW8Z3tSRD3akkXMelaFbUys3NcUSY6goH9t02aNjg108/96yXIkNpGx4DUAZYQQsfLqiZWr14Udbxk4/H5AsmryWiRhNUTUA1Ds1UeWl8qZVdlL+GmU998o7nH161fOUPisaNeL30xtl3xou9LOxwdVPAa3ItpdRPzHvmoQ0fbApEg1mKNRNLDSW8E60pN6WiPcJywvRja868/LSH41vj4tZbT3EBIFGSwMzqmRg7auyiDYWflO3Y0yiEJS3luoDmA5cL/NeMVrUf0R4ROWLUEPQc1LNh2NHD3pwwZezz42aN+4AkNeBzVb2qkioBG3r7pq3TUh1JFiS0Bktm//q8V0el7LzsVOGEwjqvIAyG/Sffq8xmENu2zQBQPscLpntqW05/+Lb7Ht66ZovOCuQL7S+ltdBQgJZZQvQd0ucjAJ8C8QMbOZlJrSedetK6Pzz7hrNnw/5AWGZa9nsdsIhJ66SKLnllyXEAXsFBN98O854eCKwPlj5IRLQHwEsAXrKCFpyU0w/dsJp3N1NLS5LycnOye47I7gCwhwSlwACu88bA2NW227GxY8Izj/zu3v+47f6SfXsasXpRLYa8tmTv0opliZml0+dlLk2YJ8oEVAPATHum6x/FaZRSxNa8/WGssH/hsutunwuU4EtvvmRKAWvf3BB76LbyYreN3HBQWFq5IBZwiSBJoivZjGNOOholPyi+mYiciooKmcnCShIlCjZw1pVnfbjopWq1g3cHJLuspEvEwq83AqwVIIhPO/90Lpoy/PFB4wb/dsI5Yz8ioo6DXpKIx5cKoEofqDdWeX/RsLU+7LS5REIwCxdCe/1ZCMzSsigUCe8E0Pp1yiV+YBVl88ucrcvqzihPPPy7FQvWRbNFrgaBiAkMAUiBzmQrDzmmP02eMWk+kddaz7a9gOi/RooOiu7Nys5aH4wEJmqttXQhWSiwFpBs6WRLSmyp3XbMEX5YZjb3vOD64INUXV2t/FHhhyPi8bgYMybBsRhUojtx1P03znttcWVV/87Gdp1lZWGX2s3bP9zRp6Fu70PvvLBiKxG9YTLVb5/ph/p/mN+1ipTSNP7E8ZV9hvTZTaAvnXHPzFRTU8PMnL3wxQV3bv3wEw4HQ0Ip7TeOBgQIjptWeQV58riTJldMLBnzakXs0Hqs//ALANv6FBSsjISCEAraUhIHzloRQOQ1D2nc30L1u/YObN7f1PugTI3Ky8sDzMy2PdM9+HXvq/WW1R2tHUd3tHVBWvLAgplA0MwcDFnIy8/dLaRIAhBfvuHiZalWwFIrnl5xffkd5a8te+XdHgE3pIkDgjQg/TOcrNNaBmGNmnxMXcklJ1fE4Tch+dyzQUTuoKGDdgWjAWjO9Lrxdt+FtKizvQttja0nEREy2fGRBNfS0lJVXV3tem8bUzweF5nfHGfvT28ZoG3bdmtqEkRE/Py8F25a/sb7/ZMtTiov0kOERFjkBHNlbiBf1bxbw4sWLn6EmfNKK0s1Z5YRhgmoxqElAGY+ePjIF0okEtK2bf3iowt+VvPex0ODKUtBK0Eg7womA4IUd7ttNPz4Ed2X2ZffzJrJn8x5iHixd4IgOye8IDs/ykq73uYMvHW51yMUgCZaU72WXn389TOeuve5l395SXzjq/f//jpmjpaVlTlExBznQ37WSitLGQR0tXcfm+pOQUAQDjS39k5eyhAhmh3ZzJoRQ+ywgYHBFI+DWne19nrsV08+9sR/PHv/2jfWyzzK4yCHBLN3flQyIElzV7pdj5wyQp9z/vfmEFHnmNiYP5lXvzS+lAAgv0/ee1m5Ebhpx78KLMCsYQkS6a402prap2qtszJL+v/N+2zbts78Jpu8PzPZN5hs21bMbO3YuGNmS30L9wjnBUhbIJYgFwgqS4YR4S3rtx618g8riwCwPzraMAHV+HwJ4KuOxMTjLGzb1tzEg99/ffk/7t6wW0esqDxwGIm9zkzpdLfuN7ynOPbkCb8mom0VFRVfeBA8cW2CAWDaadM25vTPpmanSaVl2qWA1z7fa7HntbjLC+Yh7ET1nrX71MqXPxr43H+++MCdl921dlXFqmuYvQ2yeDx+SIlJSIGGXY3Mrve6CJk5UwSlHQSzAsjJz/4EAEbHRx8+WFVA2DbpzZ9svvCD99dcsXLFmnRWJBfeECkNDQ3l305q6252+4/oa03/3onzRp9T9ObhlsX7xpQwAAwcMeCTrJ4RMCvygqm/E88a7Gg07m0swKepAX6N95vOBhmA1uwKSURwFeBPpNXCGyFOijjZ1a33tzQP9+vBJkM1AdX4c9TWVhIA/fQDzyXqVmzrEeWoziz0SROIJQRIBwJSjD1+5MaLbrzgzng8Lg7byT3mXX6fOGti9YjJI1oHjOofcqOu1d7VTl3JbkVESpBkwQKuSALkiqxgtsyWedy4o11Vv/D2sPl3P/rQI4nHlnXWd062bduNF8ctP1vVylF9tNLjnXQaUghB7M2TJwi4WlEoK4ghQwfXA948pMNmd6WkYrGYnFw8+dEpJxx3+8TjJwcbu5u0azmspQMIDREQ6HQ63R6FeYFTzpuxNHbjBT+Jx+NWrOKL/+0x/xTC9FnTVmX3yHKUUjJT3vAvL5HQ0k21pqyqxcuP9+Jp4ht7ngjE8WJvhErBwD4rwnkhONpRRIAmeN3CpEZapZDbK0cUjTtmJ+BNtjVPhgmoxhGqqKiQlZWlqmZZzTnLlr53xe5dLelIMCJZpQBtQbgWQmShPdXKA8YOpFNi37vNPx952NokEbE/+mNf2fU/PuHKn10298QfTHtxwpljGwtH9ZFuWMuOVCc5bsoVpFkGAA0XytUUkVEZsXL1jjW73VcfXjDNvv5XS5a+UH2FXW27pXYpEREaN3UFWvbsy5Yug1RmuokAQCy1lAgAWb3DqwCgClVfumNdWVmpiMi5/OaLfn7uFWfcUHTicNmabtMgyZYOwOl23HCvsFVyWXHNFXdccbH/bz/s5t6BjD2MnT165WyXYQFNKc3kQhNDgxGwQmjf2436uoYp8F7kNyozE2r6adPmDZk8GI3pJgnSrgWlg0LqLqc9HeppybFTx9QOnzB4FTOT6YP67TK7/H9lOro6Uj0H5uwpGJxT2LSribPCuUpIS2rW6LZcRT1IDj9h2OKpsyY8G4vF5OF6AHyuhovckbkbAGyAwDxW3P/VB9/43sa1m/9u+6bt5+zbsddq2tmBgKPdcMiSQjMRa2glRU4oVyTbkmrVwjW5rfvaH3vh7pcHXfzz2K2cZmyoXV/Q1d7FXjk2M9swUzEE8nrldU08e2LrkSyJL1AXyHOvOfv+heULkwvkWw+vW1ajQiKiI30igZkXnLz2ml/POZOIGr7esaKYJEnOvWX3rQllBY7WndqbJw2CJgYJSV0dSezf3TiGmUVp6TfbJq+0tFRVxCrkyJNGrlzy9Ns3Ci3vWb98neC0gmKFHv3zg1NOn1x/zXVzLiGilL8SMBmqCajGn/OwAaDjzzh+MTOPe/7Xz9grl6yfu2lVnUy1tancSA61plowedqxfPHcH/6ciLiiogKZFnpfGaniLBJIWLZtp4moHsAjIkCPqLQufPL2Z+dsXrXlH7dv2l6we/tuBFVYZVG2IDCxA4QpKoMixJ/8cbtO7X3dfu7WiuMutS86d/+uhokBClsAXBZsQXs5KjNpESSZSidrA6HApwDoy042HJKpolLF43Hr7LKzy1e9uEo8k/vsQ+tXfyxPu/DMt6+9++ofENHezBDFr/paS+NzaaZdif6DBnwUzguXdrZ1c8AK4kA7PiKRTDr4dFf9BADhysrKrs/fmPqLv8+VXlA95dKT/33dW7Ublx379rWf1u0c4Wq3e8KkSQsuvCn2GyLa678Ocw7VBFTjf4H9u/37AVzbuKbt2Ree+u/b1767dsa61euR37cnJk6d+Gj/kb1XfNVNq89LIAHbttMfvbn+vHer343VbakrysnOxvO/rnzt8lsuuRvAfy59YvHVi96svm7zirrCxm1tyAtHtSB/PpRL1DtcIBs27nUWPvHGrGf/tfIe7g6u7mpJgeRnJwcAgmYXHNAYMLSf0u95l6OOJNPy79JbU2ZPmbfkpSXpqWccd+pFcy+6nIhcjrOg0q83rG6ff2OqR9/c96xsC4q1CPrZqVdKZbALbt7XktOwrnkEgLX+xtQ3m6l6m2hi3OmjXyVJr2pXy6zsLNX1fBcu+qnX0MYE0++G2QH8a4yqzFRSUiKrq6tdZhZrF6y9quK5ykQ4Gsn+RfktY4joU44zfd0Wb5md8EWPV5ct/v2Sh2uWbYDTnYYIMLL75mDMtNG7rv7F3FP7DM/bxMz9Xr7397csX7zi6s3Lt1nJzpQbtIKW0ALEAkIKdHS2qKNGDpaTT5y69fUXXx2GtALBAtjyulRp7bpZaWvimeN/c9tzv/zJjBnFln9e84hkOmUd/H05kuwxc323u6F7+M8uu+WjTUu2RbOCWX4/LO9X0km7vUflW5fcELv2zB+d/tCXtVL8S/MvcGQ6ZyNeHLcSVV77QfMUmAzV+Et9SnoPVOamlYbX8u6lhh0NuUS060iWg36tUbWvbRp/+7/8+4PVr72v+4X66wCHSbkONW9tdVfsXzUwr9dzC5l5vH/j57r0tvSzjz7wxF3Vry2b3rStRecGcgkgUq6D7Kwc2VC3mxc3vDGMHQHLv8HkL/jhKhe52VEU9O21n9lrbfgFY2O+Tqaq/aAKv63dkR2+t73/Pn9o/paffv/m3YEAjwi4pF0SxBYgtUREhLi7qcvdU797PIBvfGPqC8o8BzJ4u9p2bbLNA2ACqvFNPnB+YN0PYP+RZmmJREIA0G++tfSHdbU7ZH6op6tJWwSCpAByQnnB1pZWt3ZF7bCd7++czMxvP3D9A8Hg0OByZi4uPKrvXW9WLvrJlg+2cbaVwxIWsVKwRIBSKUeDpGB4/T8zx+KZWCipkdsruxYAxtT++Ud/Mhlq5pbYkSb7sVhMVlRU6Hk3PfxBIDc0LN2sXKW1SKddgqOFtGQA3Qr7GvdP87+338WuuslI/48wx6b+RgJr5mrjkWZptm1rIQWaGpundzR3cpAipAWDpYbWDO0CQYSg2h3+eN3H/YmIm3o2KT+IY/Y/n3fjxdeXXnnszNFoU82sSHm3rZSAhYDwdsy9YOrPwYMWTOG8KPr267sdAL7oFte3Ze7ouURE3Gf4gE2BPiHREekMRvpHrcKxfeQxZ4ygSX83of7Ui075w9Bjhj4KgDK9EAyToRp//WWAP+dpJ2ZG2nFaSRBDeP09mAnCO4UPJgUrKqln3wIX8A7hZ/qWzi+bHyi+ePrj61//2AllP//Ue6+s1HnBPEFKkFYMSK9/EzhTldRQ2kV27zxMLZnqvd4EgO9oJVuSKNGwgYIhvV+eeObEC7kbLYP7DVw2ZOTQ2qHjhq4rLOpVKyzRwYqBq83PmQmohvEllsaX0kx7JoYMGrSoYEDB2dtrdzs9otmSFXvLaKl1Kt1FPY/KT02ZNfF94LND+H4Qd8rnlAfGnjXqmfdf+VA4be6Tq//4ocqzekipLG8gndCZ0VlgaE2ChAzIXfnD8uu+6yVtptZcfPaJq0Ph0DGaNZyU8ycrvYqKCnOI3jAB1fjKDC0zmuXJ2vUbr9lVXz+ipblFhUUURMQtbqMYMWmonHbKCb8ioh3+ZYFDAkvZ/DKnfE55YOp5E56qeuKdPvV76+9pqNnv5gcLZECBXEp7PVBZgFhCComCXr06guFg60GB+TtP8lPJFMNrZC2BEowZs49jsZgmIl1aWmp+WAzD+Gr+6Gi0ftJ6dPnNv/3w6hnX8aWjfsQ/HHkl3/T9f+HK+164NxAI4KB2c18YkOLFcQsEzP/lY29+f+CFXELnuGdZs91zQjH3vOBFzuzgpc73o5emz+91qbrzR/f9t7Qk4oibOr/x/4Y5h2p8LZnTAcwc2PjulhmbPqrtLwNBdeJp02vzh2Z/iK9x+N4/1wlmPuo3N9y3oHblxtEWB9HV1A2ny0E6lUZzezN69OqJ4tkn3n3DA9f+9Ns812kYZslvfDufvESZW1gOgMWf++vDjv845GvYpP3AXMfME1o3tB67sXZL76Y9TaPbmluKdtbX56Xc5HFKc2DExOF+t6QEf2c7UoZhMlTjm85UKysrRabPZiKR0Ed6zfHLzsIyswQgSJBjTlcaJqAaxtcMqgCosrKSMsG51q7lSlSanXLDMIy/UKglhpmDZBiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRjfkP8BTimt7cJ1f+AAAAAASUVORK5CYII=';
  const RAYGARH_SEAL_DATA = 'data:image/png;base64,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';

    function buildPrintableReportInnerHtml() {
      const isEmergencyEntry = (e) => {
        if (e && e.linkedEmergencyId) return true;
        const txt = `${(e && e.personName) || ''} ${(e && e.expenseType) || ''}`;
        return /ইমারজেন্সি ফান্ড|emergency fund/i.test(txt);
      };
      const reportEntries = state.entries.filter((e) => !isEmergencyEntry(e));
      let inc = 0, exp = 0, rawInc = 0, rawExp = 0, bkDep = 0, bkWdr = 0;
      state.entries.forEach((e) => {
        const amt = Number(e.amount) || 0;
        if (e.type === 'income') rawInc += amt;
        else rawExp += amt;
      });
      reportEntries.forEach((e) => {
        const amt = Number(e.amount) || 0;
        if (e.type === 'income') inc += amt;
        else exp += amt;
      });
      (state.extras.bankTxs || []).forEach((b) => {
        const a = Math.max(0, Number(b.amount) || 0);
        if (b.type === 'deposit') bkDep += a; else bkWdr += a;
      });
      const bkOpen = Math.max(0, Number(state.extras.bankOpening) || 0);
      const bkBal = bkOpen + bkDep - bkWdr;
      const cashBal = rawInc - rawExp - bkDep - getTotalUnsettledAdvance();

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
        reportEntries.filter((e) => e.type === type).forEach((e) => {
          const cat = getCategoryLabel(type, getEffectiveCategoryId(e));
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
        return `<div class="pdf-block"><h3 class="pdf-sec-title" style="border-left-color:#0d9488;">👥 সদস্যদের নির্ধারিত প্রণামী ও বকেয়া</h3><table class="pdf-table"><thead><tr style="background:#f0fdfa;"><th>ক্রম</th><th>সদস্যের নাম</th><th style="text-align:right;">নির্ধারিত</th><th style="text-align:right;">পরিশোধিত</th><th style="text-align:right;">বকেয়া</th></tr></thead><tbody>${rows}</tbody><tfoot><tr style="background:#f8fafc;font-weight:800;"><td colspan="2">সর্বমোট</td><td style="text-align:right;">${escapeHtml(formatMoney(mFixed))}</td><td style="text-align:right;color:#059669;">${escapeHtml(formatMoney(mPaid))}</td><td style="text-align:right;color:#e11d48;">${escapeHtml(formatMoney(mDue))}</td></tr></tfoot></table></div>`;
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
        return `<div class="pdf-block"><h3 class="pdf-sec-title" style="border-left-color:#e11d48;">🧾 ব্যয়ের খাতভিত্তিক বকেয়া (মোট: ${escapeHtml(formatMoney(eDue))})</h3><table class="pdf-table"><thead><tr style="background:#fff1f2;"><th>ক্রম</th><th>খাত</th><th>পাওনাদার</th><th>বিবরণ</th><th style="text-align:right;">বকেয়া</th></tr></thead><tbody>${rows}</tbody></table></div>`;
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
        const ac1N = (state.extras.acct1Name || '').trim();
        const ac1P = (state.extras.acct1Phone || '').trim();
        const ac2N = (state.extras.acct2Name || '').trim();
        const ac2P = (state.extras.acct2Phone || '').trim();
        const opsRow = (ac1N || ac2N) ? `
          <div style="margin-top:22px;padding-top:10px;border-top:1px dashed #cbd5e1;break-inside:avoid;">
            <div style="text-align:center;font-size:11.5px;font-weight:800;color:#047857;margin-bottom:24px;">হিসাব পরিচালনা ও সার্বিক বাস্তবায়নে</div>
            <div class="pdf-sig-grid" style="margin-top:0;padding-top:0;">
              <div class="pdf-sig-box">
                <div class="pdf-sig-line"></div>
                <div style="font-weight:700;">${escapeHtml(ac1N || '........................')}</div>
                ${ac1P ? `<div style="color:#475569;font-size:11px;">📞 ${escapeHtml(ac1P)}</div>` : ''}
              </div>
              <div class="pdf-sig-box">
                <div class="pdf-sig-line"></div>
                <div style="font-weight:700;">${escapeHtml(ac2N || '........................')}</div>
                ${ac2P ? `<div style="color:#475569;font-size:11px;">📞 ${escapeHtml(ac2P)}</div>` : ''}
              </div>
            </div>
          </div>` : '';
        return `<div class="pdf-sig-grid pdf-sig-grid-3">
          <div class="pdf-sig-box">
            <div class="pdf-sig-line"></div>
            <div style="font-weight:800;color:#064e3b;">কোষাধ্যক্ষ</div>
            <div style="margin-top:2px;font-weight:700;">${escapeHtml(cName || '........................')}</div>
            ${cPhone ? `<div style="color:#475569;font-size:11px;">📞 ${escapeHtml(cPhone)}</div>` : ''}
          </div>
          <div class="pdf-sig-seal">
            <img src="${RAYGARH_SEAL_DATA}" alt="সংঘের সীল">
          </div>
          <div class="pdf-sig-box">
            <div class="pdf-sig-line"></div>
            <div style="font-weight:800;color:#064e3b;">সহকারী কোষাধ্যক্ষ</div>
            <div style="margin-top:2px;font-weight:700;">${escapeHtml(aName || '........................')}</div>
            ${aPhone ? `<div style="color:#475569;font-size:11px;">📞 ${escapeHtml(aPhone)}</div>` : ''}
          </div>
        </div>${opsRow}`;
      })();

      const cNameCov = (state.extras.cashierName || '').trim();
      const cPhoneCov = (state.extras.cashierPhone || '').trim();
      const aNameCov = (state.extras.asstCashierName || '').trim();
      const aPhoneCov = (state.extras.asstCashierPhone || '').trim();
      const netIncCov = inc - getTotalUnsettledAdvance();

      const coverPageHtml = `
        <div class="pdf-cover-page">
          <div class="pdf-cover-outer-border">
          <div class="pdf-cover-frame">
            <img class="pdf-cover-watermark" src="${RAYGARH_LOGO_DATA}" alt="">
            <div class="pdf-cover-inner">
              <div class="pdf-cover-top">
                <div class="pdf-cover-logo-wrap">
                  <img src="${RAYGARH_LOGO_DATA}" alt="রায়গড় সনাতনী সংঘের প্রতীক">
                </div>
                <h1 class="pdf-cover-org">${escapeHtml(getSanghaName())}</h1>
                <div class="pdf-cover-est">স্থাপিতঃ বাংলা ১৪২৭ বঙ্গাব্দ ইংরেজি ২০২০ খ্রিস্টাব্দ • রায়গড়, ঢাকাদক্ষিণ, গোলাপগঞ্জ, সিলেট</div>
                <div class="pdf-cover-gold-line"></div>
                <div class="pdf-cover-evt">${escapeHtml(getEventTitle())}</div>
              </div>

              <div class="pdf-cover-mid">
                <div class="pdf-cover-snap-grid">
                  <div class="pdf-cover-snap-box" style="border:1.5px solid #a7f3d0;border-top:7px solid #059669;">
                    <div class="pdf-cover-snap-lbl">মোট আয়</div>
                    <div class="pdf-cover-snap-val" style="color:#059669;">${escapeHtml(formatMoney(netIncCov))}</div>
                  </div>
                  <div class="pdf-cover-snap-box" style="border:1.5px solid #fecdd3;border-top:7px solid #e11d48;">
                    <div class="pdf-cover-snap-lbl">মোট ব্যয়</div>
                    <div class="pdf-cover-snap-val" style="color:#e11d48;">${escapeHtml(formatMoney(exp))}</div>
                  </div>
                  <div class="pdf-cover-snap-box" style="border:1.5px solid #99f6e4;border-top:7px solid #0f766e;">
                    <div class="pdf-cover-snap-lbl">হাতে নগদ স্থিতি</div>
                    <div class="pdf-cover-snap-val" style="color:#0f766e;">${escapeHtml(formatMoney(cashBal))}</div>
                  </div>
                  <div class="pdf-cover-snap-box" style="border:1.5px solid #bae6fd;border-top:7px solid #0284c7;">
                    <div class="pdf-cover-snap-lbl">ব্যাংক ব্যালেন্স</div>
                    <div class="pdf-cover-snap-val" style="color:#0284c7;">${escapeHtml(formatMoney(bkBal))}</div>
                  </div>
                </div>
              </div>

              <div class="pdf-cover-bottom">
                <div class="pdf-cover-meta-row">
                  <div class="pdf-cover-meta">
                    <div><strong>কোষাধ্যক্ষ:</strong> ${escapeHtml(cNameCov || '........................')}${cPhoneCov ? ` (${escapeHtml(cPhoneCov)})` : ''}</div>
                    <div><strong>সহকারী কোষাধ্যক্ষ:</strong> ${escapeHtml(aNameCov || '........................')}${aPhoneCov ? ` (${escapeHtml(aPhoneCov)})` : ''}</div>
                    ${(() => {
                      const o1 = (state.extras.acct1Name || '').trim();
                      const o1p = (state.extras.acct1Phone || '').trim();
                      const o2 = (state.extras.acct2Name || '').trim();
                      const o2p = (state.extras.acct2Phone || '').trim();
                      const parts = [];
                      if (o1) parts.push(`${escapeHtml(o1)}${o1p ? ` (${escapeHtml(o1p)})` : ''}`);
                      if (o2) parts.push(`${escapeHtml(o2)}${o2p ? ` (${escapeHtml(o2p)})` : ''}`);
                      return parts.length ? `<div><strong>হিসাব পরিচালনায়:</strong> ${parts.join(', ')}</div>` : '';
                    })()}
                    <div><strong>প্রতিবেদনের তারিখ:</strong> ${escapeHtml(formatTodayBanner())}</div>
                  </div>
                  <div class="pdf-cover-seal-wrap">
                    <img src="${RAYGARH_SEAL_DATA}" alt="সংঘের সীল">
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
      `;

      const yoyPageHtml = (() => {
        const pInc = Math.max(0, Number(state.extras.prevIncome) || 0);
        const pExp = Math.max(0, Number(state.extras.prevExpense) || 0);
        if (!pInc && !pExp) return '';

        const pNet = pInc - pExp;
        const cInc = inc;
        const cExp = exp;
        const cNet = cInc - cExp;

        const incDiff = cInc - pInc;
        const expDiff = cExp - pExp;
        const netDiff = cNet - pNet;

        const pctText = (diff, base) => {
          if (base <= 0) return '';
          const p = (diff / base) * 100;
          const sign = p > 0 ? '+' : (p < 0 ? '−' : '');
          return ` (${sign}${toDigits(Math.abs(p).toFixed(1))}%)`;
        };
        const diffMoney = (diff) => {
          const sign = diff > 0 ? '+' : (diff < 0 ? '−' : '');
          return `${sign}${formatMoney(Math.abs(diff))}`;
        };
        const signedMoney = (v) => {
          const sign = v > 0 ? '+' : (v < 0 ? '−' : '');
          return `${sign}${formatMoney(Math.abs(v))}`;
        };
        const formatLakh = (v, withSign = false) => {
          const absL = (Math.abs(v) / 100000).toFixed(2);
          const sign = withSign ? (v > 0 ? '+' : (v < 0 ? '−' : '')) : (v < 0 ? '−' : '');
          return `${sign}${toDigits(absL)} লক্ষ`;
        };

        const ownInc = Math.max(0, cInc - bkWdr);
        const efTakenSum = (state.extras.emergencyFunds || []).reduce((s, f) => s + Math.max(0, Number(f.amount) || 0), 0);
        const totalFund = cashBal + bkBal;

        // SVG Bar Chart calculation
        const maxVal = Math.max(pInc, cInc, pExp, cExp, Math.max(0, pNet), Math.max(0, cNet), 100000);
        const stepLakhs = maxVal > 600000 ? 2 : (maxVal > 300000 ? 2 : 1);
        const topLakhs = Math.ceil((maxVal / 100000) / stepLakhs) * stepLakhs;
        const chartMax = topLakhs * 100000;
        const cH = 128; // chart plot height
        const cBaseY = 148;
        const barH = (v) => Math.max(2, Math.round((Math.max(0, v) / chartMax) * cH));

        const gridLines = [];
        for (let l = 0; l <= topLakhs; l += stepLakhs) {
          const y = cBaseY - Math.round(((l * 100000) / chartMax) * cH);
          const lbl = l === 0 ? '৳০' : `৳${toDigits(l)} লক্ষ`;
          gridLines.push(`<line x1="62" y1="${y}" x2="510" y2="${y}" stroke="${l === 0 ? '#cbd5e1' : '#e2e8f0'}" stroke-width="1"/>`);
          gridLines.push(`<text x="54" y="${y + 4}" text-anchor="end" font-size="10" fill="#64748b">${lbl}</text>`);
        }

        const groups = [
          { label: 'মোট আয়', x: 112, v1: pInc, v2: cInc, c2: '#047857', sign: false },
          { label: 'মোট ব্যয়', x: 256, v1: pExp, v2: cExp, c2: '#dc2626', sign: false },
          { label: 'নিট উদ্বৃত্ত', x: 400, v1: pNet, v2: cNet, c2: '#047857', sign: true }
        ];
        const barsSvg = groups.map((g) => {
          const h1 = barH(g.v1);
          const h2 = barH(g.v2);
          const y1 = cBaseY - h1;
          const y2 = cBaseY - h2;
          return `
            <rect x="${g.x}" y="${y1}" width="38" height="${h1}" rx="2" fill="#8d99ae"/>
            <text x="${g.x + 19}" y="${y1 - 5}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">${formatLakh(g.v1, g.sign)}</text>
            <rect x="${g.x + 42}" y="${y2}" width="38" height="${h2}" rx="2" fill="${g.c2}"/>
            <text x="${g.x + 61}" y="${y2 - 5}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${g.c2}">${formatLakh(g.v2, g.sign)}</text>
            <text x="${g.x + 40}" y="${cBaseY + 16}" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">${g.label}</text>
          `;
        }).join('');

        const incCatRows = incGroups.map(([cat, items]) => {
          const sum = items.reduce((s, it) => s + (Number(it.amount) || 0), 0);
          return `<tr><td>${escapeHtml(cat)}</td><td style="text-align:right;font-weight:700;">${escapeHtml(formatMoney(sum))}</td></tr>`;
        }).join('');
        const expCatRows = expGroups.map(([cat, items]) => {
          const sum = items.reduce((s, it) => s + (Number(it.amount) || 0), 0);
          return `<tr><td>${escapeHtml(cat)}</td><td style="text-align:right;font-weight:700;">${escapeHtml(formatMoney(sum))}</td></tr>`;
        }).join('');

        const incWord = incDiff >= 0 ? 'বৃদ্ধি' : 'হ্রাস';
        const expWord = expDiff >= 0 ? 'বৃদ্ধি' : 'হ্রাস';
        const incDirText = incDiff >= 0 ? 'বেড়েছে' : 'কম';
        const expDirText = expDiff >= 0 ? 'বেড়েছে' : 'কমেছে';
        const efNotePart = efTakenSum > 0
          ? ` ইমারজেন্সি ফান্ড বাবদ সাময়িক লেনদেন (${formatMoney(efTakenSum)} গ্রহণ ও নগদ ফেরত) আয়-ব্যয়ের বাইরে রাখা হয়েছে।`
          : '';

        return `
          <div class="pdf-yoy-page">
            <div class="pdf-yoy-head">
              <div class="pdf-yoy-brand">
                <img src="${RAYGARH_LOGO_DATA}" alt="রায়গড় সনাতনী সংঘ">
                <div>
                  <div class="pdf-yoy-org">${escapeHtml(getSanghaName())}</div>
                  <div class="pdf-yoy-sub">রায়গড়, ঢাকাদক্ষিণ, গোলাপগঞ্জ, সিলেট • কীর্তন ২০২৫ বনাম ২০২৬</div>
                </div>
              </div>
              <div class="pdf-yoy-meta">
                <div class="pdf-yoy-doc-title">তুলনামূলক আয়-ব্যয় প্রতিবেদন</div>
                <div class="pdf-yoy-date">তারিখ: ${escapeHtml(formatTodayBanner())}</div>
              </div>
            </div>

            <div class="pdf-yoy-sec-title">গত বছর (২০২৫) বনাম এ বছর (২০২৬) তুলনামূলক আয়-ব্যয়</div>
            <table class="pdf-yoy-table">
              <thead>
                <tr>
                  <th>বিবরণ</th>
                  <th style="text-align:right;">২০২৫ (গত বছর)</th>
                  <th style="text-align:right;">২০২৬ (চলতি বছর)</th>
                  <th style="text-align:right;">পার্থক্য (শতাংশ)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="font-weight:700;">মোট আয়${bkWdr > 0 ? ' (ব্যাংক উত্তোলনসহ)' : ''}</td>
                  <td style="text-align:right;">${escapeHtml(formatMoney(pInc))}</td>
                  <td style="text-align:right;font-weight:700;">${escapeHtml(formatMoney(cInc))}</td>
                  <td style="text-align:right;font-weight:800;color:${incDiff >= 0 ? '#047857' : '#dc2626'};">${escapeHtml(diffMoney(incDiff))}${escapeHtml(pctText(incDiff, pInc))}</td>
                </tr>
                <tr>
                  <td style="font-weight:700;">মোট ব্যয়${efTakenSum > 0 ? ' (ফান্ড ফেরত বাদে)' : ''}</td>
                  <td style="text-align:right;">${escapeHtml(formatMoney(pExp))}</td>
                  <td style="text-align:right;font-weight:700;">${escapeHtml(formatMoney(cExp))}</td>
                  <td style="text-align:right;font-weight:800;color:${expDiff <= 0 ? '#047857' : '#d97706'};">${escapeHtml(diffMoney(expDiff))}${escapeHtml(pctText(expDiff, pExp))}</td>
                </tr>
                <tr class="pdf-yoy-net-row">
                  <td style="font-weight:800;">নিট উদ্বৃত্ত</td>
                  <td style="text-align:right;font-weight:800;color:${pNet >= 0 ? '#047857' : '#dc2626'};">${escapeHtml(signedMoney(pNet))}</td>
                  <td style="text-align:right;font-weight:800;color:${cNet >= 0 ? '#047857' : '#dc2626'};">${escapeHtml(signedMoney(cNet))}</td>
                  <td style="text-align:right;font-weight:800;color:${netDiff >= 0 ? '#047857' : '#dc2626'};">${escapeHtml(diffMoney(netDiff))}</td>
                </tr>
              </tbody>
            </table>

            <div class="pdf-yoy-note">
              * নোট:${bkWdr > 0 ? ` ব্যাংক উত্তোলন (${escapeHtml(formatMoney(bkWdr))}) বাদ দিলে ২০২৬ সালের নিজস্ব সংগৃহীত আয় <strong>${escapeHtml(formatMoney(ownInc))}</strong>।` : ''}${escapeHtml(efNotePart)}
            </div>

            <div class="pdf-yoy-chart-box">
              <svg viewBox="0 0 540 198" style="width:100%;max-width:560px;height:auto;display:block;margin:0 auto;">
                ${gridLines.join('')}
                ${barsSvg}
                <g transform="translate(115, 182)">
                  <rect x="0" y="0" width="10" height="10" rx="2" fill="#8d99ae"/>
                  <text x="15" y="9" font-size="10" fill="#475569">২০২৫ (গত বছর)</text>
                  <rect x="118" y="0" width="10" height="10" rx="2" fill="#047857"/>
                  <text x="133" y="9" font-size="10" fill="#475569">২০২৬ আয় / উদ্বৃত্ত</text>
                  <rect x="242" y="0" width="10" height="10" rx="2" fill="#dc2626"/>
                  <text x="257" y="9" font-size="10" fill="#475569">২০২৬ ব্যয়</text>
                </g>
              </svg>
            </div>

            <div class="pdf-yoy-cats-grid">
              <div>
                <div class="pdf-yoy-cat-title">২০২৬ সালের আয়ের খাতসমূহ</div>
                <table class="pdf-yoy-cat-table">
                  <thead><tr><th>আয়ের খাত</th><th style="text-align:right;">টাকা</th></tr></thead>
                  <tbody>${incCatRows}</tbody>
                  <tfoot><tr><td>মোট আয়</td><td style="text-align:right;">${escapeHtml(formatMoney(cInc))}</td></tr></tfoot>
                </table>
              </div>
              <div>
                <div class="pdf-yoy-cat-title">২০২৬ সালের ব্যয়ের খাতসমূহ</div>
                <table class="pdf-yoy-cat-table">
                  <thead><tr><th>ব্যয়ের খাত</th><th style="text-align:right;">টাকা</th></tr></thead>
                  <tbody>${expCatRows}</tbody>
                  <tfoot><tr><td>মোট ব্যয়</td><td style="text-align:right;">${escapeHtml(formatMoney(cExp))}</td></tr></tfoot>
                </table>
              </div>
            </div>

            <div class="pdf-yoy-remarks">
              <div class="pdf-yoy-remarks-title">তুলনামূলক পর্যালোচনা ও মন্তব্য</div>
              <ol>
                <li><strong>আয় ${incWord}:</strong> ২০২৫ সালের মোট আয় (${escapeHtml(formatMoney(pInc))})-এর তুলনায় এ বছর${bkWdr > 0 ? ' ব্যাংক উত্তোলনসহ' : ''} মোট আয় (${escapeHtml(formatMoney(cInc))}) ${escapeHtml(formatMoney(Math.abs(incDiff)))}${escapeHtml(pctText(Math.abs(incDiff), pInc).replace(/[+−]/g, ''))} ${incDirText}।</li>
                <li><strong>ব্যয় ${expWord}:</strong> গত বছরের ব্যয় (${escapeHtml(formatMoney(pExp))})-এর তুলনায় এ বছর মোট ব্যয় (${escapeHtml(formatMoney(cExp))}) ${escapeHtml(formatMoney(Math.abs(expDiff)))}${escapeHtml(pctText(Math.abs(expDiff), pExp).replace(/[+−]/g, ''))} ${expDirText}।</li>
                <li><strong>উদ্বৃত্ত ও তহবিলের অবস্থা:</strong> এ বছর নিট উদ্বৃত্ত <strong>${escapeHtml(signedMoney(cNet))}</strong>। ব্যাংক স্থিতি <strong>${escapeHtml(formatMoney(bkBal))}</strong>—নগদ ও ব্যাংক মিলিয়ে সংঘের মোট তহবিল <strong>${escapeHtml(formatMoney(totalFund))}</strong>।</li>
                <li><strong>আগামী বছরের পরামর্শ:</strong> ব্যয় নিয়ন্ত্রণের জন্য অনুষ্ঠানের আগেই খাতভিত্তিক বাজেট নির্ধারণ এবং প্রণামী সংগ্রহ কার্যক্রম আরও জোরদার করা উচিত।</li>
              </ol>
            </div>
          </div>
        `;
      })();

      return `
        ${coverPageHtml}
        ${yoyPageHtml}
        <div class="pdf-letterhead">
          <div class="pdf-org-badge">চূড়ান্ত আর্থিক প্রতিবেদন</div>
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
      return `<!DOCTYPE html><html lang="bn"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(getSanghaName())} — ${escapeHtml(getEventTitle())}</title><style>@page{size:A4;margin:12mm 12mm 16mm 12mm;@bottom-center{content:"পৃষ্ঠা " counter(page) " / " counter(pages);font-family:"Noto Sans Bengali","Hind Siliguri",system-ui,sans-serif;font-size:10px;font-weight:700;color:#475569;padding-top:4px;}}@page :first{margin:10mm;@bottom-center{content:none;}}body{font-family:"Noto Sans Bengali","Hind Siliguri",system-ui,sans-serif;max-width:820px;margin:0 auto;padding:18px;color:#0f172a;background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact;}.pdf-letterhead{text-align:center;border-bottom:3px double #047857;padding-bottom:12px;margin-bottom:16px;}.pdf-org-badge{display:inline-block;font-size:11px;font-weight:800;letter-spacing:.4px;color:#047857;background:#ecfdf5;border:1px solid #a7f3d0;padding:2px 10px;border-radius:999px;margin-bottom:6px;}.pdf-letterhead h1{margin:0;font-size:21px;color:#064e3b;}.pdf-evt-sub{font-size:14px;font-weight:700;color:#1e293b;margin-top:3px;}.pdf-date-line{font-size:12px;color:#475569;margin-top:4px;}.pdf-kpi-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:16px;}.pdf-kpi{border:1px solid #cbd5e1;border-radius:8px;padding:8px 10px;background:#ffffff;}.pdf-kpi-lbl{font-size:11.5px;font-weight:700;color:#475569;}.pdf-kpi-val{font-size:15.5px;font-weight:800;margin-top:2px;}.pdf-sec-title{font-size:14px;font-weight:800;color:#0f172a;border-left:4px solid #047857;padding-left:8px;margin:16px 0 8px;}.pdf-cat-box{margin-bottom:8px;break-inside:auto;page-break-inside:auto;}.pdf-cat-head{font-weight:800;font-size:12.5px;padding:6px 10px;border-radius:6px;display:flex;justify-content:space-between;margin-bottom:3px;}.pdf-block{margin-bottom:10px;break-inside:auto;page-break-inside:auto;}.pdf-table{width:100%;border-collapse:collapse;font-size:12px;}.pdf-table th,.pdf-table td{padding:5px 8px;border-bottom:1px solid #e2e8f0;text-align:left;}.pdf-table tbody tr:nth-child(even){background:#f8fafc;}.pdf-sig-grid{display:grid;grid-template-columns:1fr 1fr;gap:36px;margin-top:32px;padding-top:10px;break-inside:avoid;font-size:12px;}.pdf-sig-box{text-align:center;}.pdf-sig-line{border-top:1px solid #64748b;width:72%;margin:0 auto 6px;}.no-print{text-align:center;margin-bottom:14px;}.btn{background:#047857;color:#fff;border:none;padding:10px 18px;border-radius:8px;font-weight:700;font-size:14px;cursor:pointer;}.pdf-yoy-page{page-break-before:always;break-before:page;page-break-after:always;break-after:page;padding:4px 0;}.pdf-yoy-head{display:flex;justify-content:space-between;align-items:center;border-bottom:2.5px solid #047857;padding-bottom:8px;margin-bottom:14px;}.pdf-yoy-brand{display:flex;align-items:center;gap:10px;}.pdf-yoy-brand img{width:46px;height:46px;object-fit:contain;}.pdf-yoy-org{font-size:20px;font-weight:800;color:#064e3b;line-height:1.15;}.pdf-yoy-sub{font-size:11.5px;color:#334155;margin-top:2px;}.pdf-yoy-meta{text-align:right;}.pdf-yoy-doc-title{font-size:13.5px;font-weight:800;color:#047857;}.pdf-yoy-date{font-size:11px;color:#475569;margin-top:2px;}.pdf-yoy-sec-title{font-size:14px;font-weight:800;color:#047857;border-bottom:1.5px solid #047857;padding-bottom:4px;margin-bottom:8px;}.pdf-yoy-table{width:100%;border-collapse:collapse;font-size:12px;margin-bottom:6px;}.pdf-yoy-table thead th{background:#047857;color:#fff;padding:6px 10px;text-align:left;font-weight:700;}.pdf-yoy-table tbody td{padding:6px 10px;border-bottom:1px solid #cbd5e1;}.pdf-yoy-net-row td{background:#ecfdf5;border-top:1.5px solid #047857;border-bottom:1.5px solid #047857;}.pdf-yoy-note{font-size:10.5px;color:#334155;line-height:1.45;margin:6px 0 12px;}.pdf-yoy-chart-box{border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc;padding:10px 8px 6px;margin-bottom:14px;break-inside:avoid;}.pdf-yoy-cats-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px;break-inside:avoid;}.pdf-yoy-cat-title{font-size:12.5px;font-weight:800;color:#0f172a;margin-bottom:4px;}.pdf-yoy-cat-table{width:100%;border-collapse:collapse;font-size:11px;}.pdf-yoy-cat-table thead th{background:#047857;color:#fff;padding:5px 8px;text-align:left;}.pdf-yoy-cat-table tbody td{padding:4.5px 8px;border-bottom:1px solid #e2e8f0;}.pdf-yoy-cat-table tbody tr:nth-child(even){background:#f8fafc;}.pdf-yoy-cat-table tfoot td{background:#ecfdf5;font-weight:800;padding:5px 8px;border-top:1.5px solid #047857;}.pdf-yoy-remarks{background:#fffbeb;border-left:4px solid #d97706;border-radius:6px;padding:10px 14px;font-size:11px;line-height:1.55;break-inside:avoid;}.pdf-yoy-remarks-title{font-size:12.5px;font-weight:800;color:#b45309;margin-bottom:4px;}.pdf-yoy-remarks ol{margin:0;padding-left:18px;}.pdf-yoy-remarks li{margin-bottom:3px;}.pdf-cover-page{page-break-after:always;break-after:page;min-height:262mm;display:flex;align-items:stretch;justify-content:center;padding:6mm 0;box-sizing:border-box;}.pdf-cover-frame{width:100%;border:3px double #047857;border-radius:14px;padding:28px 26px;display:flex;flex-direction:column;justify-content:space-between;text-align:center;background:linear-gradient(180deg,#f0fdf4 0%,#ffffff 32%,#ffffff 72%,#fffbeb 100%);box-sizing:border-box;}.pdf-cover-emblem{width:76px;height:76px;margin:10px auto 16px;border-radius:50%;background:#ffffff;border:2px solid #d97706;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(4,120,87,0.12);}.pdf-cover-badge{display:inline-block;font-size:12px;font-weight:800;letter-spacing:.6px;color:#065f46;background:#d1fae5;border:1px solid #6ee7b7;padding:5px 16px;border-radius:999px;margin-bottom:18px;}.pdf-cover-org{margin:0;font-size:28px;line-height:1.35;color:#064e3b;font-weight:900;}.pdf-cover-gold-line{width:96px;height:4px;background:linear-gradient(90deg,#d97706,#fbbf24,#d97706);border-radius:999px;margin:16px auto;}.pdf-cover-evt{font-size:18px;font-weight:700;color:#1e293b;margin-top:6px;}.pdf-cover-mid{margin:24px 0;}.pdf-cover-snap-title{font-size:12.5px;font-weight:800;color:#475569;margin-bottom:12px;letter-spacing:.3px;}.pdf-cover-snap-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:480px;margin:0 auto;}.pdf-cover-snap-box{background:#ffffff;border:1px solid #cbd5e1;border-radius:10px;padding:12px 14px;box-shadow:0 2px 6px rgba(15,23,42,0.04);}.pdf-cover-snap-lbl{font-size:12px;font-weight:700;color:#64748b;}.pdf-cover-snap-val{font-size:18px;font-weight:900;margin-top:4px;}.pdf-cover-meta{background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px 18px;font-size:13px;color:#1e293b;line-height:1.8;max-width:480px;margin:0 auto 14px;}.pdf-cover-foot{font-size:11.5px;font-weight:700;color:#047857;letter-spacing:.4px;padding-top:10px;border-top:1px solid #cbd5e1;max-width:260px;margin:0 auto;}.pdf-cover-frame{position:relative;overflow:hidden;}.pdf-cover-watermark{position:absolute;top:52%;left:50%;transform:translate(-50%,-50%);width:330px;opacity:0.055;pointer-events:none;z-index:0;}.pdf-cover-inner{position:relative;z-index:1;display:flex;flex-direction:column;justify-content:space-between;height:100%;flex:1;}.pdf-cover-logo-wrap{width:136px;height:136px;margin:4px auto 14px;display:flex;align-items:center;justify-content:center;}.pdf-cover-logo-wrap img{max-width:136px;max-height:136px;object-fit:contain;}.pdf-cover-est{font-size:12.5px;font-weight:700;color:#475569;margin-top:8px;line-height:1.5;}.pdf-cover-meta-row{display:flex;align-items:center;justify-content:space-between;gap:18px;background:rgba(248,250,252,0.95);border:1.5px solid #e2e8f0;border-radius:12px;padding:14px 20px;max-width:540px;margin:0 auto;text-align:left;}.pdf-cover-meta{background:transparent!important;border:none!important;padding:0!important;margin:0!important;max-width:none!important;font-size:13px;line-height:1.9;}.pdf-cover-seal-wrap{flex-shrink:0;}.pdf-cover-seal-wrap img{width:102px;height:102px;object-fit:contain;opacity:0.92;display:block;}.pdf-sig-grid-3{grid-template-columns:1fr auto 1fr!important;align-items:end;gap:18px!important;}.pdf-sig-seal{text-align:center;}.pdf-sig-seal img{width:92px;height:92px;object-fit:contain;opacity:0.88;display:block;margin:0 auto;}.pdf-cover-outer-border{width:100%;border:3.5px solid #047857;border-radius:18px;padding:5px;box-sizing:border-box;display:flex;align-items:stretch;}.pdf-cover-frame{border:2.2px solid #d97706!important;border-radius:13px!important;padding:34px 32px 26px!important;background:linear-gradient(180deg,#f0fdf4 0%,#ffffff 30%,#ffffff 72%,#fefce8 100%)!important;}.pdf-cover-logo-wrap{width:152px!important;height:152px!important;margin:4px auto 18px!important;}.pdf-cover-logo-wrap img{max-width:152px!important;max-height:152px!important;}.pdf-cover-org{font-size:34px!important;font-weight:900!important;letter-spacing:-0.2px;color:#064e3b!important;}.pdf-cover-est{font-size:13px!important;color:#334155!important;margin-top:8px!important;}.pdf-cover-gold-line{width:92px!important;height:3.5px!important;margin:16px auto!important;background:#d97706!important;}.pdf-cover-evt{font-size:21px!important;font-weight:800!important;color:#1e293b!important;}.pdf-cover-watermark{width:350px!important;top:54%!important;opacity:0.06!important;}.pdf-cover-snap-grid{gap:14px!important;max-width:560px!important;}.pdf-cover-snap-box{border-radius:12px!important;padding:18px 16px!important;box-shadow:0 3px 10px rgba(15,23,42,0.06)!important;}.pdf-cover-snap-lbl{font-size:13.5px!important;font-weight:800!important;color:#334155!important;}.pdf-cover-snap-val{font-size:23px!important;font-weight:900!important;margin-top:6px!important;}.pdf-cover-meta-row{max-width:560px!important;border:1.5px solid #cbd5e1!important;background:rgba(248,250,252,0.92)!important;border-radius:12px!important;padding:16px 22px!important;}.pdf-cover-meta{font-size:14.5px!important;line-height:1.95!important;}.pdf-cover-seal-wrap img{width:108px!important;height:108px!important;opacity:0.95!important;}.pdf-sec-title{break-after:avoid;page-break-after:avoid;}.pdf-cat-head{break-after:avoid;page-break-after:avoid;break-inside:avoid;}.pdf-table{break-inside:auto;font-size:11.5px;}.pdf-table thead{display:table-header-group;}.pdf-table tr{break-inside:avoid;page-break-inside:avoid;}.pdf-table th,.pdf-table td{padding:4px 7px!important;}@media print{.no-print{display:none!important;}body{padding:0;max-width:none;}.pdf-cover-page{height:264mm!important;min-height:0!important;max-height:264mm!important;padding:0!important;margin:0!important;overflow:hidden!important;page-break-after:always;break-after:page;}.pdf-cover-outer-border{height:100%!important;}}</style></head><body><div class="no-print"><button class="btn" onclick="window.print()">🖨️ PDF সেভ / প্রিন্ট করুন</button></div>${inner}</body></html>`;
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
