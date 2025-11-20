// Enhanced multi-span highlight utility for pdf.js text layer.
// Attempts to match the full phrase across consecutive spans.
export function highlightTextInPage(phrase, pageNumber) {
  const shouldClearOnly = !phrase || !phrase.trim();
  const normalizedPhrase = shouldClearOnly ? '' : phrase.trim();
  const pageContainers = document.querySelectorAll('.react-pdf__Page');
  const target = Array.from(pageContainers).find(pc => parseInt(pc.getAttribute('data-page-number'), 10) === pageNumber);
  if (!target) return;

  // Scroll page into view
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Clear previous highlights
  document.querySelectorAll('.pdf-highlight').forEach(el => {
    el.style.backgroundColor = 'transparent';
    el.classList.remove('pdf-highlight');
  });

  if (shouldClearOnly) return; // only cleared

  // Defer until text layer rendered
  setTimeout(() => {
    const spans = Array.from(target.querySelectorAll('.react-pdf__Page__textContent span'));
    const phraseLower = normalizedPhrase.toLowerCase();
    for (let i = 0; i < spans.length; i++) {
      let collected = '';
      let j = i;
      while (j < spans.length && collected.length <= normalizedPhrase.length) {
        const piece = (spans[j].textContent || '').trim();
        if (!piece) break;
        collected += (collected ? ' ' : '') + piece; // add space to mimic natural separation
        // Normalize double spaces
        const cmp = collected.replace(/\s+/g, ' ').trim();
        const cmpLower = cmp.toLowerCase();
        if (!phraseLower.startsWith(cmpLower)) {
          break; // no longer matching prefix
        }
        if (cmpLower === phraseLower) {
          // Highlight spans i..j
          for (let k = i; k <= j; k++) {
            spans[k].style.backgroundColor = 'rgba(255,255,0,0.4)';
            spans[k].classList.add('pdf-highlight');
          }
          return; // stop after first match
        }
        j++;
      }
    }
    // Fallback: simple includes search if multi-span failed
    spans.forEach(span => {
      const text = (span.textContent || '').trim();
      if (text.toLowerCase().includes(phraseLower)) {
        span.style.backgroundColor = 'rgba(255,255,0,0.4)';
        span.classList.add('pdf-highlight');
      }
    });
  }, 80);
}
