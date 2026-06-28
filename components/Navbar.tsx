import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="text-lg font-extrabold text-indigo-600 hover:text-indigo-700 transition-colors"
        >
          상식 퀴즈
        </Link>
        <Link
          href="/leaderboard"
          className="flex items-center gap-1.5 text-sm font-semibold text-gray-600 hover:text-indigo-600 px-3 py-1.5 rounded-full hover:bg-indigo-50 transition-colors"
        >
          <span>🏆</span>
          <span>순위</span>
        </Link>
      </div>
    </nav>
  );
}
