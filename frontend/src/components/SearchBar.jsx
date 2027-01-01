import { Search, X } from 'lucide-react';

export default function SearchBar({ value, onChange, placeholder = 'Search educational topics, risks, FAQs...' }) {
  return (
    <div className="search-bar">
      <Search size={19} className="search-bar-icon" aria-hidden="true" />
      <input
        type="text"
        className="search-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      {value && (
        <button
          type="button"
          className="search-clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
