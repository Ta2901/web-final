/* 페이지: 보드(index.html)   만든 사람: Ta2901
   맡은 기능: 필수 1 실시간 목록, 2 요청을 바꾸는 검색, 3 정렬 2가지, 5 찜과 찜 모두 지우기
   수업 밖 문법: 없음(있으면 그 줄 위에 // 출처: 주석)
   생성형 AI 사용 기록: 없음 / 있으면 README.md의 생성형 AI 사용 내역에 */
// sortBy : array, key name, descending? ⇒ new sorted array (original unchanged)
function sortBy(list, key, desc) {
  const copy = [...list];
  copy.sort((a, b) => {
    if (typeof a[key] === "string") return a[key].localeCompare(b[key]);
    return a[key] - b[key];
  });
  if (desc) copy.reverse();
  return copy;
}

let movies = [];
const liked = loadLiked();

const board = document.querySelector(".board");

// posterHTML : movie, size ⇒ <img> or fallback cover HTML
function posterHTML(m, size) {
  if (m.poster === null) return `<div class="poster-fallback">${escapeHTML(m.title[0])}</div>`;
  return `<img class="poster" src="${posterUrl(m.poster, size)}" alt="${escapeHTML(m.title)} 포스터">`;
}

// renderCards : movie array ⇒ create cards on the board
function renderCards(list) {
  board.innerHTML = "";
  for (const m of list) {
    const card = document.createElement("article");
    card.className = "card";
    if (m.rating >= 8) card.classList.add("hot");
    if (m.poster === null) card.classList.add("no-poster");
    card.setAttribute("data-type", m.type);
    card.setAttribute("data-id", m.id);
    let heart = "like";
    if (liked.includes(m.id)) heart = "like liked";
    let rating = "평점 없음";
    if (m.rating > 0) rating = m.rating.toFixed(1);
    card.innerHTML = `
      ${posterHTML(m, "w342")}
      <span class="badge">${rating}</span>
      <div class="info">
        <h3>${escapeHTML(m.title)}</h3>
        <p class="year">${m.year || "개봉일 미정"}</p>
        <button class="${heart}" type="button">♥</button>
      </div>`;
    board.appendChild(card);
  }
  document.getElementById("count").textContent = list.length + "편";
  document.getElementById("likeCount").textContent = liked.length;
  if (list.length === 0) setState(board, "empty", "조건에 맞는 영화가 없습니다.");
  else setState(board, "done", "");
}

// getView : none ⇒ new array of the current list sorted by the sort box
function getView() {
  const key = document.getElementById("sort").value;
  return sortBy(movies, key, key !== "title");
}
// refresh : none ⇒ redraw with the current conditions
function refresh() {
  renderCards(getView());
}
// toggleLike : movie id ⇒ add/remove in the liked array, save, then redraw
function toggleLike(id) {
  const i = liked.indexOf(id);
  if (i === -1) liked.push(id);
  else liked.splice(i, 1);
  saveLiked(liked);
  refresh();
}

// loadNowPlaying : none ⇒ load and draw TMDB now-playing list (required 1)
async function loadNowPlaying() {
  setState(board, "loading", "영화 목록을 불러오는 중입니다.");
  try {
    const data = await fetchJSON(tmdbUrl("movie/now_playing", { region: "KR" }));
    setState(board, "done", "");
    movies = data.results.map(toMovie);
    refresh();
  } catch (err) {
    setState(board, "error", "목록을 불러오지 못했습니다(" + err.message + ")");
  }
}

// loadSearch : keyword ⇒ request TMDB search/movie and draw (required 2)
async function loadSearch(keyword) {
  setState(board, "loading", "\"" + keyword + "\" 검색 중입니다.");
  try {
    const data = await fetchJSON(tmdbUrl("search/movie", { query: keyword }));
    movies = data.results.map(toMovie);
    refresh();
  } catch (err) {
    movies = [];
    renderCards([]);
    setState(board, "error", "검색하지 못했습니다(" + err.message + ")");
  }
}

// ===== Events =====
document.getElementById("sort").addEventListener("change", refresh);
board.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;
  const id = Number(card.getAttribute("data-id"));
  if (e.target.closest(".like")) {
    toggleLike(id);
    return;
  }
  let url = "detail.html?id=" + id;
  if (getParam("sample") === "1") url += "&sample=1";
  location.href = url;
});

// Search box Enter: search if there is a keyword, empty ⇒ now-playing list (required 2)
document.getElementById("q").addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const keyword = e.target.value.trim();
  if (keyword === "") {
    loadNowPlaying();
  } else {
    loadSearch(keyword);
  }
});

// Clear all likes (required 5)
document.getElementById("clearLiked").addEventListener("click", () => {
  liked.splice(0, liked.length);
  saveLiked(liked);
  refresh();
});

loadNowPlaying();
