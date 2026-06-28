'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { getTopN, clearRanks } from '@/lib/ranking';
import { RankRecord } from '@/types';

// ── 상수 ──────────────────────────────────────────────────────────────────────

const TABS = ['전체', '한국사', '과학', '지리', '일반상식', '전체도전'] as const;
type Tab = (typeof TABS)[number];

const GRADE_COLOR: Record<string, string> = {
  S: 'text-purple-700 bg-purple-100',
  A: 'text-green-700  bg-green-100',
  B: 'text-yellow-700 bg-yellow-100',
  C: 'text-red-700    bg-red-100',
};

const MEDAL_STYLE = [
  'bg-yellow-400 text-white',  // 1위 금
  'bg-gray-300   text-white',  // 2위 은
  'bg-amber-600  text-white',  // 3위 동
];

function formatDate(ts: number): string {
  const d = new Date(ts);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

// ── 순위 행 ───────────────────────────────────────────────────────────────────

function RankRow({ record, rank }: { record: RankRecord; rank: number }) {
  const isMedal = rank <= 3;
  return (
    <div className="flex items-center gap-3 bg-white rounded-xl border border-gray-100 shadow-sm px-4 py-3.5">
      {/* 순위 배지 */}
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-extrabold
          ${isMedal ? MEDAL_STYLE[rank - 1] : 'bg-gray-100 text-gray-500'}`}
      >
        {rank}
      </div>

      {/* 닉네임 + 메타 */}
      <div className="flex-1 min-w-0">
        <p className="font-bold text-gray-900 text-sm truncate">{record.nickname}</p>
        <p className="text-xs text-gray-400 mt-0.5">
          {record.category} · {formatDate(record.timestamp)}
        </p>
      </div>

      {/* 점수 + 등급 */}
      <div className="text-right flex-shrink-0">
        <p className="text-sm font-bold text-gray-800">
          {record.score}/{record.total}
          <span className="text-xs text-gray-400 ml-1">({record.pct}%)</span>
        </p>
        <span
          className={`inline-block mt-0.5 text-xs font-bold px-1.5 py-0.5 rounded ${GRADE_COLOR[record.grade]}`}
        >
          {record.grade}
        </span>
      </div>
    </div>
  );
}

// ── 페이지 ────────────────────────────────────────────────────────────────────

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>('전체');
  const [records, setRecords] = useState<RankRecord[]>([]);

  const load = useCallback(() => {
    setRecords(getTopN(activeTab));
  }, [activeTab]);

  useEffect(() => {
    load();
  }, [load]);

  function handleClear() {
    if (!window.confirm('모든 기록을 삭제하시겠습니까?')) return;
    clearRanks();
    setRecords([]);
  }

  return (
    <main className="min-h-[calc(100vh-3.5rem)] px-4 py-10">
      <div className="max-w-xl mx-auto">

        {/* 헤더 */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-extrabold text-gray-900">🏆 리더보드</h1>
          <button
            onClick={handleClear}
            className="text-xs text-red-400 hover:text-red-600 border border-red-200 hover:border-red-400 px-3 py-1.5 rounded-full transition-colors"
          >
            기록 초기화
          </button>
        </div>

        {/* 카테고리 탭 */}
        <div className="flex gap-2 flex-wrap mb-6">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                activeTab === tab
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white text-gray-500 border border-gray-200 hover:border-indigo-300 hover:text-indigo-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* 순위 목록 */}
        {records.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-4xl mb-3">📭</p>
            <p className="font-medium">아직 기록이 없어요</p>
            <p className="text-sm mt-1">퀴즈를 완료하고 순위를 등록해 보세요!</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3 mb-8">
            {records.map((r, i) => (
              <RankRow key={r.id} record={r} rank={i + 1} />
            ))}
          </div>
        )}

        {/* 홈으로 */}
        <Link
          href="/"
          className="flex items-center justify-center w-full py-3.5 rounded-xl border border-gray-200 bg-white text-gray-700 font-semibold text-sm hover:bg-gray-50 transition-colors"
        >
          홈으로 돌아가기
        </Link>
      </div>
    </main>
  );
}
