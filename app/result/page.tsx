'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { WrongItem, Category } from '@/types';
import { saveRank } from '@/lib/ranking';

// ── 등급 설정 (S=보라, A=초록, B=노랑, C=빨강) ──────────────────────────────────

const GRADE_CONFIG = {
  S: { color: 'text-purple-700', bg: 'bg-purple-100', border: 'border-purple-300', message: '완벽합니다! 🏆' },
  A: { color: 'text-green-700',  bg: 'bg-green-100',  border: 'border-green-300',  message: '훌륭해요! 👏'       },
  B: { color: 'text-yellow-700', bg: 'bg-yellow-100', border: 'border-yellow-300', message: '잘 하셨어요! 😊'    },
  C: { color: 'text-red-700',    bg: 'bg-red-100',    border: 'border-red-300',    message: '다시 도전해 보세요! 💪' },
} as const;

// ── 결과 본문 ─────────────────────────────────────────────────────────────────

function ResultContent() {
  const router = useRouter();
  const params = useSearchParams();

  const category = params.get('category') ?? 'all';
  const score    = Number(params.get('score') ?? 0);
  const total    = Number(params.get('total') ?? 0);
  const pct      = Number(params.get('pct')   ?? 0);
  const grade    = (params.get('grade') ?? 'C') as keyof typeof GRADE_CONFIG;
  const cfg      = GRADE_CONFIG[grade] ?? GRADE_CONFIG.C;

  const displayCategory = category === 'all' ? '전체' : category;

  const [wrongs, setWrongs]         = useState<WrongItem[]>([]);
  const [nickname, setNickname]     = useState('');
  const [registered, setRegistered] = useState(false);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('quiz_wrongs');
      if (saved) setWrongs(JSON.parse(saved));
    } catch {}

    sessionStorage.setItem(
      'quiz_result',
      JSON.stringify({ category, score, total, pct, grade, timestamp: Date.now() }),
    );
  }, [category, grade, pct, score, total]);

  function handleRegister() {
    const name = nickname.trim().slice(0, 10);
    if (!name || registered) return;
    saveRank({
      id: crypto.randomUUID(),
      nickname: name,
      score,
      total,
      pct,
      grade: grade as 'S' | 'A' | 'B' | 'C',
      category: category === 'all' ? '전체도전' : (category as Category),
      timestamp: Date.now(),
    });
    setRegistered(true);
  }

  return (
    <main className="min-h-[calc(100vh-3.5rem)] px-4 py-10">
      <div className="max-w-xl mx-auto">

        {/* 타이틀 */}
        <h1 className="text-3xl font-extrabold text-gray-900 text-center mb-1">결과</h1>
        <p className="text-center text-gray-400 mb-8">{displayCategory} 카테고리</p>

        {/* 3개 요약 카드 */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 text-center">
            <p className="text-3xl font-extrabold text-indigo-600">
              {score}
              <span className="text-sm font-semibold text-gray-400">/{total}</span>
            </p>
            <p className="text-xs text-gray-400 mt-2">점수</p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 text-center">
            <p className="text-3xl font-extrabold text-gray-800">
              {pct}
              <span className="text-sm font-semibold text-gray-400">%</span>
            </p>
            <p className="text-xs text-gray-400 mt-2">정답률</p>
          </div>

          <div className={`rounded-2xl border shadow-sm p-5 text-center ${cfg.bg} ${cfg.border}`}>
            <p className={`text-3xl font-extrabold ${cfg.color}`}>{grade}</p>
            <p className="text-xs text-gray-500 mt-2">등급</p>
          </div>
        </div>

        <p className="text-center text-lg font-semibold text-gray-700 mb-8">{cfg.message}</p>

        {/* 닉네임 등록 */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-8">
          <p className="text-sm font-bold text-gray-700 mb-3">🏆 순위에 기록하기</p>
          <div className="flex gap-2">
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleRegister()}
              placeholder="닉네임 입력 (최대 10자)"
              maxLength={10}
              disabled={registered}
              className="flex-1 min-w-0 px-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 disabled:bg-gray-50 disabled:text-gray-400 transition"
            />
            <button
              onClick={handleRegister}
              disabled={registered || !nickname.trim()}
              className="shrink-0 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              순위 등록
            </button>
          </div>
          {registered && (
            <p className="text-sm text-green-600 font-medium mt-2.5 flex items-center gap-1">
              <span>✅</span>
              <span>순위에 등록되었습니다!</span>
            </p>
          )}
        </div>

        {/* 오답 노트 */}
        {wrongs.length > 0 ? (
          <section className="mb-10">
            <h2 className="text-lg font-bold text-gray-800 mb-4">
              오답 노트{' '}
              <span className="text-sm font-normal text-red-500">({wrongs.length}문제)</span>
            </h2>
            <div className="flex flex-col gap-4">
              {wrongs.map((w, i) => (
                <div key={i} className="bg-white rounded-xl border border-red-100 shadow-sm p-5">
                  <p className="text-sm font-bold text-gray-800 mb-3 leading-relaxed">
                    {i + 1}. {w.question}
                  </p>
                  <div className="flex flex-col gap-2 text-sm">
                    <div className="flex items-start gap-2">
                      <span className="shrink-0 font-semibold text-red-500 w-12">내 답</span>
                      <span className="text-red-700 bg-red-50 px-2 py-0.5 rounded leading-relaxed">
                        {w.yourAnswer}
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="shrink-0 font-semibold text-green-600 w-12">정답</span>
                      <span className="text-green-800 bg-green-50 px-2 py-0.5 rounded leading-relaxed">
                        {w.correctAnswer}
                      </span>
                    </div>
                    <span className="text-xs text-gray-400 mt-1">{w.category}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <div className="text-center py-8 text-green-600 font-medium mb-10">
            🎉 오답이 없습니다! 만점이에요!
          </div>
        )}

        {/* 하단 버튼 */}
        <div className="flex flex-col gap-3">
          <button
            onClick={() => router.push(`/quiz/${encodeURIComponent(category)}`)}
            className="w-full py-4 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 active:scale-95 transition-all duration-150"
          >
            다시 풀기
          </button>
          <button
            onClick={() => router.push('/')}
            className="w-full py-4 rounded-xl bg-white border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 active:scale-95 transition-all duration-150"
          >
            홈으로
          </button>
        </div>
      </div>
    </main>
  );
}

// ── page export ───────────────────────────────────────────────────────────────

export default function ResultPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-gray-400">
          결과 불러오는 중...
        </div>
      }
    >
      <ResultContent />
    </Suspense>
  );
}
