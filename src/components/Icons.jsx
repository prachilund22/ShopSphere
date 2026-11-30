import React from 'react';

const baseProps = {
  width: '1em',
  height: '1em',
  viewBox: '0 0 24 24',
  fill: 'none',
  xmlns: 'http://www.w3.org/2000/svg'
};

export const SearchIcon = () => (
  <svg {...baseProps}>
    <path d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" stroke="currentColor" strokeWidth="1.8" />
    <path d="m16.3 16.3 4.2 4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const CartIcon = () => (
  <svg {...baseProps}>
    <path d="M3 5h2l2.2 10.2A2 2 0 0 0 9.2 17h8.7a2 2 0 0 0 1.96-1.6L21 8H6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="9" cy="20" r="1.5" fill="currentColor" />
    <circle cx="17" cy="20" r="1.5" fill="currentColor" />
  </svg>
);

export const HeartIcon = ({ filled = false }) => (
  <svg {...baseProps}>
    <path
      d="M12 21.35c-.32 0-.64-.1-.91-.29C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.09 12.54-.27.24-.59.36-.91.36Z"
      fill={filled ? '#c92c2c' : 'none'}
      stroke={filled ? '#c92c2c' : 'currentColor'}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

export const UserIcon = () => (
  <svg {...baseProps}>
    <path d="M12 12a4.2 4.2 0 1 0 0-8.4A4.2 4.2 0 0 0 12 12Z" stroke="currentColor" strokeWidth="1.8" />
    <path d="M4.5 20c1.7-3.1 4.3-4.7 7.5-4.7s5.8 1.6 7.5 4.7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const MenuIcon = () => (
  <svg {...baseProps}>
    <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

export const CloseIcon = () => (
  <svg {...baseProps}>
    <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

export const SunIcon = () => (
  <svg {...baseProps}>
    <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.8" />
    <path d="M12 2.5v2.3M12 19.2v2.3M4.8 4.8l1.6 1.6M17.6 17.6l1.6 1.6M2.5 12h2.3M19.2 12h2.3M4.8 19.2l1.6-1.6M17.6 6.4l1.6-1.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const MoonIcon = () => (
  <svg {...baseProps}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" fill="currentColor" />
  </svg>
);

export const ChevronIcon = ({ rotated = false }) => (
  <svg {...baseProps} style={{ transform: rotated ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }}>
    <path d="m7 10 5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const PlusIcon = () => (
  <svg {...baseProps}>
    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

export const MinusIcon = () => (
  <svg {...baseProps}>
    <path d="M5 12h14" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

export const TrashIcon = () => (
  <svg {...baseProps} aria-hidden="true">
    <path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const StarIcon = ({ filled = false }) => (
  <svg {...baseProps} viewBox="0 0 24 24">
    <path
      d="m12 3.8 2.6 5.5 6 .9-4.3 4.2 1 6-5.3-2.9-5.3 2.9 1-6-4.3-4.2 6-.9L12 3.8Z"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
  </svg>
);