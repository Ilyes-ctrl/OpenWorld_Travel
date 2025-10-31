import React from "react";
import { Link } from "react-router-dom";
import resources from "../data/resources";

function Home() {
  const subjects = Object.keys(resources); // ["mathematiques", ...]

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📚 مصادر و مراجع للبكالوريا</h1>
      <p style={styles.subtitle}>اختر المادة</p>

      <div style={styles.grid}>
        {subjects.map((key) => {
          const subject = resources[key];
          return (
            <Link key={key} to={`/subject/${key}`} style={styles.card}>
              <h2 style={styles.cardTitle}>{subject.title}</h2>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "50px 20px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#121212",
    minHeight: "100vh",
    color: "#e4e4e4",
  },
  title: {
    fontSize: "2.3rem",
    marginBottom: "10px",
    color: "#ffffff",
  },
  subtitle: {
    fontSize: "1.1rem",
    color: "#aaaaaa",
    marginBottom: "40px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    justifyItems: "center",
  },
  card: {
    width: "220px",
    height: "120px",
    textDecoration: "none",
    background: "#1e1e1e",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.4)",
    color: "#e4e4e4",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    fontWeight: "500",
    fontSize: "1.3rem",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  cardTitle: {
    margin: 0,
  },
};

// ✅ Animation hover uniquement sur PC
if (typeof window !== "undefined" && window.innerWidth > 768) {
  styles.card["&:hover"] = {
    transform: "translateY(-6px)",
    boxShadow: "0 6px 16px rgba(0,0,0,0.6)",
  };
}

export default Home;
