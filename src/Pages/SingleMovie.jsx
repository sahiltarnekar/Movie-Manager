import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

const SingleMovie = () => {
  const { id } = useParams();
  const { movieList } = useSelector((state) => state);

  const movie = movieList.find((m) => m.id == id);

  if (!movie) {
    return <h4 className="text-center mt-4">Movie not found</h4>;
  }

  return (
    <div className="container mt-4">
      <div className="card col-md-6 mx-auto shadow">
        <div className="card-body">
          <h3 className="card-title">{movie.name}</h3>
          <p><strong>Year:</strong> {movie.year}</p>
          <p><strong>Genre:</strong> {movie.genre}</p>
        </div>
      </div>
    </div>
  );
};

export default SingleMovie;
