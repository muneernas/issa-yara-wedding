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
  photoOpen: string;
  photoClose: string;
  photoPrev: string;
  photoNext: string;
  closingTitle: string;
  closingText: string;
  navGifts: string;
  rsvpEyebrow: string;
  rsvpTitle: string;
  rsvpDeadline: string;
  rsvpDear: string;
  rsvpSeats1: string;
  rsvpSeats2: string;
  rsvpSeatsMany: string;
  rsvpStep1: string;
  rsvpAccept: string;
  rsvpDecline: string;
  rsvpStep2: string;
  rsvpStep3: string;
  rsvpUpTo: string;
  rsvpNamePlaceholder: string;
  rsvpMessage: string;
  rsvpSend: string;
  rsvpSending: string;
  rsvpThanksYes: string;
  rsvpThanksYesSub: string;
  rsvpThanksNo: string;
  rsvpThanksNoSub: string;
  rsvpChange: string;
  rsvpError: string;
  rsvpNotOpen: string;
  rsvpNeedLink: string;
  rsvpNeedName: string;
  rsvpNewReply: string;
  giftsEyebrow: string;
  giftsTitle: string;
  giftsNote: string;
  giftsSub: string;
  giftsButton: string;
  sweetDreams: string;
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
    photoOpen: "فتح الصورة",
    photoClose: "إغلاق",
    photoPrev: "السابقة",
    photoNext: "التالية",
    closingTitle: "بانتظاركم",
    closingText: "سيسعدنا حضوركم ومشاركتنا فرحة هذا اليوم.",
    navGifts: "الهدايا",
    rsvpEyebrow: "تأكيد الحضور",
    rsvpTitle: "هل ستشاركوننا فرحتنا؟",
    rsvpDeadline: "يرجى الاعتذار قبل {date}",
    rsvpDear: "أهلاً {name}",
    rsvpSeats1: "تم حجز مقعد واحد لكم",
    rsvpSeats2: "تم حجز مقعدين لكم",
    rsvpSeatsMany: "تم حجز {n} مقاعد لكم",
    rsvpStep1: "هل ستحضرون؟",
    rsvpAccept: "بكل سرور، سنحضر",
    rsvpDecline: "نعتذر عن الحضور",
    rsvpStep2: "كم شخصاً سيحضر؟",
    rsvpStep3: "أسماء الحضور",
    rsvpUpTo: "حتى {n}",
    rsvpNamePlaceholder: "الاسم الكامل",
    rsvpMessage: "رسالة للعروسين (اختياري)",
    rsvpSend: "إرسال الرد",
    rsvpSending: "جارٍ الإرسال…",
    rsvpThanksYes: "تم استلام ردّكم بكل سرور",
    rsvpThanksYesSub: "بانتظاركم لنحتفل معاً في يوم الفرح.",
    rsvpThanksNo: "شكراً لإبلاغنا",
    rsvpThanksNoSub: "سنفتقدكم، ونتمنى لكم كل الخير.",
    rsvpChange: "تعديل الرد",
    rsvpError: "تعذّر إرسال الرد. يرجى المحاولة مرة أخرى أو التواصل معنا مباشرة.",
    rsvpNotOpen: "باب تأكيد الحضور سيُفتح قريباً.",
    rsvpNeedLink: "لتأكيد حضوركم، يرجى فتح رابط الدعوة الذي وصلكم على واتساب.",
    rsvpNeedName: "يرجى كتابة اسم كل شخص سيحضر.",
    rsvpNewReply: "رد جديد على هذا الرابط",
    giftsEyebrow: "هدايا",
    giftsTitle: "الهدايا",
    giftsNote: "حضوركم هو أجمل هدية نتلقاها.",
    giftsSub: "وإن رغبتم في مشاركتنا الفرحة بهدية، يسعدنا أن تتفضّلوا بزيارة قائمة هدايانا.",
    giftsButton: "قائمة الهدايا",
    sweetDreams: "نوماً هنيئاً لأطفالكم",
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
    photoOpen: "Open photo",
    photoClose: "Close",
    photoPrev: "Previous photo",
    photoNext: "Next photo",
    closingTitle: "See You There",
    closingText: "We would be delighted to celebrate this day with you.",
    navGifts: "Gifts",
    rsvpEyebrow: "RSVP",
    rsvpTitle: "Will You Join Us?",
    rsvpDeadline: "Kindly reply by {date}",
    rsvpDear: "Dear {name}",
    rsvpSeats1: "We have reserved 1 seat for you",
    rsvpSeats2: "We have reserved 2 seats for you",
    rsvpSeatsMany: "We have reserved {n} seats for you",
    rsvpStep1: "Will you be attending?",
    rsvpAccept: "Joyfully accept",
    rsvpDecline: "Regretfully decline",
    rsvpStep2: "How many will attend?",
    rsvpStep3: "Names of those attending",
    rsvpUpTo: "up to {n}",
    rsvpNamePlaceholder: "Full name",
    rsvpMessage: "A note for the couple (optional)",
    rsvpSend: "Send my reply",
    rsvpSending: "Sending…",
    rsvpThanksYes: "Your reply has been received",
    rsvpThanksYesSub: "We can't wait to celebrate with you.",
    rsvpThanksNo: "Thank you for letting us know",
    rsvpThanksNoSub: "We will miss you, and wish you every blessing.",
    rsvpChange: "Change my reply",
    rsvpError: "We couldn't send your reply. Please try again or contact us directly.",
    rsvpNotOpen: "RSVP will open very soon.",
    rsvpNeedLink: "To reply, please open the invitation link you received on WhatsApp.",
    rsvpNeedName: "Please enter the name of each person attending.",
    rsvpNewReply: "New reply on this link",
    giftsEyebrow: "Gifts",
    giftsTitle: "Gifts & Registry",
    giftsNote: "Your presence is the greatest gift we could receive.",
    giftsSub: "Should you wish to honour us with a gift, you are warmly welcome to visit our registry.",
    giftsButton: "View our registry",
    sweetDreams: "Sweet dreams to your little ones",
    marriedLine: "Are getting married",
    cityLine: "Amman, Jordan",
  },
};


