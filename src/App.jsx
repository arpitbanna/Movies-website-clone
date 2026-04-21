import { data } from "./data";

let MovieCard = ({
  num,
  poster_path,
  original_language,
  original_title,
  popularity,
  release_date,
  vote_count,
}) => {
  return (
    <div className="movie__card">
      <p className="movie_ranking">#{num + 1}</p>

      <img
        className="movie__image"
        src={
          poster_path
            ? "https://image.tmdb.org/t/p/original" + poster_path
            : "https://via.placeholder.com/300x450?text=No+Image"
        }
        alt={original_title}
      />

      <p>
        <span>⭐️ {vote_count}</span>{" "}
        (<span>{popularity.toFixed(1)} M</span>)
      </p>

      <p><b>{original_title}</b></p>

      <p>
        <span>{release_date}</span> |{" "}
        <span>{original_language.toUpperCase()}</span>
      </p>

      <button className="movie__btn">Watch Now</button>
    </div>
  );
};

export let App = () => {
  return (
    <div className="movie_list">
      {data.results.map((movie, idx) => (
        <MovieCard
          key={movie.id}
          num={idx}
          poster_path={movie.poster_path}
          original_language={movie.original_language}
          original_title={movie.original_title}
          popularity={movie.popularity} 
          release_date={movie.release_date}
          vote_count={movie.vote_count}
        />
      ))}
    </div>
  );
};
// import { data } from "./data";

// console.log(data.results)

// let MovieCard = ({num , poster_path , original_language, original_title , popularity, release_date, vote_count,}) =>  {
//     return (
//     <div className="movie__card">
//         <p className="movie_ranking">#{num + 1}</p>
//         <img className="movie__image" src={"https://image.tmdb.org/t/p/original" + poster_path}></img>
//         <p><span>⭐️ {vote_count}</span> (<span>{popularity} M</span>)</p>
//         <p><b>{original_title}</b></p>
//         <p><span>{release_date}</span> <span>{original_language}</span></p>
//         <button className="movie__btn">Watch Now</button>
//     </div>
//     )
// }

// export let App = () => {
//     return (
//     <div className="movie_list">
//         {
//             data.results.map((data ,idx) => {
//                 return <MovieCard key={data.id} num={idx} poster_path={data.poster_path} original_language={data.original_language} original_title = {data.original_title} popularity={data.popularity} release_date={data.release_date} vote_count={data.vote_count} />
//             })
//         }
//     </div>
//     )
// }