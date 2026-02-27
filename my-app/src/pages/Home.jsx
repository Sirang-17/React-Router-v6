import MovieCard from "../components/MovieCard";
import movies from "../data/movies";

export default function Home() {
  return (
    <div style={{ padding: "20px", background: "#111", minHeight: "100vh" }}>
      <h1 style={{ color: "white", marginBottom: "20px" }}>Netflix Style Movies</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        {movies.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
    </div>
  );
}