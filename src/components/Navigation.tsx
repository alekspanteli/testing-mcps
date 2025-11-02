"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-sm border-b border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link
              href="/"
              className={`text-lg font-semibold transition-colors ${
                pathname === "/"
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-black dark:text-zinc-50 hover:text-blue-600 dark:hover:text-blue-400"
              }`}
            >
              Home
            </Link>
            <Link
              href="/blog"
              className={`text-lg font-semibold transition-colors ${
                pathname.startsWith("/blog")
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-black dark:text-zinc-50 hover:text-blue-600 dark:hover:text-blue-400"
              }`}
            >
              Blog
            </Link>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}

