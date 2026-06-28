# 상식 퀴즈

한국사, 과학, 지리, 일반상식 4개 카테고리의 상식 퀴즈 앱입니다.  
카테고리별 10문항 또는 전체 40문항에 도전하고, 리더보드에 기록을 남겨보세요.

## 주요 기능

- 카테고리별 퀴즈 (한국사 / 과학 / 지리 / 일반상식) 및 전체 40문항 도전
- 즉시 피드백 (정답·오답 하이라이트 + 해설)
- 오답 노트: 틀린 문제 모아보기
- 등급 시스템: S(90%↑) / A(70%↑) / B(50%↑) / C
- 리더보드: 카테고리별 Top 10 순위, localStorage 영구 저장

## 로컬 실행

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 을 열어 확인합니다.

## 기술 스택

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- localStorage (순위 데이터 영구 저장)
- sessionStorage (퀴즈 세션 오답 데이터)

## 디렉터리 구조

```
app/
├── page.tsx              # 홈 (카테고리 선택 + 내 최고 기록)
├── quiz/[category]/      # 퀴즈 진행 화면
├── result/               # 결과 + 오답 노트 + 순위 등록
└── leaderboard/          # 리더보드 (카테고리 탭 + Top 10)
components/
├── Navbar.tsx            # 상단 네비바
├── CategoryCard.tsx      # 카테고리 선택 카드
├── ProgressBar.tsx       # 진행률 바
└── BestRecord.tsx        # 홈 내 최고 기록 표시
lib/
├── ranking.ts            # localStorage 순위 CRUD
└── utils.ts              # shuffle, getGrade
data/questions.ts         # 40문항 데이터
types/index.ts            # 공통 타입
```

## 빌드 & 배포

```bash
npm run build   # 프로덕션 빌드
npm run start   # 프로덕션 서버 실행
```

Vercel 배포 시 별도 설정 없이 `git push`만으로 자동 배포됩니다.
