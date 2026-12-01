# 해외 평점 찾기
- 한 줄 소개 : 영어 영화 제목으로 검색해 IMDb, 로튼 토마토, 메타크리틱 평점과 수상 내역을 한눈에 보여 줍니다(해외 평가가 궁금한 영화 팬에게).
- 만든 사람 : ta2901

## 쓰는 API
| API 이름 | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 발급처와 승인 시간 |
|---|---|---|---|---|
| OMDb API | OMDb(Brian Fritz) | https://www.omdbapi.com/?apikey=KEY&s=Inception&type=movie , https://www.omdbapi.com/?apikey=KEY&i=tt1375666 | OMDB_KEY | https://www.omdbapi.com/apikey.aspx (FREE, 하루 1,000회), 이메일 인증 즉시 |

## 가져가는 법(받는 사람이 할 일)
1. 이 PR의 Files changed를 확인하고 리뷰 코멘트를 남긴 뒤 Merge합니다.
2. 내 config.js의 PAGES에 한 줄을 더합니다:<br>{ id: "ta2901", name: "해외 평점 찾기" },
3. 키는 이 폴더의 keys.js(만든 사람의 키)에 있어 따로 할 일이 없습니다.

## 출처
- OMDb API(https://www.omdbapi.com), 데이터 라이선스 CC BY-NC 4.0, 비상업적 교육용으로 사용
- 포스터 이미지는 OMDb 응답의 Poster 주소(Amazon 이미지 서버)를 그대로 불러옵니다
- 평점 출처: IMDb, Rotten Tomatoes, Metacritic(OMDb 응답의 Ratings)
