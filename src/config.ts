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
    ar: "فيليب ونلي سميرات",
    en: "Philip and Nelli Smeirat",
  },
  brideParents: {
    ar: "رامي وماجدة النصراوي",
    en: "Rami and Majida Nasrawi",
  },
  church: {
    ar: "كنيسة قلب يسوع الأقدس — تلاع العلي",
    en: "Sacred Heart of Jesus Church — Tla’ Al-Ali",
    timeAr: "الساعة ٥ مساءً",
    timeEn: "5:00 in the evening",
    clockAr: "٥:٠٠",
    clockEn: "5:00",
    periodAr: "مساءً",
    periodEn: "PM",
    mapQuery: "Sacred Heart of Jesus Church Tla Al-Ali Amman",
  },
  reception: {
    ar: "إنتركونتيننتال عمّان",
    en: "InterContinental Amman",
    timeAr: "الساعة ٨ مساءً",
    timeEn: "8:00 in the evening",
    clockAr: "٨:٠٠",
    clockEn: "8:00",
    periodAr: "مساءً",
    periodEn: "PM",
    mapQuery: "InterContinental Amman",
  },
  rsvp: {
    deadlineISO: "2027-04-09",
    deadlineAr: "٩ نيسان ٢٠٢٧",
    deadlineEn: "April 9, 2027",
    /** Google Apps Script web-app URL that stores replies (see scripts/rsvp-apps-script.gs). */
    endpoint: "" as string,
  },
  /** Paste the registry / gift link here to show the button. */
  registryUrl: "" as string,
  dateISO: "2027-05-14",
  dateDisplay: {
    ar: "الجمعة ١٤ أيار ٢٠٢٧",
    en: "Friday, 14 May 2027",
  },
  /** Files live in /public/photos */
  photos: {
    hero: "photos/couple-river.jpg",
    gallery: [
      "photos/couple-steps.jpg",
      "photos/couple-pavilion-pink.jpg",
      "photos/couple-doorway.jpg",
      "photos/couple-pavilion-bw.jpg",
    ],
  },
} as const;

export type Lang = "ar" | "en";
