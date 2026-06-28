'use client';

import { useReducer, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import questions from '@/data/questions';
import ProgressBar from '@/components/ProgressBar';
import { shuffle, getGrade } from '@/lib/utils';
import { Category, QuizState, QuizAction } from '@/types';

// ── constants ─────────────────────────────────────────────────────────────────

const PREFIXES = ['①', '②', '③', '④'] as const;

// ── reducer ───────────────────────────────────────────────────────────────────

const initial: QuizState = {
  questions: [],
  currentIndex: 0,
  selectedOption: null,
  score: 0,
  wrongs: [],
  phase: 'answering',
};

function reducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'INIT':
      return { ...initial, questions: action.payload };

    case 'SELECT': {
      if (state.phase !== 'answering') return state;
      const q = state.questions[state.currentIndex];
      const isCorrect = action.payload === q.answer;
      return {
        ...state,
        selectedOption: action.payload,
        score: isCorrect ? state.score + 1 : state.score,
        wrongs: isCorrect
          ? state.wrongs
          : [
              ...state.wrongs,
              {
                question: q.question,
                yourAnswer: q.options[action.payload],
                correctAnswer: q.options[q.answer],
                category: q.category,
              },
            ],
        phase: 'feedback',
      };
    }

    case 'NEXT': {
      if (state.phase !== 'feedback') return state;
      return {
        ...state,
        currentIndex: state.currentIndex + 1,
        selectedOption: null,
        phase: 'answering',
      };
    }

    default:
      return state;
  }
}

// ── component ─────────────────────────────────────────────────────────────────

export default function QuizPage() {
  const router = useRouter();
  const { category } = useParams<{ category: string }>();
  const decoded = decodeURIComponent(category);

  const [state, dispatch] = useReducer(reducer, initial);

  useEffect(() => {
    const pool =
      decoded === 'all'
        ? questions
        : questions.filter((q) => q.category === (decoded as Category));
    dispatch({ type: 'INIT', payload: shuffle(pool) });
  }, [decoded]);

  const current = state.questions[state.currentIndex];
  const isLast = state.currentIndex + 1 >= state.questions.length;
  const isFeedback = state.phase === 'feedback';

  function handleSelect(idx: number) {
    dispatch({ type: 'SELECT', payload: idx });
  }

  function handleNext() {
    if (isLast) {
      const pct = Math.round((state.score / state.questions.length) * 100);
      const grade = getGrade(pct);
      // 오답 데이터를 sessionStorage에 저장 (URL에는 요약만 전달)
      sessionStorage.setItem('quiz_wrongs', JSON.stringify(state.wrongs));
      sessionStorage.setItem(
        'quiz_result',
        JSON.stringify({ category: decoded, score: state.score, total: state.questions.length, pct, grade, timestamp: Date.now() }),
      );
      const params = new URLSearchParams({
        category: decoded,
        score: String(state.score),
        total: String(state.questions.length),
        pct: String(pct),
        grade,
      });
      router.push(`/result?${params.toString()}`);
    } else {
      dispatch({ type: 'NEXT' });
    }
  }

  if (!current) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        문항을 불러오는 중...
      </div>
    );
  }

  function getOptionClass(idx: number): string {
    const base =
      'flex items-center gap-3 w-full text-left px-5 py-4 rounded-xl border-2 font-medium transition-colors duration-100 disabled:cursor-default';
    if (state.phase === 'answering') {
      return `${base} border-gray-200 bg-white hover:border-indigo-400 hover:bg-indigo-50 cursor-pointer`;
    }
    if (idx === current.answer) {
      return `${base} border-green-500 bg-green-50 text-green-800`;
    }
    if (idx === state.selectedOption) {
      return `${base} border-red-400 bg-red-50 text-red-700`;
    }
    return `${base} border-gray-100 bg-gray-50 text-gray-300`;
  }

  const answeredCount = isFeedback ? state.currentIndex + 1 : state.currentIndex;

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl">

        {/* Header: 카테고리 뱃지 + 현재 점수 */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
            {decoded === 'all' ? '전체' : decoded}
          </span>
          <span className="text-sm text-gray-500">
            점수{' '}
            <span className="font-bold text-indigo-600">{state.score}</span>
            {' '}/ {answeredCount}
          </span>
        </div>

        {/* ProgressBar + N / 전체 텍스트 */}
        <div className="mb-8">
          <ProgressBar value={state.currentIndex} max={state.questions.length} />
          <p className="text-right text-xs text-gray-400 mt-1">
            {state.currentIndex + 1} / {state.questions.length}
          </p>
        </div>

        {/* 문제 카드 */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6">
          <p className="text-xs text-gray-400 mb-3">Q{state.currentIndex + 1}</p>
          <h2 className="text-xl font-bold text-gray-900 leading-relaxed">{current.question}</h2>
        </div>

        {/* 보기 버튼 */}
        <div className="flex flex-col gap-3 mb-6">
          {current.options.map((opt, idx) => (
            <button
              key={idx}
              disabled={isFeedback}
              onClick={() => handleSelect(idx)}
              className={getOptionClass(idx)}
            >
              <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-base font-bold text-gray-500">
                {PREFIXES[idx]}
              </span>
              <span>{opt}</span>
            </button>
          ))}
        </div>

        {/* 피드백 영역 */}
        {isFeedback && (
          <div>
            <div
              className={`rounded-xl p-4 mb-4 text-sm leading-relaxed border ${
                state.selectedOption === current.answer
                  ? 'bg-green-50 text-green-800 border-green-200'
                  : 'bg-red-50 text-red-800 border-red-200'
              }`}
            >
              <span className="font-bold mr-1">
                {state.selectedOption === current.answer ? '✅ 정답!' : '❌ 오답'}
              </span>
              {current.explanation}
            </div>
            <button
              onClick={handleNext}
              className="w-full py-4 rounded-xl bg-indigo-600 text-white font-semibold text-lg hover:bg-indigo-700 active:scale-95 transition-all duration-150"
            >
              {isLast ? '결과 보기' : '다음 문제 →'}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
