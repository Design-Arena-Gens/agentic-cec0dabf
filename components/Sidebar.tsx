"use client";
import Link from 'next/link';
import { HeartPulse, Dumbbell, Salad, GraduationCap, BookOpenCheck, Bell, LayoutDashboard } from 'lucide-react';
import { usePathname } from 'next/navigation';

const items = [
  { href: '/', label: '???? ??????', icon: LayoutDashboard },
  { href: '#health', label: '?????', icon: HeartPulse },
  { href: '#fitness', label: '???????', icon: Dumbbell },
  { href: '#nutrition', label: '???????', icon: Salad },
  { href: '#education', label: '???????', icon: GraduationCap },
  { href: '#learning', label: '?????? ??????', icon: BookOpenCheck },
  { href: '#alerts', label: '?????????', icon: Bell },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="sticky top-4 h-max w-full sm:w-64 space-y-2">
      <div className="card p-4">
        <div className="text-xl font-bold">Hamuza</div>
        <div className="text-sm text-gray-500 dark:text-gray-400">???? ?????? ?????????</div>
      </div>
      <nav className="card p-2 divide-y divide-gray-100/60 dark:divide-gray-800/60">
        <ul className="py-2">
          {items.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link href={href} className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800">
                <Icon className="h-5 w-5"/>
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="hidden sm:block text-xs text-gray-500 dark:text-gray-400 text-center">? {new Date().getFullYear()} Hamuza</div>
    </aside>
  );
}
