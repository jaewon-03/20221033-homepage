# 모바일통합구현 실습 페이지 모음

| 폴더 | 페이지 |
|---|---|
| `project/` | 🍽️ 음식추천 — 오늘 뭐 먹지? (텀 프로젝트) |
| `11rd/` | 🌤️ 날씨정보 — 하루날씨 |
| `11rd-1/` | 🎬 영화정보 — 별빛무비 |
| `12rd/` | 🚌 버스도착정보 — 경기 버스 도착 정보 |
| `14rd/` | 🧭 관광정보 — 경기 여행 가이드 |

각 페이지 메뉴의 **🔗 다른 페이지** 버튼으로 나머지 4개 페이지로 이동할 수 있습니다.

- 사이트 주소: https://20221033-homepage.vercel.app (첫 주소는 음식추천으로 이동)
- API 키(`11rd-1/js/config.js`, `12rd/js/config.js`, `14rd/js/config.js`)는 저장소에 올리지 않고, 배포할 때 `vercel-build.js`가 Vercel 환경 변수(`BUS_API_KEY`, `GG_API_KEY`, `TOUR_API_KEY`, `KOBIS_API_KEY`, `TMDB_API_KEY`)로 만듭니다.
