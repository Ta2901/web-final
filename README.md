# 영화 플러스원
- 한 줄 소개 : 지금 상영 중인 영화와 어제 박스오피스, 해외 평점을 한곳에서 보여 주는 사이트(볼 영화를 고르는 관객에게)
- 만든 사람 : NGUYEN SI TUAN ANH(ta2901)
- 사이트 주소 : https://ta2901.github.io/web-final/
- 저장소 주소 : https://github.com/Ta2901/web-final
- Velog 글 : https://velog.io/@ta2901
- 키 관리 : 키는 keys.js에 적어 저장소에 함께 올립니다(공개). 브라우저가 부르는 키는 어떻게 해도 배포 사이트에서 보이므로 무료 교육용 키만 씁니다.

## 페이지
| 페이지 | 파일 | 보여 주는 것 |
|---|---|---|
| 보드 | index.html, board.js, board.css | TMDB 상영 중 영화 카드, 제목 검색, 정렬(평점, 최신 개봉, 제목), 찜과 찜 모두 지우기 |
| 박스오피스 | boxoffice.html, boxoffice.js, boxoffice.css | KOBIS 어제 박스오피스 10편(순위, 관객 수, 순위 변동)과 TMDB 포스터 |
| 상세 | detail.html, detail.js, detail.css | 영화 한 편의 포스터, 개봉일, 평점, 줄거리와 목록에 없던 장르, 상영시간, 한 줄 소개 |
| 플러스원 | pages/ta2901/ | 해외 평점 찾기: OMDb로 영어 제목 검색, IMDb·로튼 토마토·메타크리틱 평점과 수상 내역 |

## 사용 API
| API | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 쓰는 페이지 |
|---|---|---|---|---|
| TMDB | The Movie Database | https://api.themoviedb.org/3/movie/now_playing?api_key=KEY&language=ko-KR&region=KR | TMDB_KEY | 보드, 상세, 박스오피스(포스터) |
| KOBIS | 영화진흥위원회 | https://www.kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=KEY&targetDt=YYYYMMDD | KOBIS_KEY | 박스오피스 |
| OMDb API | OMDb(omdbapi.com) | https://www.omdbapi.com/?apikey=KEY&s=Inception&type=movie | OMDB_KEY | 플러스원 |

## 기능 확인표
| 기능 | 상태(완성, 일부, 없음) | 시연 방법 |
|---|---|---|
| 1 TMDB 실시간 목록 | 완성 | 보드를 열면 상영 중 영화 카드가 보임 |
| 2 요청을 바꾸는 검색 | 완성 | 검색창에 제목 입력 후 Enter ⇒ search/movie 결과, 비우고 Enter ⇒ 상영 중 목록 |
| 3 정렬 2가지 | 완성 | 정렬 상자에서 평점순, 최신 개봉순, 제목 가나다순 선택 |
| 4 상세 두 번째 호출(목록에 없던 정보 2개) | 완성 | 카드 클릭 ⇒ detail.html에서 장르, 상영시간, 한 줄 소개 |
| 5 찜과 찜 모두 지우기 | 완성 | ♥ 눌러 찜(새로고침해도 유지), 찜 모두 지우기 버튼 |
| 6 KOBIS 박스오피스 + TMDB 영화 포스터 매칭 | 완성 | 박스오피스 메뉴 ⇒ 순위 목록이 뜬 뒤 포스터가 한 편씩 채워짐 |
| 플러스원 페이지(키가 필요한 API) | 완성 | 내 플러스원 메뉴 ⇒ 영어 제목 검색 ⇒ 카드 클릭 시 평점 3종 |
| 도전 과제(했다면 이름) | 없음 | |

## 주고받은 페이지
보낸 PR(아웃바운드: 내 플러스원을 받아 간 사람)

| 받아 간 사람 아이디 | PR 링크 |
|---|---|
| | |

받은 PR(인바운드: 내 사이트 메뉴에 단 동료 페이지)

| 보낸 사람 아이디 | 페이지 이름 | PR 링크 |
|---|---|---|
| | | |

## 첫 사용자 의견과 고친 것
- 받은 의견 3줄 :
- 고친 것 1개 :

## 생성형 AI 사용 내역 (없으면 "없음")
- 2026-12-01~02, 기말 프로젝트 필수 2, 4, 5, 6과 고지 페이지 코드 작성 요청, 코드와 문구 초안 받음, 채택(내가 읽고 이해한 뒤 수정), board.js, detail.js, boxoffice.js, about.html, index.html, 각 CSS
- 2026-12-02, 플러스원 페이지(OMDb) 코드 작성 요청, 코드와 README 초안 받음, 채택(내가 읽고 이해한 뒤 수정), pages/ta2901/
