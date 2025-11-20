import React from 'react';

export default function AnalysisPanel({ onReference3Click, onClearHighlight }) {
  return (
    <div className="analysis-panel">
      <h2>Analysis:</h2>
      <p>
        No extraordinary or one-off items affecting EBITDA were reported in Maersk’s Q2 2025 results. The report explicitly notes that EBITDA improvements stemmed from operational performance— including volume growth, cost control, and margin improvement across Ocean, Logistics & Services, and Terminals segments <span className="ref">[1]</span><span className="ref">[2]</span>. Gains or losses from asset sales, which could qualify as extraordinary items, are shown separately under EBIT and not included in EBITDA. The gain on sale of non-current assets was USD 25 m in Q2 2025, significantly lower than USD 208 m in Q2 2024, but these affect EBIT, not EBITDA <button type="button" className="ref-button" onClick={onReference3Click}>[3]</button>. Hence, Q2 2025 EBITDA reflects core operating activities without one-off extraordinary adjustments.
      </p>
      <h3>Findings:</h3>
      <p>
        <strong>Page 3 — Highlights Q2 2025</strong><br />
        EBITDA increase (USD 2.3 bn vs USD 2.1 bn prior year) attributed to operational improvements; no mention of extraordinary or one-off items. <span className="ref">[1]</span>
      </p>
      <p>
        <strong>Page 5 — Review Q2 2025</strong><br />
        EBITDA rise driven by higher revenue and cost control across all segments; no extraordinary gains or losses included. <span className="ref">[2]</span>
      </p>
      <p>
        <strong>Page 15 — Condensed Income Statement</strong><br />
        Gain on sale of non-current assets USD 25 m (vs USD 208 m prior year) reported separately below EBITDA; therefore, not part of EBITDA. <button type="button" className="ref-button" onClick={onReference3Click}>[3]</button> <button type="button" className="ref-button" style={{ marginLeft: '8px' }} onClick={onClearHighlight}>Clear</button>
      </p>
    </div>
  );
}
