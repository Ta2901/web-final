/* 페이지: 박스오피스(boxoffice.html)   만든 사람: Ta2901
   맡은 기능: 필수 6 KOBIS 박스오피스 + TMDB 영화 포스터 매칭
   수업 밖 문법: 없음(있으면 그 줄 위에 // 출처: 주석)
   생성형 AI 사용 기록: 있음 / README.md의 생성형 AI 사용 내역 참고 */

async function loadBoxOffice() {
  const list = document.getElementById("boxoffice");
  setState(list, "loading", "어제 박스오피스를 불러오는 중입니다.");
  try {
    const data = await fetchJSON(kobisUrl("boxoffice/searchDailyBoxOfficeList", { targetDt: yesterday() }));
    setState(list, "done", "");
    renderBoxOffice(data.boxOfficeResult.dailyBoxOfficeList);
  } catch (err) {
    setState(list, "error", "박스오피스를 불러오지 못했습니다(" + err.message + ")");
  }
}
loadBoxOffice();

// renderBoxOffice : KOBIS box office array ⇒ draw the ranking list (no return value)
function renderBoxOffice(movies) {
  const list = document.getElementById("boxoffice");
  let html = "";
  for (const m of movies) {
    html += `
      <li class="bo-item">
        <span class="bo-rank">${escapeHTML(m.rank)}</span>
        <div class="bo-poster"><div class="poster-fallback">${escapeHTML(m.movieNm[0])}</div></div>
        <div class="bo-info">
          <h2>${escapeHTML(m.movieNm)}</h2>
          <p>개봉 ${escapeHTML(m.openDt.trim() || "정보 없음")}</p>
          <p>누적 관객 ${formatNumber(m.audiAcc)}명(어제 ${formatNumber(m.audiCnt)}명)</p>
          <p class="bo-change">순위 변동 ${changeText(m)}</p>
        </div>
      </li>`;
  }
  list.innerHTML = html;
  if (movies.length === 0) {
    setState(list, "empty", "어제 박스오피스 자료가 없습니다.");
  }
  matchPosters(movies);
}

// formatNumber : number (or numeric string) ⇒ string with thousands separators
function formatNumber(n) {
  return Number(n).toLocaleString("ko-KR");
}

// changeText : one box office movie ⇒ rank change text (new NEW, up ▲, down ▼, same -)
function changeText(m) {
  if (m.rankOldAndNew === "NEW") {
    return "NEW";
  }
  const n = Number(m.rankInten);
  if (n > 0) {
    return "▲ " + n;
  }
  if (n < 0) {
    return "▼ " + (-n);
  }
  return "-";
}

// matchPosters : KOBIS box office array ⇒ search TMDB for each movie and fill in the poster (required 6, no return value)
async function matchPosters(movies) {
  const boxes = document.querySelectorAll(".bo-poster");
  for (let i = 0; i < movies.length; i++) {
    const m = movies[i];
    try {
      // 1. Find: search TMDB by movie name
      const data = await fetchJSON(tmdbUrl("search/movie", { query: m.movieNm }));
      const year = m.openDt.trim().slice(0, 4);
      let found = null;
      for (const r of data.results) {
        // 2. Pick: only results that have a poster
        if (!r.poster_path) continue;
        // 3. Check: result with the same release year (if year unknown, first result with a poster)
        if (year === "" || (r.release_date || "").slice(0, 4) === year) {
          found = r;
          break;
        }
      }
      // 4. Insert: if found, replace the fallback cover with the poster; otherwise keep the fallback
      if (found !== null && boxes[i]) {
        boxes[i].innerHTML = `<img class="poster" src="${posterUrl(found.poster_path, "w342")}" alt="${escapeHTML(m.movieNm)} 포스터">`;
      }
    } catch (err) {
      // On error, keep the fallback cover
    }
  }
}
