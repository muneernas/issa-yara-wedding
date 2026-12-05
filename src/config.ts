export const wedding = {
  initials: { ar: "ع & ي", en: "I & Y" },
  groom: {
    ar: "عيسى سميرات",
    en: "Issa Smeirat",
    firstAr: "عيسى",
    firstEn: "Issa",
  },
  bride: {
    ar: "يارا النصراوي",
    en: "Yara Nasrawi",
    firstAr: "يارا",
    firstEn: "Yara",
  },
  groomParents: {
    ar: "السيد فيليب سميرات والسيدة نلي حدادين",
    en: "Mr. Philip Smeirat & Mrs. Nelli Haddadin",
  },
  brideParents: {
    ar: "السيد رامي النصراوي والسيدة ماجدة النصراوي",
    en: "Mr. Rami Nasrawi & Mrs. Majida Nasrawi",
  },
  church: {
    ar: "كنيسة قلب يسوع الأقدس — تلاع العلي",
    en: "Sacred Heart of Jesus Church — Tla’ Al-Ali",
    timeAr: "الساعة ٥ مساءً",
    timeEn: "5:00 in the evening",
  },
  reception: {
    ar: "إنتركونتيننتال عمّان",
    en: "InterContinental Amman",
    timeAr: "الساعة ٨ مساءً",
    timeEn: "8:00 in the evening",
  },
  dateISO: "2027-05-14",
  dateDisplay: {
    ar: "الجمعة ١٤ أيار ٢٠٢٧",
    en: "Friday, 14 May 2027",
  },
  /**
   * Warm cinematic wedding photography (Unsplash).
   * Replace with couple photos later.
   */
  heroImage:
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2400&q=80",
  envelopeAtmosphere:
    "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1800&q=80",
} as const;

export type Lang = "ar" | "en";
