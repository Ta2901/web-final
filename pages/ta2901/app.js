/* 페이지: 플러스원(pages/ta2901/index.html)   만든 사람: Ta2901
   맡은 기능: 플러스원 페이지(쓰는 API: OMDb API, OMDB_KEY)
   수업 밖 문법: 없음(있으면 그 줄 위에 // 출처: 주석)
   생성형 AI 사용 기록: 있음 / 내 사이트 README.md의 생성형 AI 사용 내역 참고 */

const result = document.getElementById("result");
const detail = document.getElementById("detail");

// omdbUrl : params object ⇒ OMDb request URL with the key (values wrapped with encodeURIComponent)
function omdbUrl(params) {
  let url = "https://www.omdbapi.com/?apikey=" + encodeURIComponent(getKey("OMDB_KEY"));
  for (const name in params) {
    url += "&" + name + "=" + encodeURIComponent(params[name]);
  }
  return url;
}

// posterHTML : one OMDb movie ⇒ <img> or fallback cover (first letter of title). OMDb returns "N/A" when there is no poster
function posterHTML(m) {
  if (!m.Poster || m.Poster === "N/A") {
    return `<div class="poster-fallback">${escapeHTML(m.Title[0])}</div>`;
  }
  return `<img class="poster" src="${escapeHTML(m.Poster)}" alt="${escapeHTML(m.Title)} 포스터">`;
}

// loadSearch : keyword ⇒ draw OMDb search results as cards
async function loadSearch(keyword) {
  if (getKey("OMDB_KEY") === "") {
    setState(result, "error", "이 폴더의 keys.js에 OMDB_KEY가 없습니다");
    return;
  }
  detail.innerHTML = "";
  setState(detail, "done", "");
  result.innerHTML = "";
  setState(result, "loading", "\"" + keyword + "\" 검색 중입니다.");
  try {
    const data = await fetchJSON(omdbUrl({ s: keyword, type: "movie" }));
    if (data.Response === "False") {
      if (data.Error === "Movie not found!") {
        setState(result, "empty", "\"" + keyword + "\"(으)로 찾은 영화가 없습니다. 영어 제목으로 검색해 보세요.");
      } else {
        setState(result, "error", "검색하지 못했습니다(" + data.Error + ")");
      }
      return;
    }
    setState(result, "done", "");
    let html = "";
    for (const m of data.Search) {
      html += `
        <article class="omdb-card" data-id="${escapeHTML(m.imdbID)}">
          ${posterHTML(m)}
          <div class="info">
            <h3>${escapeHTML(m.Title)}</h3>
            <p class="year">${escapeHTML(m.Year)}</p>
          </div>
        </article>`;
    }
    result.innerHTML = html;
  } catch (err) {
    setState(result, "error", "검색하지 못했습니다(" + err.message + ", 키가 맞는지 확인하세요)");
  }
}

// loadDetail : IMDb id ⇒ draw 3 ratings, director, awards in the detail box (second request)
async function loadDetail(imdbId) {
  detail.innerHTML = "";
  setState(detail, "loading", "평점을 불러오는 중입니다.");
  try {
    const m = await fetchJSON(omdbUrl({ i: imdbId, plot: "short" }));
    if (m.Response === "False") {
      setState(detail, "error", "평점을 불러오지 못했습니다(" + m.Error + ")");
      return;
    }
    setState(detail, "done", "");
    let ratings = "";
    for (const r of m.Ratings || []) {
      ratings += `<li><span>${escapeHTML(r.Source)}</span> <strong>${escapeHTML(r.Value)}</strong></li>`;
    }
    if (ratings === "") ratings = "<li>평점 정보 없음</li>";
    let awards = "수상 정보 없음";
    if (m.Awards && m.Awards !== "N/A") awards = m.Awards;
    detail.innerHTML = `
      ${posterHTML(m)}
      <div class="info">
        <h2>${escapeHTML(m.Title)} (${escapeHTML(m.Year)})</h2>
        <p class="meta">감독 ${escapeHTML(m.Director)}, ${escapeHTML(m.Runtime)}, ${escapeHTML(m.Genre)}</p>
        <ul class="ratings">${ratings}</ul>
        <p class="awards">수상: ${escapeHTML(awards)}</p>
        <p>${escapeHTML(m.Plot)}</p>
      </div>`;
    detail.scrollIntoView({ behavior: "smooth" });
  } catch (err) {
    setState(detail, "error", "평점을 불러오지 못했습니다(" + err.message + ")");
  }
}

// ===== Events =====
document.getElementById("q").addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const keyword = e.target.value.trim();
  if (keyword === "") return;
  loadSearch(keyword);
});

result.addEventListener("click", (e) => {
  const card = e.target.closest(".omdb-card");
  if (!card) return;
  loadDetail(card.getAttribute("data-id"));
});

// On first load: show results for a sample keyword
document.getElementById("q").value = "Parasite";
loadSearch("Parasite");
