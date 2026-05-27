"use client";

import styles from "./SearchField.module.css";

const SearchIcon = ({ size = 18 }) => (
  <svg
    aria-hidden="true"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
);

export default function SearchField({
  className = "",
  icon = true,
  iconSize = 18,
  inputClassName = "",
  placeholder = "Search...",
  type = "text",
  ...inputProps
}) {
  return (
    <div className={`${styles.searchField} ${className}`}>
      {icon && <SearchIcon size={iconSize} />}
      <input
        className={inputClassName}
        type={type}
        placeholder={placeholder}
        {...inputProps}
      />
    </div>
  );
}
