// export const API_END_POINT = "http://localhost:8080/api/v1/user";

// export const options = {
//     method: 'GET',
//     headers: {
//       accept: 'application/json',
//       Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhZGJlZjViMDUzNWE3OGYwMjllMTQ0NDE5NTQ4MjM4MCIsInN1YiI6IjY1MDRhMjNkNTllOGE5MDExZWNhYTVjZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.LTBaAb_2NPRGPr2HeGszyFDP-onLh-fiL7fzmnOFZUg'
//     }
//   };

// export const TMDB_IMG_URL = "https://image.tmdb.org/t/p/w500";





export const API_END_POINT =
    "https://movies-backend-jigpf6ztt-dhruvs-projects-51cc86ba.vercel.app/api/v1/user";

// TMDB API configuration
export const options = {
    method: "GET",
    headers: {
        accept: "application/json",
        Authorization: "Bearer YOUR_TMDB_TOKEN"
    }
};

// TMDB image URL
export const TMDB_IMG_URL =
    "https://image.tmdb.org/t/p/w500";