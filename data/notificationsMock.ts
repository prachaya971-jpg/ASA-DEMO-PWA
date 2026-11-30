export type NotificationType = "event" | "announcement" | "news";

export type NotificationGroup = "Today" | "Yesterday" | "Earlier";

export interface NotificationItem {
  id: string;
  group: NotificationGroup;
  type: NotificationType;
  title: string;
  description: string;
  meta: string;
  image?: string;
  unread: boolean;
}

export const NOTIFICATION_GROUPS: NotificationGroup[] = [
  "Today",
  "Yesterday",
  "Earlier",
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n1",
    group: "Today",
    type: "event",
    title: "Your Event Starts Soon!",
    description:
      '"Designing with Nature" starts in 15 minutes at Forum Stage, Hall 1.',
    meta: "Event · 9:41 AM",
    image: "/images/Rectangle 99.png",
    unread: true,
  },
  {
    id: "n2",
    group: "Today",
    type: "announcement",
    title: "New Event: Explore ASA Expo 2027",
    description:
      "Discover the latest exhibitions, explore exhibitor booths, and plan your visit.",
    meta: "Announcement · 12 Nov · 10:00 AM",
    unread: true,
  },
  {
    id: "n3",
    group: "Yesterday",
    type: "event",
    title: "Your Event Starts Soon!",
    description:
      '"Designing with Nature" starts in 15 minutes at Forum Stage, Hall 1.',
    meta: "Event · 9:41 AM",
    image: "/images/Rectangle 98.png",
    unread: true,
  },
  {
    id: "n4",
    group: "Yesterday",
    type: "news",
    title: "Arcasia Thesis of the Year 2026",
    description: "Read the latest update.",
    meta: "News · 10 Nov · 11:00 AM",
    unread: false,
  },
  {
    id: "n5",
    group: "Earlier",
    type: "announcement",
    title: "New Event: Explore ASA Expo 2027",
    description:
      "Discover the latest exhibitions, explore exhibitor booths, and plan your visit.",
    meta: "Announcement · 08 Nov · 09:00 AM",
    unread: false,
  },
];