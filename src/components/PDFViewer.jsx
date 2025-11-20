import React, { useState, useEffect, useImperativeHandle, forwardRef } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { highlightTextInPage } from '../utils/highlightText.js';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

const NUM_PAGES_FALLBACK = 30; // fallback just in case

const PDFViewer = forwardRef((props, ref) => {
  const [numPages, setNumPages] = useState(null);
  const [loadedPages, setLoadedPages] = useState({});
  const [error, setError] = useState(null);

  // Use relative path served from public folder (must place file there)
  const pdfFile = '/Maersk Q2 2025 Interim Report (1).pdf';

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  function onPageLoadSuccess(page) {
    setLoadedPages(prev => ({ ...prev, [page.pageNumber]: true }));
  }

  useImperativeHandle(ref, () => ({
    highlightText: (phrase, pageNumber) => {
      highlightTextInPage(phrase, pageNumber);
    },
    clearHighlight: () => {
      // Pass empty phrase to trigger clear-only logic (pageNumber retained at last scroll if desired)
      document.querySelectorAll('.pdf-highlight').forEach(el => {
        el.style.backgroundColor = 'transparent';
        el.classList.remove('pdf-highlight');
      });
    }
  }));

  useEffect(() => {
    if (error) console.error(error);
  }, [error]);

  return (
    <div className="pdf-viewer" id="pdfViewerScrollable">
      {numPages && (
        <div style={{ position: 'sticky', top: 0, background: '#fff', padding: '4px 0', fontSize: '12px', zIndex: 2 }}>
          Loaded pages: {Object.keys(loadedPages).length} / {numPages}
        </div>
      )}
      <Document
        file={pdfFile}
        onLoadSuccess={onDocumentLoadSuccess}
        onLoadError={setError}
        loading={<div className="loading">Loading PDF...</div>}
        error={<div className="error">Failed to load PDF.</div>}
      >
        {Array.from(new Array(numPages || NUM_PAGES_FALLBACK), (el, index) => (
          <Page
            key={`page_${index + 1}`}
            pageNumber={index + 1}
            onLoadSuccess={onPageLoadSuccess}
            renderTextLayer
            renderAnnotationLayer={false}
            className="pdf-page"
          />
        ))}
      </Document>
    </div>
  );
});

export default PDFViewer;
