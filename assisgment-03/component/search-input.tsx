"use client";

export default function SearchInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="search-field">
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="8.8" cy="8.8" r="5.8" />
        <path d="m13.2 13.2 4 4" />
      </svg>
      <input
        aria-label="Search students"
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search students..."
        type="search"
        value={value}
      />
      <kbd>⌘ K</kbd>
    </label>
  );
}
