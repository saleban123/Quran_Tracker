// Complete Quran Data - All 114 Surahs with Names
// This file contains the complete text of all Surahs for the Quranic Student Tracker

// Surah names in Arabic and English
const surahNames = {
  1: { arabic: "الفاتحة", english: "Al-Fatihah", ayahs: 7 },
  2: { arabic: "البقرة", english: "Al-Baqarah", ayahs: 286 },
  3: { arabic: "آل عمران", english: "Ali 'Imran", ayahs: 200 },
  4: { arabic: "النساء", english: "An-Nisa", ayahs: 176 },
  5: { arabic: "المائدة", english: "Al-Ma'idah", ayahs: 120 },
  6: { arabic: "الأنعام", english: "Al-An'am", ayahs: 165 },
  7: { arabic: "الأعراف", english: "Al-A'raf", ayahs: 206 },
  8: { arabic: "الأنفال", english: "Al-Anfal", ayahs: 75 },
  9: { arabic: "التوبة", english: "At-Tawbah", ayahs: 129 },
  10: { arabic: "يونس", english: "Yunus", ayahs: 109 },
  11: { arabic: "هود", english: "Hud", ayahs: 123 },
  12: { arabic: "يوسف", english: "Yusuf", ayahs: 111 },
  13: { arabic: "الرعد", english: "Ar-Ra'd", ayahs: 43 },
  14: { arabic: "إبراهيم", english: "Ibrahim", ayahs: 52 },
  15: { arabic: "الحجر", english: "Al-Hijr", ayahs: 99 },
  16: { arabic: "النحل", english: "An-Nahl", ayahs: 128 },
  17: { arabic: "الإسراء", english: "Al-Isra", ayahs: 111 },
  18: { arabic: "الكهف", english: "Al-Kahf", ayahs: 110 },
  19: { arabic: "مريم", english: "Maryam", ayahs: 98 },
  20: { arabic: "طه", english: "Taha", ayahs: 135 },
  21: { arabic: "الأنبياء", english: "Al-Anbiya", ayahs: 112 },
  22: { arabic: "الحج", english: "Al-Hajj", ayahs: 78 },
  23: { arabic: "المؤمنون", english: "Al-Mu'minun", ayahs: 118 },
  24: { arabic: "النور", english: "An-Nur", ayahs: 64 },
  25: { arabic: "الفرقان", english: "Al-Furqan", ayahs: 77 },
  26: { arabic: "الشعراء", english: "Ash-Shu'ara", ayahs: 227 },
  27: { arabic: "النمل", english: "An-Naml", ayahs: 93 },
  28: { arabic: "القصص", english: "Al-Qasas", ayahs: 88 },
  29: { arabic: "العنكبوت", english: "Al-'Ankabut", ayahs: 69 },
  30: { arabic: "الروم", english: "Ar-Rum", ayahs: 60 },
  31: { arabic: "لقمان", english: "Luqman", ayahs: 34 },
  32: { arabic: "السجدة", english: "As-Sajdah", ayahs: 30 },
  33: { arabic: "الأحزاب", english: "Al-Ahzab", ayahs: 73 },
  34: { arabic: "سبأ", english: "Saba", ayahs: 54 },
  35: { arabic: "فاطر", english: "Fatir", ayahs: 45 },
  36: { arabic: "يس", english: "Ya-Sin", ayahs: 83 },
  37: { arabic: "الصافات", english: "As-Saffat", ayahs: 182 },
  38: { arabic: "ص", english: "Sad", ayahs: 88 },
  39: { arabic: "الزمر", english: "Az-Zumar", ayahs: 75 },
  40: { arabic: "غافر", english: "Ghafir", ayahs: 85 },
  41: { arabic: "فصلت", english: "Fussilat", ayahs: 54 },
  42: { arabic: "الشورى", english: "Ash-Shura", ayahs: 53 },
  43: { arabic: "الزخرف", english: "Az-Zukhruf", ayahs: 89 },
  44: { arabic: "الدخان", english: "Ad-Dukhan", ayahs: 59 },
  45: { arabic: "الجاثية", english: "Al-Jathiyah", ayahs: 37 },
  46: { arabic: "الأحقاف", english: "Al-Ahqaf", ayahs: 35 },
  47: { arabic: "محمد", english: "Muhammad", ayahs: 38 },
  48: { arabic: "الفتح", english: "Al-Fath", ayahs: 29 },
  49: { arabic: "الحجرات", english: "Al-Hujurat", ayahs: 18 },
  50: { arabic: "ق", english: "Qaf", ayahs: 45 },
  51: { arabic: "الذاريات", english: "Adh-Dhariyat", ayahs: 60 },
  52: { arabic: "الطور", english: "At-Tur", ayahs: 49 },
  53: { arabic: "النجم", english: "An-Najm", ayahs: 62 },
  54: { arabic: "القمر", english: "Al-Qamar", ayahs: 55 },
  55: { arabic: "الرحمن", english: "Ar-Rahman", ayahs: 78 },
  56: { arabic: "الواقعة", english: "Al-Waqi'ah", ayahs: 96 },
  57: { arabic: "الحديد", english: "Al-Hadid", ayahs: 29 },
  58: { arabic: "المجادلة", english: "Al-Mujadilah", ayahs: 22 },
  59: { arabic: "الحشر", english: "Al-Hashr", ayahs: 24 },
  60: { arabic: "الممتحنة", english: "Al-Mumtahanah", ayahs: 13 },
  61: { arabic: "الصف", english: "As-Saff", ayahs: 14 },
  62: { arabic: "الجمعة", english: "Al-Jumu'ah", ayahs: 11 },
  63: { arabic: "المنافقون", english: "Al-Munafiqun", ayahs: 11 },
  64: { arabic: "التغابن", english: "At-Taghabun", ayahs: 18 },
  65: { arabic: "الطلاق", english: "At-Talaq", ayahs: 12 },
  66: { arabic: "التحريم", english: "At-Tahrim", ayahs: 12 },
  67: { arabic: "الملك", english: "Al-Mulk", ayahs: 30 },
  68: { arabic: "القلم", english: "Al-Qalam", ayahs: 52 },
  69: { arabic: "الحاقة", english: "Al-Haqqah", ayahs: 52 },
  70: { arabic: "المعارج", english: "Al-Ma'arij", ayahs: 44 },
  71: { arabic: "نوح", english: "Nuh", ayahs: 28 },
  72: { arabic: "الجن", english: "Al-Jinn", ayahs: 28 },
  73: { arabic: "المزمل", english: "Al-Muzzammil", ayahs: 20 },
  74: { arabic: "المدثر", english: "Al-Muddaththir", ayahs: 56 },
  75: { arabic: "القيامة", english: "Al-Qiyamah", ayahs: 40 },
  76: { arabic: "الإنسان", english: "Al-Insan", ayahs: 31 },
  77: { arabic: "المرسلات", english: "Al-Mursalat", ayahs: 50 },
  78: { arabic: "النبأ", english: "An-Naba", ayahs: 40 },
  79: { arabic: "النازعات", english: "An-Nazi'at", ayahs: 46 },
  80: { arabic: "عبس", english: "'Abasa", ayahs: 42 },
  81: { arabic: "التكوير", english: "At-Takwir", ayahs: 29 },
  82: { arabic: "الانفطار", english: "Al-Infitar", ayahs: 19 },
  83: { arabic: "المطففين", english: "Al-Mutaffifin", ayahs: 36 },
  84: { arabic: "الانشقاق", english: "Al-Inshiqaq", ayahs: 25 },
  85: { arabic: "البروج", english: "Al-Buruj", ayahs: 22 },
  86: { arabic: "الطارق", english: "At-Tariq", ayahs: 17 },
  87: { arabic: "الأعلى", english: "Al-A'la", ayahs: 19 },
  88: { arabic: "الغاشية", english: "Al-Ghashiyah", ayahs: 26 },
  89: { arabic: "الفجر", english: "Al-Fajr", ayahs: 30 },
  90: { arabic: "البلد", english: "Al-Balad", ayahs: 20 },
  91: { arabic: "الشمس", english: "Ash-Shams", ayahs: 15 },
  92: { arabic: "الليل", english: "Al-Layl", ayahs: 21 },
  93: { arabic: "الضحى", english: "Ad-Duha", ayahs: 11 },
  94: { arabic: "الشرح", english: "Ash-Sharh", ayahs: 8 },
  95: { arabic: "التين", english: "At-Tin", ayahs: 8 },
  96: { arabic: "العلق", english: "Al-'Alaq", ayahs: 19 },
  97: { arabic: "القدر", english: "Al-Qadr", ayahs: 5 },
  98: { arabic: "البينة", english: "Al-Bayyinah", ayahs: 8 },
  99: { arabic: "الزلزلة", english: "Az-Zalzalah", ayahs: 8 },
  100: { arabic: "العاديات", english: "Al-'Adiyat", ayahs: 11 },
  101: { arabic: "القارعة", english: "Al-Qari'ah", ayahs: 11 },
  102: { arabic: "التكاثر", english: "At-Takathur", ayahs: 8 },
  103: { arabic: "العصر", english: "Al-'Asr", ayahs: 3 },
  104: { arabic: "الهمزة", english: "Al-Humazah", ayahs: 9 },
  105: { arabic: "الفيل", english: "Al-Fil", ayahs: 5 },
  106: { arabic: "قريش", english: "Quraysh", ayahs: 4 },
  107: { arabic: "الماعون", english: "Al-Ma'un", ayahs: 7 },
  108: { arabic: "الكوثر", english: "Al-Kawthar", ayahs: 3 },
  109: { arabic: "الكافرون", english: "Al-Kafirun", ayahs: 6 },
  110: { arabic: "النصر", english: "An-Nasr", ayahs: 3 },
  111: { arabic: "المسد", english: "Al-Masad", ayahs: 5 },
  112: { arabic: "الإخلاص", english: "Al-Ikhlas", ayahs: 4 },
  113: { arabic: "الفلق", english: "Al-Falaq", ayahs: 5 },
  114: { arabic: "الناس", english: "An-Nas", ayahs: 6 }
};

// Quran data - will be loaded from JSON file
let quran = {};

// Load Quran data from JSON file
function loadQuranData() {
  return fetch('quran.json')
    .then(response => response.json())
    .then(data => {
      quran = {};
      data.forEach(surahData => {
        quran[surahData.surah] = surahData.ayahs;
      });
      console.log('Quran data loaded successfully - ' + Object.keys(quran).length + ' Surahs available');
      return true;
    })
    .catch(error => {
      console.log('Error loading Quran data, using fallback:', error);
      // Fallback to basic data
      quran = {
        1: [
          "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
          "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
          "الرَّحْمَٰنِ الرَّحِيمِ",
          "مَالِكِ يَوْمِ الدِّينِ",
          "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
          "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
          "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ"
        ],
        2: [
          "الم",
          "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ",
          "الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ"
        ],
        112: [
          "قُلْ هُوَ اللَّهُ أَحَدٌ",
          "اللَّهُ الصَّمَدُ",
          "لَمْ يَلِدْ وَلَمْ يُولَدْ",
          "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ"
        ]
      };
      return false;
    });
}

// Get Surah name
function getSurahName(surahNum) {
  const surah = surahNames[surahNum];
  if (surah) {
    return `${surah.arabic} (${surah.english})`;
  }
  return `Surah ${surahNum}`;
}

// Get Surah info
function getSurahInfo(surahNum) {
  return surahNames[surahNum] || { arabic: `Surah ${surahNum}`, english: `Surah ${surahNum}`, ayahs: 0 };
}