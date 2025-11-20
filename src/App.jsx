import React, { useRef } from 'react';
import PDFViewer from './components/PDFViewer.jsx';
import AnalysisPanel from './components/AnalysisPanel.jsx';

export default function App() {
  const pdfRef = useRef();

  const handleHighlightReference3 = () => {
    if (pdfRef.current) {
      pdfRef.current.highlightText('Gain on sale of non-current assets, etc', 15);
    }
  };

  const handleClearHighlight = () => {
    if (pdfRef.current) {
      pdfRef.current.clearHighlight();
    }
  };

  return (
    <div className="app-container">
      <div className="pdf-column">
        <PDFViewer ref={pdfRef} />
      </div>
      <div className="analysis-column">
        <AnalysisPanel onReference3Click={handleHighlightReference3} onClearHighlight={handleClearHighlight} />
      </div>
    </div>
  );
}
