import React, { useRef } from 'react';
import PDFViewer from './components/PDFViewer.js';
import AnalysisPanel from './components/AnalysisPanel.js';
import './styles.css';

export default function App() {
  const pdfRef = useRef();

  const handleHighlightReference3 = () => {
    if (pdfRef.current) {
      pdfRef.current.highlightText('Gain on sale of non-current assets', 15);
    }
  };

  return (
    <div className="app-container">
      <div className="pdf-column">
        <PDFViewer ref={pdfRef} />
      </div>
      <div className="analysis-column">
        <AnalysisPanel onReference3Click={handleHighlightReference3} />
      </div>
    </div>
  );
}
