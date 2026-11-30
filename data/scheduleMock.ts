export type ScheduleCategory = "All" | "Forum" | "Seminar" | "Classroom";

export interface EventDay {
  key: string;
  dayShort: string;
  dateNum: string;
  fullDateLabel: string;
  shortDayNum: string;
  shortMonth: string;
  detailDateLabel: string;
}

export interface SpeakerInfo {
  id: string;
  name: string;
  role: string;
  organization?: string;
  avatar: string;
}

export interface ScheduleSession {
  id: string;
  dayKey: string;
  timeRange: string;
  timelineMarker?: string;
  room: string;
  venue: string;
  category: Exclude<ScheduleCategory, "All">;
  title: string;
  detailTitle: string;
  speakerDisplay: string;
  speakers: SpeakerInfo[];
  coverImage: string;
  posterImage: string;
  aboutAgenda: string;
  isBookable: boolean;
  bookingStatus: "Request a Seat" | "No Booking Required";
  cardTheme: "indigo" | "dark";
}

export const EVENT_DAYS: EventDay[] = [
  {
    key: "2027-04-27",
    dayShort: "TU",
    dateNum: "27",
    fullDateLabel: "Tue, 27 April 2027",
    shortDayNum: "27",
    shortMonth: "Apr",
    detailDateLabel: "Tuesday, Apr 2027",
  },
  {
    key: "2027-04-28",
    dayShort: "WE",
    dateNum: "28",
    fullDateLabel: "Wed, 28 April 2027",
    shortDayNum: "28",
    shortMonth: "Apr",
    detailDateLabel: "Wednesday, Apr 2027",
  },
  {
    key: "2027-04-29",
    dayShort: "TH",
    dateNum: "29",
    fullDateLabel: "Thu, 29 April 2027",
    shortDayNum: "29",
    shortMonth: "Apr",
    detailDateLabel: "Thursday, Apr 2027",
  },
  {
    key: "2027-04-30",
    dayShort: "FR",
    dateNum: "30",
    fullDateLabel: "Fri, 30 April 2027",
    shortDayNum: "30",
    shortMonth: "Apr",
    detailDateLabel: "Friday, Apr 2027",
  },
  {
    key: "2027-05-01",
    dayShort: "SA",
    dateNum: "1",
    fullDateLabel: "Sat, 1 May 2027",
    shortDayNum: "01",
    shortMonth: "May",
    detailDateLabel: "Saturday, May 2027",
  },
  {
    key: "2027-05-02",
    dayShort: "SU",
    dateNum: "2",
    fullDateLabel: "Sun, 2 May 2027",
    shortDayNum: "02",
    shortMonth: "May",
    detailDateLabel: "Sunday, May 2027",
  },
];

export const ALL_SPEAKERS: SpeakerInfo[] = [
  {
    id: "sp-1",
    name: "Jirawat Phuttharuangtham",
    role: "Architect & Digital Sketching Instructor",
    organization: "ASA Classroom",
    avatar: "/images/Speaker portrait.png",
  },
  {
    id: "sp-2",
    name: "Aree Loyma",
    role: "Creative Director",
    organization: "Greyhound Original",
    avatar: "/images/8FE6445D-0ACE-48DF-AB9B-7A19FDDD560A.jpg",
  },
  {
    id: "sp-3",
    name: "Chingching Ching",
    role: "Community & Environmental Architect",
    organization: "Arsomsilp Community & Environmental Architect",
    avatar: "/images/Speaker portrait (1).png",
  },
  {
    id: "sp-4",
    name: "Prathuang Laksanaphot",
    role: "Thai Architecture Specialist",
    organization: "Association of Siamese Architects",
    avatar: "/images/Speaker portrait (2).png",
  },
  {
    id: "sp-5",
    name: "Wanida Phungsunthon",
    role: "National Artist in Architecture",
    organization: "Silpakorn Architecture",
    avatar: "/images/D11DC70A-244A-4B5E-B390-3E54636B9B56.jpg",
  },
];

export const SCHEDULE_SESSIONS: ScheduleSession[] = [
  {
    id: "passion-sketching",
    dayKey: "2027-04-27",
    timeRange: "10:00 - 16:00",
    timelineMarker: "10:00",
    room: "Jupiter 12-13",
    venue: "Impact Challenger",
    category: "Classroom",
    title: '"Passion Sketching with Autodesk SketchBook"',
    detailTitle:
      '[ASA CLASSROOM] Workshop : "Passion Sketching with Autodesk SketchBook"',
    speakerDisplay: "Noppadol Kueaksuban",
    speakers: [ALL_SPEAKERS[0]],
    coverImage: "/images/image 263.png",
    posterImage: "/images/Rectangle 1015.png",
    aboutAgenda:
      "Hands-on digital architectural sketching workshop using Autodesk SketchBook. Limited seats available.",
    isBookable: true,
    bookingStatus: "Request a Seat",
    cardTheme: "indigo",
  },
  {
    id: "culture-brand-design",
    dayKey: "2027-04-27",
    timeRange: "13:00 - 14:00",
    timelineMarker: "12:00",
    room: "Main Stage",
    venue: "Impact Challenger",
    category: "Forum",
    title: "Culture versus brand design transformation. X Greyhound Original",
    detailTitle:
      "[ASA FORUM] Culture versus brand design transformation. X Greyhound Original",
    speakerDisplay: "Aree Loyma",
    speakers: [ALL_SPEAKERS[1]],
    coverImage: "/images/Frame 396.png",
    posterImage: "/images/Rectangle 1015.png",
    aboutAgenda:
      "Exploring the intersection of Thai cultural identity, spatial storytelling, and contemporary brand transformation with Greyhound Original.",
    isBookable: false,
    bookingStatus: "No Booking Required",
    cardTheme: "dark",
  },
  {
    id: "workshop-sketchup",
    dayKey: "2027-04-27",
    timeRange: "14:00 - 16:00",
    timelineMarker: "13:00",
    room: "Jupiter 12-13",
    venue: "Impact Challenger",
    category: "Classroom",
    title: 'Workshop : "SketchUp"',
    detailTitle: '[ASA CLASSROOM] Workshop : "SketchUp"',
    speakerDisplay: "Wanida Phungsunthon",
    speakers: [ALL_SPEAKERS[4]],
    coverImage: "/images/Frame 396 (1).png",
    posterImage: "/images/Rectangle 1015.png",
    aboutAgenda:
      "Hands-on architectural 3D modeling workflow and rapid conceptual massing techniques in SketchUp.",
    isBookable: true,
    bookingStatus: "Request a Seat",
    cardTheme: "indigo",
  },
  {
    id: "three-generations",
    dayKey: "2027-04-27",
    timeRange: "14:30 - 15:30",
    timelineMarker: "14:00",
    room: "Main Stage",
    venue: "Impact Challenger",
    category: "Seminar",
    title: "Three Generations of Stories: Architects + Community + Environment",
    detailTitle:
      "[ASA SEMINAR] Three Generations of Stories: Architects + Community + Environment",
    speakerDisplay: "Chingching Ching",
    speakers: [ALL_SPEAKERS[2]],
    coverImage: "/images/Frame 396 (2).png",
    posterImage: "/images/Rectangle 1015.png",
    aboutAgenda:
      "Dialogue across three generations of architects working alongside local communities and sustainable ecosystems.",
    isBookable: false,
    bookingStatus: "No Booking Required",
    cardTheme: "dark",
  },
  {
    id: "thai-architecture-journey",
    dayKey: "2027-04-27",
    timeRange: "16:00 - 17:00",
    timelineMarker: "16:00",
    room: "Main Stage",
    venue: "Impact Challenger",
    category: "Seminar",
    title: "Thai-Architecture Journey with Integration Skills",
    speakerDisplay: "Prathuang Laksanaphot",
    detailTitle:
      "[ASA SEMINAR] Thai-Architecture Journey with Integration Skills",
    speakers: [ALL_SPEAKERS[3]],
    coverImage: "/images/Frame 396 (3).png",
    posterImage: "/images/Rectangle 1015.png",
    aboutAgenda:
      "Integrating traditional Thai architectural craftsmanship with contemporary engineering and spatial design.",
    isBookable: false,
    bookingStatus: "No Booking Required",
    cardTheme: "dark",
  },
  {
    id: "unheard-heights-keynote",
    dayKey: "2027-04-27",
    timeRange: "17:00 - 17:30",
    room: "Main Stage",
    venue: "Impact Challenger",
    category: "Forum",
    title: "UNHEARD HEIGHTS : Opening Keynote & Exhibition Walkthrough",
    detailTitle:
      "[ASA FORUM] UNHEARD HEIGHTS : Opening Keynote & Exhibition Walkthrough",
    speakerDisplay: "ASA Curatorial Team",
    speakers: [ALL_SPEAKERS[1]],
    coverImage: "/images/Frame 396.png",
    posterImage: "/images/Rectangle 1015.png",
    aboutAgenda:
      "Official opening keynote introducing the curatorial vision of ASA Architect'70 UNHEARD HEIGHTS.",
    isBookable: false,
    bookingStatus: "No Booking Required",
    cardTheme: "dark",
  },
  {
    id: "day2-sustainable-materials",
    dayKey: "2027-04-28",
    timeRange: "10:30 - 12:00",
    timelineMarker: "10:00",
    room: "Main Stage",
    venue: "Impact Challenger",
    category: "Forum",
    title: "Low-Carbon Architecture & Regenerative Material Systems",
    detailTitle:
      "[ASA FORUM] Low-Carbon Architecture & Regenerative Material Systems",
    speakerDisplay: "Noppadol Kueaksuban",
    speakers: [ALL_SPEAKERS[0]],
    coverImage: "/images/Frame 396.png",
    posterImage: "/images/Rectangle 1015.png",
    aboutAgenda:
      "Case studies on circular construction modules and low-carbon material innovation.",
    isBookable: false,
    bookingStatus: "No Booking Required",
    cardTheme: "dark",
  },
  {
    id: "day3-bim-parametric",
    dayKey: "2027-04-29",
    timeRange: "13:00 - 15:00",
    timelineMarker: "13:00",
    room: "Jupiter 12-13",
    venue: "Impact Challenger",
    category: "Classroom",
    title: "Parametric Facade & Computational Design Workflow",
    detailTitle:
      "[ASA CLASSROOM] Parametric Facade & Computational Design Workflow",
    speakerDisplay: "Jirawat Phuttharuangtham",
    speakers: [ALL_SPEAKERS[0]],
    coverImage: "/images/Frame 396 (1).png",
    posterImage: "/images/Rectangle 1015.png",
    aboutAgenda:
      "Practical computational geometry tools for complex building envelopes.",
    isBookable: true,
    bookingStatus: "Request a Seat",
    cardTheme: "indigo",
  },
  {
    id: "day4-classroom-sketch",
    dayKey: "2027-04-30",
    timeRange: "10:00 - 16:00",
    timelineMarker: "10:00",
    room: "Jupiter 12-13",
    venue: "Impact Challenger",
    category: "Classroom",
    title: '"Passion Sketching with Autodesk SketchBook"',
    detailTitle:
      '[ASA CLASSROOM] Workshop : "Passion Sketching with Autodesk SketchBook"',
    speakerDisplay: "Noppadol Kueaksuban",
    speakers: [ALL_SPEAKERS[0]],
    coverImage: "/images/image 263.png",
    posterImage: "/images/Rectangle 1015.png",
    aboutAgenda:
      "Full-day architectural digital sketching workshop. Advance seat reservation required.",
    isBookable: true,
    bookingStatus: "Request a Seat",
    cardTheme: "indigo",
  },
  {
    id: "day5-urban-resilience",
    dayKey: "2027-05-01",
    timeRange: "14:00 - 16:00",
    timelineMarker: "14:00",
    room: "Main Stage",
    venue: "Impact Challenger",
    category: "Seminar",
    title: "Bangkok Urban Resilience & Public Space Futures",
    detailTitle: "[ASA SEMINAR] Bangkok Urban Resilience & Public Space Futures",
    speakerDisplay: "Chingching Ching",
    speakers: [ALL_SPEAKERS[2]],
    coverImage: "/images/Frame 396 (2).png",
    posterImage: "/images/Rectangle 1015.png",
    aboutAgenda:
      "Reimagining civic infrastructure and climate-adaptive public spaces.",
    isBookable: false,
    bookingStatus: "No Booking Required",
    cardTheme: "dark",
  },
  {
    id: "day6-closing-forum",
    dayKey: "2027-05-02",
    timeRange: "15:00 - 17:00",
    timelineMarker: "15:00",
    room: "Main Stage",
    venue: "Impact Challenger",
    category: "Forum",
    title: "ASA Architect'70 Closing Forum & Student Design Showcase",
    detailTitle:
      "[ASA FORUM] ASA Architect'70 Closing Forum & Student Design Showcase",
    speakerDisplay: "Wanida Phungsunthon",
    speakers: [ALL_SPEAKERS[4]],
    coverImage: "/images/Frame 396 (3).png",
    posterImage: "/images/Rectangle 1015.png",
    aboutAgenda:
      "Closing reflections and emerging architectural voices from across Thailand.",
    isBookable: false,
    bookingStatus: "No Booking Required",
    cardTheme: "dark",
  },
];