import React from 'react';
import {
  Network,
  Boxes,
  GitCommit,
  BrainCircuit,
  Binary,
  MessageSquare,
  Database,
  Code2,
} from 'lucide-react';

/**
 * Renders an authentic inline SVG brand logo for each technology skill,
 * with lucide-react icons for architectural/conceptual skills.
 */
export default function SkillLogo({ name, color = '#00D9FF' }) {
  const wrap = (svg) => (
    <span className="w-9 h-9 rounded-xl bg-[#070B19] border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:border-[#00D9FF]/40 transition-all duration-200 shadow-inner">
      {svg}
    </span>
  );

  switch (name) {
    case 'Java':
      return wrap(
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          {/* Steam waves */}
          <path
            d="M10 3.5c0 1.4-1.5 2-1.5 3.3 0 .8.6 1.3 1.2 1.7M14 3c0 1.5-1.6 2.2-1.6 3.5 0 .8.6 1.4 1.3 1.8"
            stroke="#F89820"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          {/* Cup body */}
          <path
            d="M6.5 10.5h9v4.2a4.5 4.5 0 0 1-9 0v-4.2Z"
            fill="#5382A1"
          />
          {/* Cup handle */}
          <path
            d="M15.5 11.5h1.6a1.9 1.9 0 0 1 0 3.8h-1.6"
            stroke="#5382A1"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          {/* Saucer */}
          <path
            d="M5 20.2c2.2.7 10.8.7 13 0"
            stroke="#F89820"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'Spring Boot':
    case 'Spring AI':
    case 'Spring Security':
      return wrap(
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <path
            d="M20.2 4.2c-.8 1.8-2.2 2.9-3.9 3.4A8.5 8.5 0 0 0 4.2 16.5c.3.6.7 1.1 1.2 1.6 2.8-3.8 7-6.1 11.1-6.9-3.7 1.3-7.1 3.7-9.6 7.4a8.5 8.5 0 0 0 13.5-8.4c.1-2.2.1-4.1-.2-6Z"
            fill={name === 'Spring Security' ? '#6DB33F' : name === 'Spring AI' ? '#A855F7' : '#6DB33F'}
          />
        </svg>
      );

    case 'Hibernate / JPA':
      return wrap(
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <polygon points="7,3 14,3 11,9 4,9" fill="#BCAE79" />
          <polygon points="10,15 17,15 20,21 13,21" fill="#BCAE79" />
          <polygon points="4,9 11,9 14,15 7,15" fill="#59666C" />
          <polygon points="13,9 20,9 17,15 10,15" fill="#59666C" />
        </svg>
      );

    case 'React.js':
      return wrap(
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <circle cx="12" cy="12" r="2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.3" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.3" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.3" transform="rotate(120 12 12)" />
        </svg>
      );

    case 'JavaScript (ES6+)':
    case 'JavaScript':
      return wrap(
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E" />
          <path d="M11.2 16.4c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-1.1l1.1-.7c.2.4.5.6.9.6.4 0 .7-.2.7-.9v-4.2h1.4v4.2Zm3.9 2.1c-1.3 0-2.2-.6-2.7-1.4l1.1-.7c.3.5.8.8 1.6.8.7 0 1.1-.3 1.1-.8 0-.5-.4-.7-1.2-1l-.4-.2c-1.1-.5-1.8-1-1.8-2.1 0-1 .8-1.8 2.1-1.8 1 0 1.7.3 2.2 1.1l-1.1.7c-.3-.4-.6-.6-1.1-.6-.5 0-.8.3-.8.6 0 .5.3.7 1.1 1l.4.2c1.3.5 2 1.1 2 2.2 0 1.2-1 2-2.6 2Z" fill="#000" />
        </svg>
      );

    case 'Tailwind CSS':
      return wrap(
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <path
            d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.6 7.1 14.5 6 12 6ZM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4-1-1-2.1-2.1-4.6-2.1Z"
            fill="#38BDF8"
          />
        </svg>
      );

    case 'Three.js / 3D Web':
      return wrap(
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <polygon points="12,3 21,19 3,19" stroke="#F5F7FF" strokeWidth="1.6" strokeLinejoin="round" />
          <polygon points="12,9 16.5,17 7.5,17" stroke="#A855F7" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );

    case 'Framer Motion':
      return wrap(
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <path d="M5 4h14v5.5H12L5 4Z" fill="#F5F7FF" />
          <path d="M5 9.5h7l7 5.5H5V9.5Z" fill="#C084FC" />
          <path d="M5 15h7v5.5L5 15Z" fill="#EC4899" />
        </svg>
      );

    case 'HTML5':
    case 'HTML5 / Modern CSS':
      return wrap(
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" fill="#E34F26" />
          <path d="M12 4.5v15l5.1-1.9L18.3 4.5H12Z" fill="#EF652A" />
          <path d="M8 8h8l-.2 2H10.2l.2 2h5.2l-.5 5-3.1 1-3.1-1-.2-2h2l.1 1 1.2.4 1.2-.4.2-2H8.5L8 8Z" fill="#FFF" />
        </svg>
      );

    case 'Modern CSS':
      return wrap(
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" fill="#264DE4" />
          <path d="M12 4.5v15l5.1-1.9L18.3 4.5H12Z" fill="#2965F1" />
          <path d="M7.8 8h8.4l-.3 2H9.8l.2 2h5.7l-.6 5-3.1 1-3.1-1-.2-2h2l.1 1 1.2.4 1.2-.4.3-2H8.3L7.8 8Z" fill="#FFF" />
        </svg>
      );

    case 'MySQL':
      return wrap(
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <ellipse cx="12" cy="6" rx="7" ry="2.6" stroke="#00758F" strokeWidth="1.6" />
          <path d="M5 6v12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6" stroke="#00758F" strokeWidth="1.6" />
          <path d="M5 12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6" stroke="#F29111" strokeWidth="1.5" />
        </svg>
      );

    case 'PostgreSQL':
    case 'pgvector (Vector DB)':
      return wrap(
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <path d="M12 3.5c-4.4 0-7.5 2.7-7.5 6.8 0 3.4 2.1 5.8 4.4 6.7.6.2 1 .8 1 1.5v1.8c0 .7.6 1.2 1.3 1.2h1.6c.7 0 1.3-.5 1.3-1.2v-1.8c0-.7.4-1.3 1-1.5 2.3-.9 4.4-3.3 4.4-6.7 0-4.1-3.1-6.8-7.5-6.8Z" stroke="#336791" strokeWidth="1.7" fill="#336791" fillOpacity="0.22" />
          <circle cx="9.5" cy="9.5" r="1" fill="currentColor" />
          <circle cx="14.5" cy="9.5" r="1" fill="currentColor" />
        </svg>
      );

    case 'Gemini AI API':
      return wrap(
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <defs>
            <linearGradient id="gemGrad" x1="0" y1="0" x2="24" y2="24">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
          </defs>
          <path d="M12 2.5C12 8.2 15.8 12 21.5 12 15.8 12 12 15.8 12 21.5 12 15.8 8.2 12 2.5 12 8.2 12 12 8.2 12 2.5Z" fill="url(#gemGrad)" />
        </svg>
      );

    case 'Python':
      return wrap(
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <path d="M12 3c-3 0-3 1.3-3 2.8v2h5.8v.8H7.5C5.5 8.6 4 10 4 12.2c0 2.3 1.3 3.6 3.1 3.6h1.7v-2c0-1.6 1.3-2.9 3-2.9h4.6c1.4 0 2.6-1.1 2.6-2.6V5.8C19 4.1 17.4 3 12 3Z" fill="#3776AB" />
          <path d="M12 21c3 0 3-1.3 3-2.8v-2H9.2v-.8h7.3c2 0 3.5-1.4 3.5-3.6 0-2.3-1.3-3.6-3.1-3.6h-1.7v2c0 1.6-1.3 2.9-3 2.9H7.6c-1.4 0-2.6 1.1-2.6 2.6v2.5C5 19.9 6.6 21 12 21Z" fill="#FFD43B" />
          <circle cx="10" cy="5.5" r="0.8" fill="#FFF" />
          <circle cx="14" cy="18.5" r="0.8" fill="#FFF" />
        </svg>
      );

    case 'SQL':
      return wrap(<Database className="w-5 h-5 text-[#00D9FF]" />);

    case 'Git & GitHub':
      return wrap(
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <path
            d="M21.4 11.2 12.8 2.6a1.1 1.1 0 0 0-1.6 0L9.4 4.4l2.2 2.2a1.3 1.3 0 0 1 1.7 1.7l2.1 2.1a1.3 1.3 0 1 1-.8.8l-2-2v5.1a1.3 1.3 0 1 1-1.1 0V9a1.3 1.3 0 0 1-.7-1.7L8.6 5.1 2.6 11.2a1.1 1.1 0 0 0 0 1.6l8.6 8.6a1.1 1.1 0 0 0 1.6 0l8.6-8.6a1.1 1.1 0 0 0 0-1.6Z"
            fill="#F05032"
          />
        </svg>
      );

    case 'Docker Basics':
      return wrap(
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <path d="M13 6h2.5v2.3H13V6Zm-3 0h2.5v2.3H10V6Zm0 2.8h2.5v2.3H10V8.8Zm-3 0h2.5v2.3H7V8.8Zm6 0h2.5v2.3H13V8.8Zm3 0h2.5v2.3H16V8.8Z" fill="#2496ED" />
          <path d="M21.5 11.8c-.6-.4-1.8-.5-2.7-.2-.2-1.2-.9-2.2-2-2.9l-.4-.3-.3.4c-.6.8-.8 2-.2 3-.4.2-1 .4-1.8.4H3.6l-.1.5c-.3 1.9.2 4.1 1.6 5.6 1.3 1.4 3.2 2.1 5.6 2.1 5.3 0 9.2-2.4 11-6.9.7 0 2.2 0 3-1.4l.1-.2-.3-.1Z" fill="#2496ED" />
        </svg>
      );

    case 'Postman':
      return wrap(
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <circle cx="12" cy="12" r="9" fill="#FF6C37" />
          <path d="M8.5 14.5 16 8.5l-2.5 7-2.2-1.7-2.8.7Z" fill="#FFF" />
        </svg>
      );

    case 'Maven':
      return wrap(
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <path d="M4 18V6h3.2l4.8 7 4.8-7H20v12h-3V10.5l-4.2 6h-1.6l-4.2-6V18H4Z" fill="#C71A36" />
        </svg>
      );

    case 'IntelliJ IDEA / VS Code':
      return wrap(
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <path d="M17.5 3.2 9.2 10.8 4.8 7.5 3 8.4v7.2l1.8.9 4.4-3.3 8.3 7.6 3.5-1.7V4.9l-3.5-1.7Zm0 12.6-5.2-3.8 5.2-3.8v7.6Z" fill="#007ACC" />
        </svg>
      );

    case 'RESTful APIs':
      return wrap(<Network className="w-5 h-5 text-[#38BDF8]" />);
    case 'Microservices':
      return wrap(<Boxes className="w-5 h-5 text-[#A855F7]" />);
    case 'Database Normalization':
      return wrap(<GitCommit className="w-5 h-5 text-[#22C55E]" />);
    case 'RAG Architecture':
      return wrap(<BrainCircuit className="w-5 h-5 text-[#A855F7]" />);
    case 'Vector Embeddings':
      return wrap(<Binary className="w-5 h-5 text-[#6366F1]" />);
    case 'Prompt Engineering':
      return wrap(<MessageSquare className="w-5 h-5 text-[#EC4899]" />);
    default:
      return wrap(<Code2 className="w-5 h-5" style={{ color }} />);
  }
}
