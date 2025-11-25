"use client";
import ThemeToggle from './ThemeToggle';

export default function Header() {
  return (
    <header className="flex items-center justify-between gap-4 py-4">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">?????? ?? ?? Hamuza</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">???? ?????: ???? ?????? ?????? ???????.</p>
      </div>
      <ThemeToggle />
    </header>
  );
}
