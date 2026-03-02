import { useEffect, useRef, useState } from "react";

function CounterCard({ count }) {
  const prevCountRef = useRef();
  const prevLikesRef = useRef();

  const [likes, setLikes] = useState(0);

  // Animation ref
  const cardRef = useRef();

  // Store previous props
  useEffect(() => {
    prevCountRef.current = count;
  }, [count]);

  // Store previous state
  useEffect(() => {
    prevLikesRef.current = likes;
  }, [likes]);

  // Animation trigger
  useEffect(() => {
    if (cardRef.current) {
      cardRef.current.style.transform = "scale(1.05)";
      cardRef.current.style.transition = "transform .3s ease";

      setTimeout(() => {
        cardRef.current.style.transform = "scale(1)";
      }, 300);
    }
  }, [count, likes]);

  return (
    <div style={styles.card} ref={cardRef}>
      <h2 style={styles.heading}>Parent Prop</h2>
      <p style={styles.text}>Current Count: <b>{count}</b></p>
      <p style={styles.subText}>Previous Count: {prevCountRef.current}</p>

      <hr style={styles.divider} />

      <h2 style={styles.heading}>Local State</h2>
      <p style={styles.text}>Likes: <b>{likes}</b></p>
      <p style={styles.subText}>Previous Likes: {prevLikesRef.current}</p>

      <button style={styles.likeBtn} onClick={() => setLikes(likes + 1)}>
        ❤️ Like
      </button>
    </div>
  );
}

const styles = {
  card: {
    padding: "25px",
    borderRadius: "14px",
    width: "320px",
    border: "1px solid #ccc",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.08)",
  },
  heading: {
    margin: "10px 0 5px 0",
    fontSize: "18px",
  },
  text: {
    fontSize: "16px",
    marginBottom: "8px",
  },
  subText: {
    fontSize: "14px",
    color: "#555",
    marginBottom: "12px",
  },
  likeBtn: {
    padding: "10px 16px",
    background: "#ff0066",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "10px",
  },
  divider: {
    margin: "16px 0",
  },
};

export default CounterCard;