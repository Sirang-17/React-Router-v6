import { useState } from "react";
import CounterCard from "./CounterCard";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>🔄 Advanced Previous Props & State Demo</h1>

      <button
        style={styles.actionBtn}
        onClick={() => setCount(count + 1)}
      >
        Increase Count (Parent Prop)
      </button>

      <CounterCard count={count} />
    </div>
  );
}

const styles = {
  page: {
    padding: "2rem",
    fontFamily: "Inter, Arial",
  },
  title: {
    marginBottom: "1.5rem",
    fontSize: "2rem",
    fontWeight: "700",
  },
  actionBtn: {
    padding: "12px 24px",
    fontSize: "16px",
    background: "black",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginBottom: "20px",
    transition: "transform .2s ease",
  },
};

export default App;