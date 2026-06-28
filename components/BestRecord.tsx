'use client';

import { useEffect, useState } from 'react';
import { getBestRecord } from '@/lib/ranking';
import { RankRecord } from '@/types';

export default function BestRecord() {
  const [best, setBest] = useState<RankRecord | null>(null);

  useEffect(() => {
    setBest(getBestRecord());
  }, []);

  if (!best) return null;

  return (
    <div className="flex items-center justify-center gap-1.5 text-sm text-gray-500 bg-white border border-gray-100 rounded-xl px-4 py-2.5 mb-6 shadow-sm">
      <span>🥇</span>
      <span>
        내 최고 기록:{' '}
        <strong className="text-gray-700">{best.category}</strong>{' '}
        {best.score}/{best.total} ({best.pct}%) · {best.grade}등급
      </span>
    </div>
  );
}
