import { useState } from "react";
import { useParams } from "react-router-dom";
import { useGetBookBySlugQuery } from "../features/book/bookApiSlice";
import PdfViewer from "../components/PdfViewer";
import "../styles/PdfViewer.css";

export default function PdfViewerPage() {
  const { slug } = useParams();
  const { data: book, isLoading, isError } = useGetBookBySlugQuery(slug);
  const [darkMode, setDarkMode] = useState(false);

  if (isLoading) return <p className="loading">Loading PDF...</p>;
  if (isError || !book) return <p className="loading">Book not found</p>;

  return (
    <div className={`pdf-page-container ${darkMode ? "dark" : "light"}`}>
      <div className="pdf-toolbar">
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>
      </div>

      <div className="pdf-wrapper">
        <PdfViewer fileUrl={book.pdf} darkMode={darkMode} />
      </div>
    </div>
  );
}
