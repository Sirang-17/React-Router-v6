import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`} style={{ textDecoration: "none" }}>
      <div
        style={{
          width: "200px",
          cursor: "pointer",
          transition: "0.3s",
        }}
      >
        <img
          src={movie.poster}
          alt={movie.title}
          style={{
            width: "100%",
            height: "300px",
            objectFit: "cover",
            borderRadius: "10px",
          }}
        />
        <h3 style={{ color: "white", marginTop: "10px", textAlign: "center" }}>
          {movie.title}
        </h3>
      </div>
    </Link>
  );
}