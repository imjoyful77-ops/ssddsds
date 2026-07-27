# MBTI & 기분 맞춤 음식 추천 웹앱

Vercel 서버리스 함수 및 Google Gemini API (`gemini-3.1-flash-lite`)를 활용한 맞춤형 음식 추천 웹 애플리케이션입니다.

## 📁 프로젝트 구조
```text
my-mbti-food/
├── index.html         # 프론트엔드 UI 및 API 호출 로직
├── package.json       # 프로젝트 설정
├── vercel.json        # Vercel 라우팅 및 서버리스 설정
└── api/
    └── generate.js    # Gemini API 호출 서버리스 엔드포인트
```

## 🚀 배포 방법 (Vercel)

1. ZIP 파일의 압축을 해제합니다.
2. [Vercel](https://vercel.com)에 로그인 후 해당 폴더를 연결하거나 `vercel` CLI를 통해 배포합니다.
3. Vercel 프로젝트 설정(`Project Settings` -> `Environment Variables`)에서 환경변수를 설정합니다:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** Google Gemini API 키
4. 배포 완료 후 제공되는 URL에서 웹앱을 테스트합니다.
