import Link from 'next/link';
import CategoryCard from '@/components/CategoryCard';
import BestRecord from '@/components/BestRecord';
import { Category } from '@/types';

const CATEGORIES: { name: Category; icon: string; count: number }[] = [
  { name: '한국사', icon: '🏯', count: 10 },
  { name: '과학',   icon: '🔬', count: 10 },
  { name: '지리',   icon: '🌍', count: 10 },
  { name: '일반상식', icon: '💡', count: 10 },
];

export default function HomePage() {
  return (
    <main className="min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">

        {/* 타이틀 + 순위 보기 버튼 */}
        <div className="relative text-center mb-3">
          <Link
            href="/leaderboard"
            className="absolute right-0 top-1 flex items-center gap-1 text-sm font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-full transition-colors"
          >
            <span>🏆</span>
            <span>순위 보기</span>
          </Link>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">상식 퀴즈</h1>
          <p className="text-gray-500">카테고리를 선택하거나 전체 도전을 시작하세요</p>
        </div>

        {/* 내 최고 기록 (있을 때만 표시) */}
        <BestRecord />

        {/* 카테고리 그리드 */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {CATEGORIES.map((cat) => (
            <CategoryCard key={cat.name} name={cat.name} icon={cat.icon} count={cat.count} />
          ))}
        </div>

        {/* 전체 도전 버튼 */}
        <Link
          href="/quiz/all"
          className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-indigo-600 text-white text-lg font-semibold hover:bg-indigo-700 active:scale-95 transition-all duration-200 shadow-md"
        >
          <span>🎯</span>
          <span>전체 도전 (40문항)</span>
        </Link>
      </div>
    </main>
  );
}
