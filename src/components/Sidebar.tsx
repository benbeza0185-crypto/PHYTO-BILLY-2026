
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  House,
  Search,
  BookOpen,
  Microscope,
  HeartPulse,
  Library,
  GraduationCap,
  Gamepad2,
  Bot,
  Users,
  Code2,
  Settings,
  ChartNoAxesColumnIncreasing,
  CalendarDays,
  Bell,
  ChevronRight,
} from "lucide-react";

const groups = [
  {
    title: "DISCOVER",
    links: [
      { label: "Home", href: "/", icon: House },
      { label: "Plant Explorer", href: "/plants", icon: Search },
      { label: "Encyclopedia", href: "/encyclopedia", icon: BookOpen },
      { label: "Research Centre", href: "/research", icon: Microscope },
      { label: "Plant Health", href: "/health", icon: HeartPulse },
    ],
  },
  {
    title: "LEARN",
    links: [
      { label: "Botanical Library", href: "/library", icon: Library },
      { label: "Plant Courses", href: "/courses", icon: GraduationCap },
      { label: "Botanical Games", href: "/games", icon: Gamepad2 },
      { label: "My Progress", href: "/progress", icon: ChartNoAxesColumnIncreasing },
      { label: "Study Calendar", href: "/calendar", icon: CalendarDays },
    ],
  },
  {
    title: "CONNECT",
    links: [
      { label: "PHYTO AI", href: "/ai", icon: Bot },
      { label: "Community", href: "/community", icon: Users },
      { label: "Developers", href: "/developers", icon: Code2 },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="phyto-sidebar">
      <Link href="/" className="phyto-brand">
        <div className="phyto-brand-image">
          <Image
            src="/phyto-net-mascot.png"
            alt="PHYTO-NET mascot"
            width={76}
            height={76}
            priority
          />
        </div>
        <div className="phyto-brand-name">
          <strong>PHYTO-NET</strong>
          <span>GLOBAL PLANT NETWORK</span>
        </div>
      </Link>

      <div className="sidebar-divider" />

      <nav className="sidebar-navigation">
        {groups.map((group) => (
          <section className="sidebar-group" key={group.title}>
            <h2>{group.title}</h2>
            {group.links.map((item) => {
              const Icon = item.icon;
              const active =
  item.href === "/"
    ? pathname === "/"
    : pathname === item.href || pathname.startsWith(item.href + "/");

              return (
                <Link
                  href={item.href}
                  key={item.href}
                  className={`sidebar-link ${active ? "active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  <Icon size={21} strokeWidth={2.2} />
                  <span>{item.label}</span>
                  {active && <span className="sidebar-active-dot" />}
                </Link>
              );
            })}
            <div className="sidebar-divider" />
          </section>
        ))}
      </nav>

      <Link
        href="/settings"
        className={`sidebar-link settings-link ${
          pathname === "/settings" ? "active" : ""
        }`}
      >
        <Settings size={21} />
        <span>Settings</span>
      </Link>

      <Link href="/notifications" className="sidebar-link">
        <Bell size={21} />
        <span>Notifications</span>
        <span className="notification-count">3</span>
      </Link>

      <Link href="/profile" className="sidebar-profile">
        <div className="profile-avatar">BB</div>
        <div className="profile-details">
          <strong>Beza Ben Billy</strong>
          <span>S1 Student</span>
        </div>
        <ChevronRight size={20} />
      </Link>
    </aside>
  );
}
