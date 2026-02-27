import { useParams, Link } from "react-router-dom";
import movies from "../data/movies";

export default function MovieDetails() {
  const { id } = useParams();

  const movie = movies.find((m) => m.id == id);

  if (!movie) return <h1>Movie Not Found</h1>;

  return (
    <div
      style={{
        background: "#111",
        minHeight: "100vh",
        color: "white",
        padding: "40px",
      }}
    >
      <Link to="/" style={{ color: "red", fontSize: "20px" }}>
        ⬅ Back
      </Link>

      <div style={{ marginTop: "40px", display: "flex", gap: "40px" }}>
        <img
          src={movie.poster}
          alt={movie.title}
          style={{ width: "300px", borderRadius: "10px" }}
        />

        <div>
          <h1>{movie.title}</h1>
          <p style={{ fontSize: "18px", marginTop: "20px" }}>
            {movie.description}
          </p>
        </div>
      </div>
    </div>
  );
}