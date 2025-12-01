import React, { useState, useEffect, useRef } from "react";
import { pdfjs, Page } from "react-pdf";
import { Virtuoso } from "react-virtuoso";
import "react-pdf/dist/Page/TextLayer.css";
import "../styles/PdfViewer.css";

// ✅ Use local worker from pdfjs-dist package
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.js",
  import.meta.url
).toString();

export default function PdfViewer({ fileUrl, darkMode }) {
  const containerRef = useRef(null);
  const virtuosoRef = useRef(null);

  const [pdfDoc, setPdfDoc] = useState(null);
  const [numPages, setNumPages] = useState(0);
  const [scale, setScale] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const [twoPageView, setTwoPageView] = useState(true);
  const [hasTextLayer, setHasTextLayer] = useState(true);

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Load PDF
  useEffect(() => {
    const checkTextLayer = async (pdf) => {
      const samplePages = Math.min(3, pdf.numPages);
      for (let i = 1; i <= samplePages; i++) {
        const page = await pdf.getPage(i);
        const text = await page.getTextContent();
        if (text.items.length > 5) {
          setHasTextLayer(true);
          return;
        }
      }
      setHasTextLayer(false);
    };

    const loadPDF = async () => {
      const pdf = await pdfjs.getDocument(fileUrl).promise;
      setPdfDoc(pdf);
      setNumPages(pdf.numPages);

      await checkTextLayer(pdf);

      // Restore last page
      const savedPage = localStorage.getItem(`lastPage_${fileUrl}`);
      if (savedPage) setCurrentPage(Number(savedPage));

      // Auto scale based on container
      if (containerRef.current) {
        const page = await pdf.getPage(1);
        const viewport = page.getViewport({ scale: 1 });
        const containerWidth = containerRef.current.offsetWidth * 0.95;
        const containerHeight = window.innerHeight - 80;
        const scaleX = containerWidth / viewport.width;
        const scaleY = containerHeight / viewport.height;
        setScale(Math.min(scaleX, scaleY, 1.5));
      }
    };

    loadPDF();
  }, [fileUrl]);

  // Save last opened page
  useEffect(() => {
    if (pdfDoc && currentPage > 0) {
      localStorage.setItem(`lastPage_${fileUrl}`, currentPage);
    }
  }, [currentPage, pdfDoc, fileUrl]);

  // Scroll to last saved page after Virtuoso renders
  useEffect(() => {
    if (!pdfDoc || !virtuosoRef.current) return;

    const timeout = setTimeout(() => {
      const index = twoPageView ? Math.floor((currentPage - 1) / 2) : currentPage - 1;
      virtuosoRef.current.scrollToIndex({ index, align: "start" });
    }, 500); // wait for rendering

    return () => clearTimeout(timeout);
  }, [pdfDoc, currentPage, twoPageView]);

  // Scroll to page manually
  const scrollToPage = (page) => {
    if (page < 1) page = 1;
    if (page > numPages) page = numPages;

    const index = twoPageView ? Math.floor((page - 1) / 2) : page - 1;
    if (virtuosoRef.current) virtuosoRef.current.scrollToIndex({ index, align: "start" });
    setCurrentPage(page);
  };

  // Render a single page
  const renderPage = (pageNumber) => (
    <div
      className={`pdf-page ${darkMode ? "dark" : ""}`}
      id={isMobile ? `mobile-page-${pageNumber}` : undefined}
      style={{
        display: "flex",
        justifyContent: "center",
        padding: "10px 0",
        gap: twoPageView && !isMobile ? "10px" : "0",
        backgroundColor: darkMode ? "#1a1a1a" : "#fafafa",
      }}
      key={pageNumber}
    >
      <Page
        pdf={pdfDoc}
        pageNumber={pageNumber}
        scale={scale}
        renderTextLayer={hasTextLayer}
        renderAnnotationLayer={false}
        renderMode={hasTextLayer ? "svg" : "canvas"}
        canvasBackground={darkMode ? "#1e1e1e" : "#ffffff"}
      />
    </div>
  );

  // Mobile lazy pages
  const renderMobilePages = () => {
    if (!pdfDoc) return null;
    const pages = [];
    const start = Math.max(1, currentPage - 2);
    const end = Math.min(numPages, currentPage + 2);
    for (let i = start; i <= end; i++) pages.push(renderPage(i));
    return pages;
  };

  if (!pdfDoc) return <p style={{ padding: "20px" }}>Loading PDF...</p>;

  return (
    <div
      className={`pdf-container ${darkMode ? "dark" : ""}`}
      ref={containerRef}
      style={{ height: "100vh", overflow: "hidden" }}
    >
      {/* Top toolbar */}
      <div className="pdf-top-toolbar">
        <button onClick={() => setScale((s) => Math.min(s + 0.1, 3))}>Zoom In ➕</button>
        <button onClick={() => setScale((s) => Math.max(s - 0.1, 0.5))}>Zoom Out ➖</button>
        {!isMobile && (
          <button onClick={() => setTwoPageView((v) => !v)}>
            {twoPageView ? "Single Page" : "Two Page"}
          </button>
        )}
      </div>

      {/* Main Viewer */}
      {isMobile ? (
        <div
          className="pdf-viewport"
          style={{
            overflowY: "auto",
            height: "calc(100vh - 80px)",
            backgroundColor: darkMode ? "#121212" : "#f5f5f5",
          }}
        >
          {renderMobilePages()}
        </div>
      ) : (
        <Virtuoso
          ref={virtuosoRef}
          totalCount={twoPageView ? Math.ceil(numPages / 2) : numPages}
          itemContent={(index) => {
            const firstPage = twoPageView ? index * 2 + 1 : index + 1;
            const pages = [renderPage(firstPage)];
            if (twoPageView && firstPage + 1 <= numPages)
              pages.push(renderPage(firstPage + 1));
            return <div style={{ display: "flex" }}>{pages}</div>;
          }}
          style={{ height: "calc(100vh - 80px)", width: "100%" }}
          rangeChanged={({ startIndex }) => {
            const newPage = twoPageView ? startIndex * 2 + 1 : startIndex + 1;
            setCurrentPage(newPage);
          }}
        />
      )}

      {/* Bottom toolbar */}
      <div className="pdf-bottom-toolbar">
        <span>Page</span>
        <input
          type="number"
          min="1"
          max={numPages}
          value={currentPage}
          onChange={(e) => setCurrentPage(Number(e.target.value))}
          onKeyDown={(e) => { if (e.key === "Enter") scrollToPage(currentPage); }}
          className="page-jump-input"
        />
        <span>/ {numPages}</span>
      </div>
    </div>
  );
}
