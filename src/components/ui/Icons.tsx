import React from "react";

export const SunLargeIcon = ({ className = "" }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="12" cy="12" r="6" />
    <path
      d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    />
  </svg>
);


export const RedMarker: React.FC = () => (
  <span className="inline-block w-2 h-2 bg-red-600 mr-2 rounded-sm transform rotate-45"></span>
);


export const CloudIcon = ({ className = "text-gray-400" }) => (
  <svg
    className={`w-6 h-6 my-1 ${className}`}
    fill="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M17.5 18H5.5A4.5 4.5 0 014 9.5C4 7.02 6.02 5 8.5 5c1.45 0 2.73.68 3.56 1.74A4.5 4.5 0 0117.5 7.5a4.5 4.5 0 01-.13 9.99z"
      fill="currentColor"
    />
  </svg>
);