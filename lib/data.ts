import {
  Home,
  CalendarDays,
  BookOpen,
  Mail,
  Bell,
  FileText,
  User,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const NAV: NavItem[] = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/sessions", label: "Sessions", icon: CalendarDays },
  { href: "/materials", label: "Materials", icon: BookOpen },
  { href: "/assignments", label: "Assignments", icon: Mail },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/report", label: "My Report", icon: FileText },
  { href: "/profile", label: "Profile", icon: User },
];

export const SESSIONS = [
  {
    n: 1,
    date: "10 Aug",
    day: "Mon",
    title: "Understanding the Kingdom of Darkness and Spiritual Warfare",
    speaker: "Rev. Victor Amosun",
    status: "Present" as const,
  },
  {
    n: 2,
    date: "11 Aug",
    day: "Tue",
    title: "Deliverance Ministry: Principles, Pitfalls, and Practical Application",
    speaker: "Rev. Victor Amosun",
    status: "Present" as const,
  },
  {
    n: 3,
    date: "12 Aug",
    day: "Wed",
    title: "The Ministry of Compassion: Ministering Healing with Love and Faith",
    speaker: "Rev. Stella Ajetomobi",
    status: "Present" as const,
  },
  {
    n: 4,
    date: "13 Aug",
    day: "Thu",
    title: "Biblical Foundations of Healing and Deliverance",
    speaker: "Rev. Sunday Awe",
    status: "Present" as const,
  },
  {
    n: 5,
    date: "14 Aug",
    day: "Fri",
    title: "Faith, the Word, and the Power of the Holy Spirit in Healing and Deliverance",
    speaker: "Rev. Sunday Awe",
    status: "Upcoming" as const,
  },
];

export const NOTIFICATIONS = [
  {
    title: "New Material: Session 9 Video",
    body: '"Session 9 Video" has been added to the portal. Log in to access it.',
    date: "21 Aug 2026",
    time: "3:57 PM",
  },
  {
    title:
      "New Material: Maintaining Freedom through Discipleship, Holiness, and Spiritual Growth After Deliverance",
    body: "Now available on the portal.",
    date: "21 Aug 2026",
    time: "3:28 PM",
  },
  {
    title: "New Material: Healing Inner Wounds",
    body: '"Healing Inner Wounds" has been added to the portal. Log in to access it.',
    date: "20 Aug 2026",
    time: "5:17 PM",
  },
];

export const MATERIALS = [
  {
    session: "Session 1: Understanding the Kingdom of Darkness and Spiritual Warfare",
    files: [
      {
        name: "Understanding the Kingdom of Darkness and Spiritual Warfare",
        meta: "PDF · 328 KB",
        type: "download" as const,
      },
    ],
  },
  {
    session: "Session 2: Deliverance Ministry: Principles, Pitfalls, and Practical Application",
    files: [
      { name: "Session 2 Video", meta: "Rev. Victor Amosun", type: "drive" as const },
      { name: "Ministering To The Oppressed", meta: "PDF · 181 KB", type: "download" as const },
    ],
  },
];

export const PROFILE = {
  fullName: "Valada Aderinokun",
  email: "oyinvalada@gmail.com",
  username: "valadaaderinok23",
  attendanceType: "Physical",
  country: "Nigeria",
  church: "Lord of Hosts Ministries International",
  enrolled: "7 August 2026",
};