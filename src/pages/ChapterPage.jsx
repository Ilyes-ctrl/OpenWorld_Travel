import React from "react";
import { useParams, Link } from "react-router-dom";
import resources from "../data/resources";


function ChapterPage() {
  const { subjectId, chapterIndex } = useParams();
  const subject = resources[subjectId];
  const chapter = subject?.chapters[chapterIndex];

  if (!subject || !chapter) {
    return <h2 style={styles.error}>❌ غير موجود</h2>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>{chapter.name}</h1>
      <p style={styles.subtitle}>عدد السلاسل{chapter.files.length}</p>

 <div style={styles.grid}>
    {chapter.files.map((file, index) => (
      <a
        key={index}
        href={file.link}
        target="_blank"
        rel="noopener noreferrer"
        style={styles.card}
      >
        📘 {file.title}
      </a>
    ))}
  </div>

        <div style={styles.navigation}>
    <Link to={`/subject/${subjectId}`} style={styles.navButton}>
      ⬅ العودة إلى الوحدات
    </Link>
    <Link to="/" style={styles.navButton}>
      🏠 الصفحة الرئيسية
    </Link>
  </div>

</div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "40px 20px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#121212",
    minHeight: "100vh",
    color: "#e4e4e4",
  },
  title: {
    fontSize: "2rem",
    color: "#ffffff",
    marginBottom: "10px",
  },
  subtitle: {
    color: "#aaaaaa",
    marginBottom: "40px",
    fontSize: "1rem",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    justifyItems: "center",
  },
  card: {
    width: "240px",
    height: "120px",
    background: "#1e1e1e",
    borderRadius: "12px",
    textDecoration: "none",
    color: "#e4e4e4",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    fontWeight: "500",
    fontSize: "1.1rem",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.4)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  navButton: {
    textDecoration: "none",
    background: "#2b2b2b",
    color: "#e4e4e4",
    padding: "10px 16px",
    borderRadius: "8px",
    fontSize: "0.95rem",
    transition: "background 0.3s",
  },
  navigation: {
    marginTop: "40px",
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
  },
  error: {
    textAlign: "center",
    marginTop: "100px",
    color: "#ff6b6b",
  },
};

// ✅ Animation hover (uniquement sur desktop)
if (typeof window !== "undefined" && window.innerWidth > 768) {
  styles.card["&:hover"] = {
    transform: "translateY(-6px)",
    boxShadow: "0 6px 16px rgba(0,0,0,0.6)",
  };
  styles.navButton["&:hover"] = {
    background: "#3a3a3a",
  };
}

export default ChapterPage;
