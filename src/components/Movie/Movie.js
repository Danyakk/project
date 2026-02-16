import './Movie.css';

const Movie = (props) => (
  <div className="movie-card">
      <img src={props.img} alt={props.name} />
      <h1>{props.name}</h1>
      <h3>{props.director}</h3>
      <p>{props.year}</p>
      <p>{props.moviestudio}</p>
  </div>
);

export function FavMovie() {
  return (
    <div className="task-block">
      <h1>Задание 1</h1>
      <div className="movieContainer">
        <Movie
          img="122695.jpg"
          name="Godfather"
          director="Francis Ford Coppola"
          year="1972"
          moviestudio="Paramount Pictures"
        />
      </div>
    </div>
  );
}

export default Movie; 