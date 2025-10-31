import React from "react";

function Footer() {
  return (
    <footer style={styles.footer}>
      <p style={styles.text}>
        شكراً للأستاذ{" "}
        <span style={styles.name}>عقبة بن نافع</span>{" "}
        على السماح بمشاركة هذه الملفات. للمزيد منها، تابعوا صفحته على{" "}
        <a
          href="https://www.facebook.com/okba.bac.2010"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.link}
        >
          الفيسبوك
        </a>
        .
      </p>
    </footer>
  );
}

const styles = {
  footer: {
    position: "fixed",
    bottom: 0,
    left: 0,
    width: "100%",
    backgroundColor: "#181818",
    color: "#e0e0e0",
    textAlign: "center",
    padding: "12px 8px",
    fontFamily: "Cairo, sans-serif",
    borderTop: "1px solid #333",
    zIndex: 1000,
  },
  text: {
    fontSize: "0.95rem",
    lineHeight: "1.4",
    margin: 0,
  },
  name: {
    color: "#ff4b4b",
    fontWeight: "bold",
  },
  link: {
    color: "#1877f2",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default Footer;
