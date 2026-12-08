// Vercel이 배포할 때 실행하는 파일입니다. (vercel.json의 buildCommand)
// 1) 사이트 폴더 5개와 첫 화면(index.html)을 dist/ 폴더로 복사합니다.
// 2) Vercel 환경 변수에 넣어 둔 API 키로 11rd-1·12rd·14rd의 js/config.js를 만듭니다.
//    키는 GitHub(공개 저장소)에 올리지 않고 Vercel 설정에만 둡니다.
const fs = require("fs"); // 파일을 읽고 쓰는 Node.js 기본 기능입니다.
const path = require("path"); // 폴더 경로를 이어 붙이는 기본 기능입니다.

const OUT = "dist"; // 배포할 파일을 모을 폴더입니다.
const FOLDERS = ["project", "11rd", "11rd-1", "12rd", "14rd"]; // 음식추천·날씨·영화·버스·관광 폴더입니다.

fs.rmSync(OUT, { recursive: true, force: true }); // 예전에 만든 dist/가 있으면 지웁니다.
fs.mkdirSync(OUT); // 빈 dist/ 폴더를 만듭니다.
FOLDERS.forEach(function (folder) { // 폴더 5개를 하나씩
  fs.cpSync(folder, path.join(OUT, folder), { recursive: true }); // dist/ 안으로 통째로 복사합니다.
}); // 복사를 마칩니다.
fs.copyFileSync("index.html", path.join(OUT, "index.html")); // 첫 화면(음식추천으로 이동)도 복사합니다.
fs.copyFileSync("404.html", path.join(OUT, "404.html")); // 없는 주소로 들어왔을 때 보여 줄 안내 페이지도 복사합니다.

const busKey = process.env.BUS_API_KEY || ""; // 공공데이터포털 키입니다. (없으면 빈칸)
const ggKey = process.env.GG_API_KEY || ""; // 경기데이터드림 키입니다. (없으면 빈칸)
const tourKey = process.env.TOUR_API_KEY || busKey; // 한국관광공사 키입니다. (따로 없으면 공공데이터포털 키와 같음)
const kobisKey = process.env.KOBIS_API_KEY || ""; // 영화진흥위원회 키입니다. (없으면 영화 페이지는 11월 고정 자료로 동작)
const tmdbKey = process.env.TMDB_API_KEY || ""; // TMDB 키입니다. (영화 포스터·줄거리, 없으면 위키백과 → 색 포스터)

fs.writeFileSync(path.join(OUT, "11rd-1/js/config.js"), // 영화 페이지의 키 파일을 만듭니다.
  "const KOBIS_API_KEY = " + JSON.stringify(kobisKey) + ";\n" +
  "const TMDB_API_KEY = " + JSON.stringify(tmdbKey) + ";\n");

fs.writeFileSync(path.join(OUT, "12rd/js/config.js"), // 버스 페이지의 키 파일을 만듭니다.
  "const BUS_API_KEY = " + JSON.stringify(busKey) + ";\n");
fs.writeFileSync(path.join(OUT, "14rd/js/config.js"), // 관광 페이지의 키 파일을 만듭니다.
  "const GG_API_KEY = " + JSON.stringify(ggKey) + ";\n" +
  "const TOUR_API_KEY = " + JSON.stringify(tourKey) + ";\n");

// 키 값은 기록에 남기지 않고, 들어 있는지만 알려 줍니다.
console.log("BUS_API_KEY " + (busKey ? "있음" : "없음") + ", GG_API_KEY " + (ggKey ? "있음" : "없음") + ", TOUR_API_KEY " + (tourKey ? "있음" : "없음") + ", KOBIS_API_KEY " + (kobisKey ? "있음" : "없음") + ", TMDB_API_KEY " + (tmdbKey ? "있음" : "없음"));
