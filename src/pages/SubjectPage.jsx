import React from "react";
import { useParams, Link } from "react-router-dom";
import resources from "../data/resources";


function SubjectPage() {
  const { subjectId } = useParams(); // ex: "mathematiques"
  const subject = resources[subjectId];

  if (!subject) {
    return <h2 style={styles.error}>❌ غير موجود</h2>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>{subject.title}</h1>
      <p style={styles.subtitle}>اختر الوحدة</p>

      <div style={styles.grid}>
        {subject.chapters.map((chapter, index) => (
          <Link
            key={index}
            to={`/subject/${subjectId}/${index}`}
            style={styles.card}
          >
            <h3 style={styles.chapterName}>{chapter.name}</h3>
          </Link>
        ))}
      </div>

        {subject.youtube && subject.youtube.length > 0 && (
    <div style={styles.youtubeSection}>
      <h2 style={styles.youtubeTitle}>📺 أساتذة على اليوتيوب</h2>
      <div style={styles.youtubeList}>
        {subject.youtube.map((prof, index) => (
          <a
            key={index}
            href={prof.link}
            target="_blank"
            rel="noopener noreferrer"
            style={styles.profLink}
          >
            {prof.name}
          </a>
        ))}
      </div>
    </div>
  )}

      <Link to="/" style={styles.backLink}>
        ⬅ العودة إلى الصفحة الرئيسية
      </Link>
      
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "40px 20px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#1a1a1a", // fond sombre
    minHeight: "100vh",
    color: "#e6e6e6",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "10px",
    color: "#f5f5f5",
  },
  subtitle: {
    color: "#9ca3af",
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
    background: "#2a2a2a", // gris foncé pour contraste
    borderRadius: "14px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    textDecoration: "none",
    color: "#f1f1f1",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    fontWeight: "500",
    fontSize: "1.2rem",
    padding: "10px",
    transition: "all 0.3s ease",
  },
  chapterName: {
    margin: 0,
  },
  youtubeSection: {
marginTop: "50px",
},
youtubeTitle: {
fontSize: "1.4rem",
color: "#FF0000",
marginBottom: "15px",
},
youtubeList: {
display: "flex",
flexDirection: "column",
alignItems: "center",
gap: "10px",
},
profLink: {
color: "#4fc3f7",
textDecoration: "none",
fontSize: "1rem",
transition: "color 0.3s",
},
  backLink: {
    display: "inline-block",
    marginTop: "40px",
    textDecoration: "none",
    color: "#10a37f", // vert ChatGPT
    fontSize: "1rem",
  },
  error: {
    textAlign: "center",
    marginTop: "100px",
    color: "#f87171",
  },
};

// ✅ Ajout du hover pour desktop uniquement
if (typeof window !== "undefined" && window.innerWidth > 768) {
  styles.card["&:hover"] = {
    transform: "translateY(-5px)",
    background: "#333333",
    boxShadow: "0 6px 18px rgba(0,0,0,0.5)",
  };
}

export default SubjectPage;
