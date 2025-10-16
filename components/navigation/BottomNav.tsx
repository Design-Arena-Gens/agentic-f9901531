"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import {
  AcademicCapIcon,
  BoltIcon,
  ChartBarIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";
import clsx from "clsx";

type TabConfig = {
  href: Route;
  label: string;
  icon: typeof AcademicCapIcon;
};

const tabs: TabConfig[] = [
  { href: "/lessons", label: "Lessons", icon: AcademicCapIcon },
  { href: "/practice", label: "Practice", icon: BoltIcon },
  { href: "/review", label: "Review", icon: ChartBarIcon },
  { href: "/profile", label: "Profile", icon: UserCircleIcon },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className="safe-bottom fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 shadow-lg shadow-teal-500/5 backdrop-blur"
    >
      <ul className="mx-auto flex max-w-lg items-center justify-between px-6 py-3 text-sm font-semibold text-slate-500">
        {tabs.map(({ href, label, icon: Icon }) => {
          const isActive = pathname?.startsWith(href);
          return (
            <li key={href} className="w-full">
              <Link
                href={href}
                aria-label={label}
                className={clsx(
                  "group flex flex-col items-center gap-1 rounded-full px-2 py-1 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-offset-2",
                  isActive
                    ? "text-teal-600 focus-visible:ring-teal-500 focus-visible:ring-offset-white"
                    : "text-slate-500 hover:text-teal-500 focus-visible:ring-slate-300"
                )}
              >
                <span
                  className={clsx(
                    "flex h-11 w-11 items-center justify-center rounded-full border bg-white text-slate-500 transition-all duration-200",
                    isActive
                      ? "border-teal-200 text-teal-600 shadow-glow"
                      : "border-transparent group-hover:border-teal-100 group-hover:text-teal-500"
                  )}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold tracking-wide">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
