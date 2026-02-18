# HTML 이력서 웹사이트 (Vite)

이 프로젝트는 **PDF를 렌더링하지 않는** 순수 **HTML/CSS 기반 이력서 웹사이트**다. `public/resume.pdf`는 레이아웃/내용 확인을 위한 참고용으로만 포함되어 있으며, 웹페이지에서는 불러오지 않는다.

## Requirements

- Node.js 18+ (npm 포함)

## Run (dev)

```bash
npm install
OPENAI_API_KEY=... npm run dev
```

Vite가 로컬 주소(보통 `http://localhost:5173`)를 연다.

`.env.local`을 새로 만들거나 수정했다면 dev 서버를 한 번 껐다가 다시 켜야 한다.

## Build / Preview (static deploy)

```bash
npm run build
OPENAI_API_KEY=... npm run preview
```

빌드 결과는 `dist/`에 생성된다. `npm run preview`는 `dist/`를 서빙하면서 채팅용 `/api/chat`도 함께 제공하는 간단한 Node 서버를 실행한다.

## 내용 수정

- 이력서 내용은 `/src/main.js`의 `resume` 객체를 수정하면 된다.
- 스타일은 `/src/style.css`에서 수정한다.

## PDF 파일(참고용)

- 참고 PDF를 교체하려면 `public/resume.pdf`를 바꾸면 된다.
- 단, 이 웹사이트는 PDF를 로딩/다운로드하지 않는다(요구사항: “PDF 끌고 오지 않기”).

## Features

- 반응형 2-column 레이아웃(모바일에서는 1-column)
- 인쇄(Print) 스타일 포함
- 섹션 앵커 네비게이션
- 우측 하단 미니 Q&A 채팅(로컬 `/api/chat` → OpenAI `gpt-4o`)

## Chat 설정

- OpenAI API 키는 **클라이언트에 넣지 않고**, 서버 환경변수 `OPENAI_API_KEY`로 설정한다.
- 예시: `.env.example`을 참고해서 `.env.local`을 만들거나, 실행 시 환경변수를 붙여서 실행한다.
- `.env.local`에는 따옴표를 넣지 않는다: `OPENAI_API_KEY=sk-...`
