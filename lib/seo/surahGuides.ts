export interface TajweedMistakeItem {
  title: string;
  ayah: string;
  arabicExample: string;
  mistake: string;
  correction: string;
}

export interface SurahSeoGuide {
  slug: string;
  surahId: string;
  surahNumber: number;
  englishName: string;
  arabicName: string;
  totalAyat: number;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  summary: string;
  keyTajweedRules: { name: string; rule: string; example: string }[];
  commonMistakes: TajweedMistakeItem[];
  faqs: { q: string; a: string }[];
}

export const SURAH_TAJWEED_GUIDES: SurahSeoGuide[] = [
  {
    slug: "al-fatiha",
    surahId: "1",
    surahNumber: 1,
    englishName: "Al-Fatiha",
    arabicName: "الفاتحة",
    totalAyat: 7,
    seoTitle: "Common Tajweed Mistakes in Surah Al-Fatiha (and How to Fix Them)",
    seoDescription:
      "Avoid the most common Tajweed mistakes in Surah Al-Fatiha—including Madd Lazim in Wala al-Dallin, heavy vs. light letters, and Shaddah on Iyyaka. Practice aloud with instant AI feedback.",
    keywords: [
      "common tajweed mistakes in surah al fatiha",
      "surah al fatiha tajweed rules",
      "how to recite surah fatiha correctly",
      "wala al dallin madd",
    ],
    summary:
      "Surah Al-Fatiha is recited in every unit of Salah, making accurate pronunciation and Tajweed essential. Most errors happen on elongated vowels (Madd), doubled letters (Shaddah), and heavy letters.",
    keyTajweedRules: [
      {
        name: "Madd Lazim Kalimi Muthaqqal",
        rule: "Stretch for 6 counts before a letter with Shaddah.",
        example: "وَلَا الضَّالِّينَ",
      },
      {
        name: "Shaddah (Doubled Letter)",
        rule: "Hold and emphasize the doubled letter clearly without bouncing.",
        example: "إِيَّاكَ نَعْبُدُ",
      },
      {
        name: "Tafkheem (Heavy Letters)",
        rule: "Keep ص، ض، ط، ظ، ق، غ، خ full-mouthed even when followed by a Kasrah.",
        example: "الصِّرَاطَ الْمُسْتَقِيمَ",
      },
    ],
    commonMistakes: [
      {
        title: "Dropping the Shaddah in Iyyaka",
        ayah: "Ayah 5",
        arabicExample: "إِيَّاكَ نَعْبُدُ",
        mistake: "Saying 'Iyaka' quickly without doubling the ي, which changes the meaning.",
        correction: "Press firmly on the ي for two beats before releasing into the Alif.",
      },
      {
        title: "Shortening Madd Lazim in Al-Dallin",
        ayah: "Ayah 7",
        arabicExample: "وَلَا الضَّالِّينَ",
        mistake: "Stretching الضَّا for only 2 counts instead of 6, or skipping the Shaddah on ل.",
        correction: "Hold the Alif for 6 full counts, then press cleanly onto the doubled ل.",
      },
      {
        title: "Turning ص into س in Al-Sirat",
        ayah: "Ayah 6",
        arabicExample: "اهْدِنَا الصِّرَاطَ",
        mistake: "Pronouncing الصِّرَاطَ with a thin 's' sound.",
        correction: "Elevate the back of the tongue for a full, heavy ص sound.",
      },
    ],
    faqs: [
      {
        q: "How many counts is the Madd in Wala al-Dallin?",
        a: "It is Madd Lazim Kalimi Muthaqqal, held for 6 counts (harakat) before transitioning into the doubled Lam.",
      },
      {
        q: "Can I check my Surah Al-Fatiha recitation online for free?",
        a: "Yes. On Tilawah, you can recite Surah Al-Fatiha into your microphone and get instant word-by-word Tajweed and pronunciation feedback.",
      },
    ],
  },
  {
    slug: "al-mulk",
    surahId: "67",
    surahNumber: 67,
    englishName: "Al-Mulk",
    arabicName: "الملك",
    totalAyat: 30,
    seoTitle: "Common Tajweed Mistakes in Surah Al-Mulk (with Practice Guide)",
    seoDescription:
      "Master Surah Al-Mulk recitation by fixing common Qalqalah, Ghunnah, and Madd mistakes. Practice verse-by-verse or live flow on Tilawah.",
    keywords: [
      "common tajweed mistakes in surah al mulk",
      "surah al mulk tajweed",
      "practice surah al mulk recitation",
    ],
    summary:
      "Surah Al-Mulk (30 verses) is widely recited every night. Its rhythmic verses feature frequent Qalqalah, Noon Sakinah rules, and Madd at verse endings.",
    keyTajweedRules: [
      {
        name: "Qalqalah (Echoing Sound)",
        rule: "Bounce ق، ط، ب، ج، د when they carry a Sukoon.",
        example: "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ",
      },
      {
        name: "Ikhfa & Ghunnah",
        rule: "Hold nasalization for 2 counts when Noon Sakinah/Tanween meets Ikhfa letters.",
        example: "خَلَقَ سَبْعَ سَمَاوَاتٍ طِبَاقًا",
      },
      {
        name: "Madd 'Arid lis-Sukoon",
        rule: "Stretch 2, 4, or 6 counts when stopping at the end of an ayah.",
        example: "قَدِيرٌ",
      },
    ],
    commonMistakes: [
      {
        title: "Missing Qalqalah on ب and ق",
        ayah: "Ayah 3",
        arabicExample: "طِبَاقًا / خَلَقَ",
        mistake: "Swallowing the ending consonant or adding a vowel after Sukoon.",
        correction: "Give a crisp, light bounce without adding a Fatha or Kasrah.",
      },
      {
        title: "Rushing Tanween before ط in Tibaqan",
        ayah: "Ayah 3",
        arabicExample: "سَمَاوَاتٍ طِبَاقًا",
        mistake: "Pronouncing a clear 'n' sound instead of heavy Ikhfa.",
        correction: "Hide the 'n' sound with a 2-count heavy nasal Ghunnah.",
      },
    ],
    faqs: [
      {
        q: "How long does it take to practice Surah Al-Mulk?",
        a: "With 30 verses, most reciters complete a full practice session in 4 to 6 minutes using Tilawah's Live Flow or Verse-by-Verse mode.",
      },
    ],
  },
  {
    slug: "al-bayyinah",
    surahId: "98",
    surahNumber: 98,
    englishName: "Al-Bayyinah",
    arabicName: "البينة",
    totalAyat: 8,
    seoTitle: "Common Tajweed Mistakes in Surah Al-Bayyinah",
    seoDescription:
      "Learn the key Tajweed rules and common mistakes in Surah Al-Bayyinah—including Munfakkina, Idgham, and heavy letters—and practice aloud on Tilawah.",
    keywords: [
      "common tajweed mistakes in surah al bayyinah",
      "surah al bayyinah tajweed",
      "practice surah al bayyinah",
    ],
    summary:
      "Surah Al-Bayyinah (8 verses) contains rich Noon Sakinah, Shaddah, and Madd patterns that reward careful, unhurried recitation.",
    keyTajweedRules: [
      {
        name: "Ikhfa on Munfakkina",
        rule: "Hide the Noon Sakinah before ف with a 2-count Ghunnah.",
        example: "مُنْفَكِّينَ",
      },
      {
        name: "Madd Muttasil",
        rule: "Stretch 4–5 counts when Madd is followed by Hamza in the same word.",
        example: "جَزَاؤُهُمْ",
      },
    ],
    commonMistakes: [
      {
        title: "Pronouncing Noon clearly in Munfakkina",
        ayah: "Ayah 1",
        arabicExample: "مُنْفَكِّينَ",
        mistake: "Touching the tongue to the roof of the mouth for a hard 'n'.",
        correction: "Keep the tongue relaxed and let a soft 2-count Ghunnah lead into ف.",
      },
      {
        title: "Skipping the Hamza in Ta'tiyahum",
        ayah: "Ayah 1",
        arabicExample: "تَأْتِيَهُمُ",
        mistake: "Turning the silent Hamza into a long vowel.",
        correction: "Make a clean, brief glottal stop on أْ.",
      },
    ],
    faqs: [
      {
        q: "Where can I practice Surah Al-Bayyinah with AI feedback?",
        a: "You can recite Surah Al-Bayyinah directly on Tilawah in both Live Flow and Short Surahs learning modes.",
      },
    ],
  },
  {
    slug: "al-ikhlas",
    surahId: "112",
    surahNumber: 112,
    englishName: "Al-Ikhlas",
    arabicName: "الإخلاص",
    totalAyat: 4,
    seoTitle: "Common Tajweed Mistakes in Surah Al-Ikhlas",
    seoDescription:
      "Fix Qalqalah on Ahad, Samad, and Lam Yalid wa Lam Yulad in Surah Al-Ikhlas. Practice aloud with instant AI feedback.",
    keywords: [
      "common tajweed mistakes in surah al ikhlas",
      "surah ikhlas tajweed",
      "qalqalah surah ikhlas",
    ],
    summary:
      "Surah Al-Ikhlas is short but packed with Qalqalah Kubra at every verse ending.",
    keyTajweedRules: [
      {
        name: "Qalqalah Kubra (Strong Echo)",
        rule: "Bounce the final د strongly when stopping at the end of each ayah.",
        example: "أَحَدٌ",
      },
    ],
    commonMistakes: [
      {
        title: "Dropping Qalqalah at verse endings",
        ayah: "Ayat 1–4",
        arabicExample: "أَحَدٌ / الصَّمَدُ / يُولَدْ",
        mistake: "Stopping flat on the د without an echo.",
        correction: "Release a clear, crisp Qalqalah bounce on every ending د.",
      },
    ],
    faqs: [
      {
        q: "Why does every ayah in Surah Al-Ikhlas end with Qalqalah?",
        a: "Because each ayah ends with the letter Dal (د), which becomes Sakinah when stopping, triggering Qalqalah Kubra.",
      },
    ],
  },
  {
    slug: "ya-sin",
    surahId: "36",
    surahNumber: 36,
    englishName: "Ya-Sin",
    arabicName: "يس",
    totalAyat: 83,
    seoTitle: "Common Tajweed Mistakes in Surah Ya-Sin",
    seoDescription:
      "Learn the key Tajweed rules in Surah Ya-Sin—including Huruf Muqatta'at, Madd, and Idgham—and practice aloud on Tilawah.",
    keywords: [
      "common tajweed mistakes in surah yasin",
      "surah yasin tajweed",
      "practice surah yasin",
    ],
    summary:
      "Surah Ya-Sin begins with Huruf Muqatta'at and flows through 83 verses rich in Madd, Idgham, and Qalqalah.",
    keyTajweedRules: [
      {
        name: "Huruf Muqatta'at",
        rule: "Stretch يَا for 2 counts and سِينْ for 6 counts.",
        example: "يس",
      },
    ],
    commonMistakes: [
      {
        title: "Shortening the 'Sin' in Ya-Sin",
        ayah: "Ayah 1",
        arabicExample: "يس",
        mistake: "Saying 'Yaseen' with only 2 counts on سِينْ.",
        correction: "Hold يَا for 2 counts and سِينْ for 6 full counts.",
      },
    ],
    faqs: [
      {
        q: "How should I recite the opening of Surah Ya-Sin?",
        a: "Recite يَا for 2 counts and سِينْ for 6 counts (Madd Lazim Harfi).",
      },
    ],
  },
  {
    slug: "ar-rahman",
    surahId: "55",
    surahNumber: 55,
    englishName: "Ar-Rahman",
    arabicName: "الرحمن",
    totalAyat: 78,
    seoTitle: "Common Tajweed Mistakes in Surah Ar-Rahman",
    seoDescription:
      "Avoid common Tajweed errors in Surah Ar-Rahman, including Madd in Fabi-ayyi ala-i Rabbikuma tukadhdhiban.",
    keywords: [
      "common tajweed mistakes in surah ar rahman",
      "surah rahman tajweed",
      "fabi ayyi alai rabbikuma tukadhdhiban",
    ],
    summary:
      "Surah Ar-Rahman is known for its recurring refrain and balanced rhythm, requiring steady Madd and clear Shaddah.",
    keyTajweedRules: [
      {
        name: "Shaddah on ذ in Tukadhdhiban",
        rule: "Press clearly on the doubled ذ without turning it into ز.",
        example: "تُكَذِّبَانِ",
      },
    ],
    commonMistakes: [
      {
        title: "Turning ذ into ز in Tukadhdhiban",
        ayah: "Refrain",
        arabicExample: "تُكَذِّبَانِ",
        mistake: "Using a buzzing 'z' sound instead of the soft interdental ذ.",
        correction: "Place the tip of the tongue gently against the edge of the upper front teeth.",
      },
    ],
    faqs: [
      {
        q: "Can I practice Surah Ar-Rahman with AI feedback?",
        a: "Yes, Surah Ar-Rahman is available on Tilawah with instant word-by-word tracking.",
      },
    ],
  },
  {
    slug: "al-falaq",
    surahId: "113",
    surahNumber: 113,
    englishName: "Al-Falaq",
    arabicName: "الفلق",
    totalAyat: 5,
    seoTitle: "Common Tajweed Mistakes in Surah Al-Falaq",
    seoDescription:
      "Fix Qalqalah on Al-Falaq, Ghunnah in Min Sharri, and Shaddah in Al-Naffathati.",
    keywords: [
      "common tajweed mistakes in surah al falaq",
      "surah falaq tajweed",
    ],
    summary:
      "Surah Al-Falaq tests Qalqalah on ق and د alongside Ikhfa in 'min sharri'.",
    keyTajweedRules: [
      {
        name: "Ikhfa in Min Sharri",
        rule: "Hide Noon Sakinah before ش with a 2-count Ghunnah.",
        example: "مِن شَرِّ",
      },
    ],
    commonMistakes: [
      {
        title: "Saying 'Min Sharri' with a hard N",
        ayah: "Ayah 2–5",
        arabicExample: "مِن شَرِّ",
        mistake: "Pronouncing a crisp 'n' instead of Ikhfa.",
        correction: "Blend the nasal sound smoothly for 2 counts before ش.",
      },
    ],
    faqs: [
      {
        q: "What is the key rule repeated in Surah Al-Falaq?",
        a: "Ikhfa (مِن شَرِّ) and Qalqalah Kubra at the end of each verse.",
      },
    ],
  },
  {
    slug: "an-nas",
    surahId: "114",
    surahNumber: 114,
    englishName: "An-Nas",
    arabicName: "الناس",
    totalAyat: 6,
    seoTitle: "Common Tajweed Mistakes in Surah An-Nas",
    seoDescription:
      "Master Ghunnah Mushaddadah on An-Nas, Al-Khannas, and Jinnati on Tilawah.",
    keywords: [
      "common tajweed mistakes in surah an nas",
      "surah nas tajweed",
    ],
    summary:
      "Surah An-Nas features repeated Noon Mushaddadah (نّ), requiring a steady 2-count Ghunnah.",
    keyTajweedRules: [
      {
        name: "Noon Mushaddadah (نّ)",
        rule: "Hold nasalization (Ghunnah) for 2 full counts on every نّ.",
        example: "النَّاسِ",
      },
    ],
    commonMistakes: [
      {
        title: "Rushing the Ghunnah on An-Nas",
        ayah: "Ayat 1–6",
        arabicExample: "النَّاسِ / الْخَنَّاسِ",
        mistake: "Skipping the 2-count nasal hold on نّ.",
        correction: "Pause gently in the nose for 2 counts on every نّ.",
      },
    ],
    faqs: [
      {
        q: "How long should I hold the N in An-Nas?",
        a: "Hold the nasal Ghunnah for 2 counts (harakat) every time نّ appears.",
      },
    ],
  },
];

export function getSurahGuideBySlug(slug: string): SurahSeoGuide | undefined {
  return SURAH_TAJWEED_GUIDES.find((g) => g.slug === slug);
}
