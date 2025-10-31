import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SubjectPage from "./pages/SubjectPage";
import ChapterPage from "./pages/ChapterPage";
import Footer from "./components/Footer"; // ✅ corrige aussi le chemin
import "./App.css";

function App() {
  return (
    <Router>
      {/* ✅ Les routes de ton site */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/subject/:subjectId" element={<SubjectPage />} />
        <Route path="/subject/:subjectId/:chapterIndex" element={<ChapterPage />} />
      </Routes>

      {/* ✅ Footer affiché sur toutes les pages */}
      <Footer />
    </Router>
  );
}

export default App;
