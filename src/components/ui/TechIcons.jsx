/**
 * Recognizable, custom-crafted inline SVG icons for every technology
 * present in Sri Divya Dharshini's verified portfolio data.
 * Styled to inherit currentColor so they integrate seamlessly into
 * Warm Beige, Espresso, Deep Walnut, Warm Charcoal, and Champagne Gold surfaces.
 */

export function TechIcon({ name = '', className = 'w-5 h-5' }) {
  const key = String(name).trim().toLowerCase();

  // Python — iconic intertwined dual-serpent emblem
  if (key === 'python' || key.includes('python')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M11.9 2.5c-4.1 0-3.9 1.8-3.9 1.8v2.4h4v.9H6.5S3 7.2 3 11.8c0 4.6 2.8 4.4 2.8 4.4h1.7v-2.2s-.1-2.8 2.8-2.8h4.5s2.6.1 2.6-2.5V5.1s.4-2.6-5.5-2.6Zm-2.2 1.6a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M12.1 21.5c4.1 0 3.9-1.8 3.9-1.8v-2.4h-4v-.9h5.5s3.5.4 3.5-4.2c0-4.6-2.8-4.4-2.8-4.4h-1.7v2.2s.1 2.8-2.8 2.8H9.2s-2.6-.1-2.6 2.5v3.6s-.4 2.6 5.5 2.6Zm2.2-1.6a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // React.js — iconic atomic orbital rings
  if (key.includes('react')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(60 12 12)"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(120 12 12)"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
    );
  }

  // Node.js — hexagonal runtime emblem
  if (key.includes('node')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 2.2 20.5 7v10L12 21.8 3.5 17V7L12 2.2Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M9.2 15V9.2l5.6 5.6V9"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // MongoDB — botanical leaf emblem
  if (key.includes('mongo')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 2.5C8.5 6.4 7 9.8 7 13.2c0 3.2 2.1 5.6 5 7 2.9-1.4 5-3.8 5-7 0-3.4-1.5-6.8-5-10.7Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M12 6.5v15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  // FastAPI — encircled lightning bolt
  if (key.includes('fastapi')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M13 5.5 7.5 13h4.2L11 18.5 16.5 11h-4.2L13 5.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Flask — laboratory flask
  if (key === 'flask') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M9 3h6m-4.5 0v5.2L5.2 18a2 2 0 0 0 1.7 3h10.2a2 2 0 0 0 1.7-3l-5.3-9.8V3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M7.5 15h9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }

  // AWS — cloud with signature arc
  if (key === 'aws' || key.includes('amazon')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M6.8 14.5h10.8a3.6 3.6 0 0 0 .5-7.1A5.2 5.2 0 0 0 8 6.4a4.2 4.2 0 0 0-1.2 8.1Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M4.5 17.5c4.2 2.4 10.6 2.4 15 0m-2.2-.8 2.4.6-.8 2.3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Docker — container whale silhouette
  if (key.includes('docker')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M3 13.5h14.5c1.5 0 2.5-.8 3.2-1.8-.8-.5-1.9-.6-2.7-.2.2-1-.2-2-.9-2.6-.7.8-1 1.8-.8 2.8H3v1.8Zm0 0c.3 4 3.4 6.5 8.2 6.5 5 0 8.5-2.8 9.6-7.2"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="5" y="9.5" width="2.4" height="2.2" stroke="currentColor" strokeWidth="1.2" />
        <rect x="8.2" y="9.5" width="2.4" height="2.2" stroke="currentColor" strokeWidth="1.2" />
        <rect x="11.4" y="9.5" width="2.4" height="2.2" stroke="currentColor" strokeWidth="1.2" />
        <rect x="8.2" y="6.5" width="2.4" height="2.2" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }

  // Java — steaming coffee cup emblem
  if (key === 'java') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M5.5 10h10.5v4.5a4.5 4.5 0 0 1-4.5 4.5H10a4.5 4.5 0 0 1-4.5-4.5V10Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M16 11h2a2 2 0 0 1 0 4h-2M4.5 21h13"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M9 7.2c0-1.2 1.2-1.6 1.2-2.7M12.6 7.2c0-1.2 1.2-1.6 1.2-2.7"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // C++ — hexagon with C++ monogram
  if (key === 'c++') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 2.3 20.4 7.1v9.8L12 21.7 3.6 16.9V7.1L12 2.3Z"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinejoin="round"
        />
        <path
          d="M12.4 9.5a3.2 3.2 0 1 0 0 5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M14.3 12h2.4m-1.2-1.2v2.4m2.1-1.2h2.1m-1.05-1.05v2.1"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // C — hexagon with crisp C arc
  if (key === 'c') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 2.3 20.4 7.1v9.8L12 21.7 3.6 16.9V7.1L12 2.3Z"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinejoin="round"
        />
        <path
          d="M15.2 9.2a4.3 4.3 0 1 0 0 5.6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // JavaScript — classic JS square frame
  if (key.includes('javascript') || key === 'js') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M10.5 10.5v5.1a1.7 1.7 0 0 1-3.1.9M17.2 11.4c-.4-.7-1.2-1-2-.9-.9.1-1.5.7-1.5 1.5 0 .9.7 1.2 1.7 1.5 1.1.3 2 .8 2 2 0 1.2-.9 2-2.2 2-1.1 0-1.9-.5-2.3-1.3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // SQL / MySQL / PostgreSQL / SQLAlchemy / DBMS — structured relational cylinders
  if (
    key === 'sql' ||
    key.includes('mysql') ||
    key.includes('postgres') ||
    key.includes('sqlalchemy') ||
    key.includes('database')
  ) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <ellipse cx="12" cy="6" rx="7.5" ry="2.8" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M4.5 6v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M4.5 12v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-6"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  // Tailwind CSS — iconic double-wave glyph
  if (key.includes('tailwind')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M6.5 10.2c.8-2.6 2.7-3.9 5.5-3.9 2.7 0 3.7 1.7 4.9 2.2 1 .4 2 .2 2.9-.7-.8 2.6-2.7 3.9-5.5 3.9-2.7 0-3.7-1.7-4.9-2.2-1-.4-2-.2-2.9.7Z"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinejoin="round"
        />
        <path
          d="M3.8 15.8c.8-2.6 2.7-3.9 5.5-3.9 2.7 0 3.7 1.7 4.9 2.2 1 .4 2 .2 2.9-.7-.8 2.6-2.7 3.9-5.5 3.9-2.7 0-3.7-1.7-4.9-2.2-1-.4-2-.2-2.9.7Z"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // HTML / CSS — classic shield crest
  if (key === 'html' || key === 'css') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M4.5 3.5h15l-1.4 14.8L12 20.8l-6.1-2.5L4.5 3.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d={key === 'html' ? 'M8.2 8.2h7.6l-.3 3.4H9l.2 2.8 2.8.8 2.8-.8.2-1.8' : 'M8 8.2h8l-.5 5.4-3.5 1.1-3.5-1.1'}
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // LangChain — linked chain nodes
  if (key.includes('langchain')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M9.5 14.5 14.5 9.5M7.5 11.2 5.4 13.3a3.5 3.5 0 0 0 5 5l2.1-2.1m-1-8.4 2.1-2.1a3.5 3.5 0 0 1 5 5l-2.1 2.1"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="12" r="1.4" fill="currentColor" />
      </svg>
    );
  }

  // RAG / FAISS / ChromaDB — vector prism / multi-node retrieval cube
  if (key.includes('rag') || key.includes('faiss') || key.includes('chroma')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 3 20 7.5v9L12 21 4 16.5v-9L12 3Z"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinejoin="round"
        />
        <path d="M12 12 20 7.5M12 12 4 7.5M12 12v9" stroke="currentColor" strokeWidth="1.35" />
        <circle cx="12" cy="12" r="1.7" fill="currentColor" />
      </svg>
    );
  }

  // AI / ML / GenAI / LLMs / Prompt Engineering / NLP / CV — neural constellation
  if (
    key.includes('machine learning') ||
    key.includes('generative') ||
    key.includes('prompt') ||
    key.includes('nlp') ||
    key.includes('llm') ||
    key.includes('vision') ||
    key.includes('gemini') ||
    key.includes('ai')
  ) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="5.5" cy="7" r="1.6" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="18.5" cy="7" r="1.6" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="5.5" cy="17" r="1.6" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="18.5" cy="17" r="1.6" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M7 8l3 2.5M17 8l-3 2.5M7 16l3-2.5M17 16l-3-2.5M12 4v5.4M12 14.6V20"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Git — classic commit branch graph
  if (key === 'git') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="7" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="7" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="17" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M7 8.2v7.6M9.2 6.8c3.6 1 5.6 2.2 6.5 3.6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // GitHub — classic silhouette emblem
  if (key.includes('github')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M9 19c-4.3 1.4-4.3-2.4-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // VS Code — iconic folded ribbon
  if (key.includes('vs code')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="m16.5 3.5 4 2v13l-4 2-9-8.5 9-8.5Zm0 0v17M3.5 9.2l4 2.8-4 2.8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Postman / REST APIs — orbit / API exchange arrows
  if (key.includes('postman') || key.includes('rest') || key.includes('express') || key.includes('websocket')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="8.8" stroke="currentColor" strokeWidth="1.45" />
        <path
          d="M8.5 9.5h7m0 0-2-2m2 2-2 2M15.5 14.5h-7m0 0 2-2m-2 2 2 2"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Jupyter — planetary orbital rings
  if (key.includes('jupyter')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <ellipse cx="12" cy="12" rx="8.5" ry="3.4" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="6.2" cy="6.5" r="1.4" fill="currentColor" />
        <circle cx="17.8" cy="17.5" r="1.8" fill="currentColor" />
        <circle cx="18.2" cy="6.8" r="1.1" fill="currentColor" />
      </svg>
    );
  }

  // Core CS (DSA / OOP / OS / Networks / SDLC) — geometric architectural graph
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="4" width="6.5" height="6.5" stroke="currentColor" strokeWidth="1.45" />
      <rect x="13.5" y="4" width="6.5" height="6.5" stroke="currentColor" strokeWidth="1.45" />
      <rect x="8.75" y="13.5" width="6.5" height="6.5" stroke="currentColor" strokeWidth="1.45" />
      <path d="M10.5 7.25h3M7.25 10.5v1.5l4.75 1.5m4.75-3v1.5L12 13.5" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}
