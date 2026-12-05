import { wedding, type Lang } from "./config";

export type Copy = {
  openHint: string;
  together: string;
  groomParents: string;
  brideParents: string;
  havePleasure: string;
  inviteYou: string;
  and: string;
  groomName: string;
  brideName: string;
  groomFirst: string;
  brideFirst: string;
  date: string;
  churchLabel: string;
  churchPlace: string;
  churchTime: string;
  receptionLabel: string;
  receptionPlace: string;
  receptionTime: string;
  rsvp: string;
  navDetails: string;
  navGallery: string;
  navRsvp: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  countdownSoon: string;
  music: string;
  scroll: string;
  timelineEyebrow: string;
  timelineTitle: string;
  churchNote: string;
  receptionNote: string;
  viewMap: string;
  galleryEyebrow: string;
  galleryTitle: string;
  closingTitle: string;
  closingText: string;
  marriedLine: string;
  cityLine: string;
};

export const copy: Record<Lang, Copy> = {
  ar: {
    openHint: "افتح الدعوة",
    together: "بالتشارك مع أهلهم",
    groomParents: wedding.groomParents.ar,
    brideParents: wedding.brideParents.ar,
    havePleasure: "يتشرّفون بدعوتكم لحضور حفل زفاف نجليهما",
    inviteYou: "لحضور حفل زفافهما",
    and: "و",
    groomName: wedding.groom.ar,
    brideName: wedding.bride.ar,
    groomFirst: wedding.groom.firstAr,
    brideFirst: wedding.bride.firstAr,
    date: wedding.dateDisplay.ar,
    churchLabel: "الإكليل",
    churchPlace: wedding.church.ar,
    churchTime: wedding.church.timeAr,
    receptionLabel: "الاستقبال",
    receptionPlace: wedding.reception.ar,
    receptionTime: wedding.reception.timeAr,
    rsvp: "تأكيد الحضور",
    navDetails: "التفاصيل",
    navGallery: "الصور",
    navRsvp: "الحضور",
    days: "يوم",
    hours: "ساعة",
    minutes: "دقيقة",
    seconds: "ثانية",
    countdownSoon: "قريباً",
    music: "الموسيقى",
    scroll: "اكتشف المزيد",
    timelineEyebrow: "يوم الفرح",
    timelineTitle: "برنامج اليوم",
    churchNote: "مراسم الإكليل",
    receptionNote: "حفل الاستقبال والاحتفال",
    viewMap: "عرض الموقع",
    galleryEyebrow: "صور",
    galleryTitle: "لحظات من الطريق",
    closingTitle: "بانتظاركم",
    closingText: "سيسعدنا حضوركم ومشاركتنا فرحة هذا اليوم.",
    marriedLine: "حفل زفافهما",
    cityLine: "عمّان، الأردن",
  },
  en: {
    openHint: "Open Invitation",
    together: "Together with their families",
    groomParents: wedding.groomParents.en,
    brideParents: wedding.brideParents.en,
    havePleasure: "Request the honour of your presence at the wedding of their children",
    inviteYou: "at the celebration of their marriage",
    and: "&",
    groomName: wedding.groom.en,
    brideName: wedding.bride.en,
    groomFirst: wedding.groom.firstEn,
    brideFirst: wedding.bride.firstEn,
    date: wedding.dateDisplay.en,
    churchLabel: "Ceremony",
    churchPlace: wedding.church.en,
    churchTime: wedding.church.timeEn,
    receptionLabel: "Reception",
    receptionPlace: wedding.reception.en,
    receptionTime: wedding.reception.timeEn,
    rsvp: "RSVP",
    navDetails: "Details",
    navGallery: "Gallery",
    navRsvp: "RSVP",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    countdownSoon: "Coming soon",
    music: "Music",
    scroll: "Discover more",
    timelineEyebrow: "The Big Day",
    timelineTitle: "Order of the Day",
    churchNote: "Wedding ceremony",
    receptionNote: "Reception & celebration",
    viewMap: "View location",
    galleryEyebrow: "Gallery",
    galleryTitle: "Moments Along the Way",
    closingTitle: "See You There",
    closingText: "We would be delighted to celebrate this day with you.",
    marriedLine: "Are getting married",
    cityLine: "Amman, Jordan",
  },
};


