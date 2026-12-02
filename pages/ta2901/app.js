  /* 페이지: 플러스원(pages/ta2901/index.html)   만든 사람: Ta2901
   맡은 기능: 플러스원 페이지(쓰는 API: OMDb API, OMDB_KEY)
   수업 밖 문법: 없음(있으면 그 줄 위에 // 출처: 주석)
   생성형 AI 사용 기록: 있음 / 내 사이트 README.md의 생성형 AI 사용 내역 참고 */


   let selectedMoods = [];

   const moodGenres = {
       happy: [35, 10751],
       sad: [18, 10749],
       thrilled: [53, 9648, 27],
       relaxed: [18, 35],
       adventure: [12, 14, 878],
       romantic: [10749, 35]
   };
   
   // Select multiple moods
   const moodCards = document.querySelectorAll(".mood");
   
   moodCards.forEach(card => {
   
       card.addEventListener("click", function () {
   
           const mood = this.dataset.mood;
   
           // If already selected, remove it
           if (selectedMoods.includes(mood)) {
   
               selectedMoods = selectedMoods.filter(
                   item => item !== mood
               );
   
               this.classList.remove("selected");
   
           } else {
   
               // Add new mood
               selectedMoods.push(mood);
   
               this.classList.add("selected");
           }
   
           console.log("Selected moods:", selectedMoods);
   
       });
   
   });
   
   // Search movies
   document.getElementById("find-button")
       .addEventListener("click", findMovies);
   
   async function findMovies() {
   
       if (selectedMoods.length === 0) {
           alert("Please choose at least one mood!");
           return;
       }
   
       const movieList = document.getElementById("movie-list");
       const results = document.getElementById("results");
   
       movieList.innerHTML = "<p>Finding movies for you...</p>";
       results.style.display = "block";
   
       try {
   
           // Combine genres from selected moods
           const genres = [
               ...new Set(
                   selectedMoods.flatMap(mood => moodGenres[mood])
               )
           ].join(",");
   
           const url = `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&with_genres=${genres}&sort_by=popularity.desc&vote_count.gte=50&language=en-US&page=1`;
   
           const response = await fetch(url);
   
           if (!response.ok) {
               throw new Error("TMDB API request failed: " + response.status);
           }
   
           const data = await response.json();
   
           displayMovies(data.results.slice(0, 9));
   
       } catch (error) {
   
           console.error(error);
   
           movieList.innerHTML =
               "<p>Unable to load movies. Please check your TMDB API Key.</p>";
       }
   
       document.getElementById("result-title").textContent =
           "Movies for your " + selectedMoods.join(" + ") + " mood";
   
   }
   
   // Display movies
   function displayMovies(movies) {
   
       const movieList = document.getElementById("movie-list");
   
       movieList.innerHTML = "";
   
       if (!movies || movies.length === 0) {
           movieList.innerHTML = "<p>No movies found.</p>";
           return;
       }
   
       movies.forEach(movie => {
   
           const poster = movie.poster_path
               ? TMDB_IMAGE_URL + movie.poster_path
               : "";
   
           const card = document.createElement("div");
   
           card.className = "movie-card";
   
           card.innerHTML = `
               ${poster
                   ? `<img src="${poster}" alt="${movie.title}">`
                   : `<div class="no-poster">No Poster</div>`
               }
   
               <div class="movie-info">
   
                   <span class="tag">
                       ⭐ ${movie.vote_average.toFixed(1)}
                   </span>
   
                   <h3>${movie.title}</h3>
   
                   <p>
                       ${movie.release_date
                           ? movie.release_date.substring(0, 4)
                           : "Unknown year"
                       }
                   </p>
   
                   <p>${movie.overview || "No description available."}</p>
   
               </div>
           `;
   
           movieList.appendChild(card);
   
       });
   }
   