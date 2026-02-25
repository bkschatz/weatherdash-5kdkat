import { useState, useRef, useEffect } from 'react';
import type { GeoResult } from './types';
import { searchCities } from './api';

interface Props {
  onSelect: (city: GeoResult) => void;
}

export default function SearchBar({ onSelect }: Props) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeoResult[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  function handleChange(value: string) {
    setQuery(value);
    clearTimeout(timerRef.current);
    if (value.trim().length < 2) {
      setResults([]);
      setOpen(false);
      return;
    }
    setLoading(true);
    timerRef.current = setTimeout(async () => {
      try {
        const res = await searchCities(value.trim());
        setResults(res);
        setOpen(res.length > 0);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);
  }

  function select(city: GeoResult) {
    onSelect(city);
    setQuery('');
    setResults([]);
    setOpen(false);
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="Search for a city..."
          className="w-full rounded-xl border border-teal-200 bg-white px-4 py-3 pl-10 text-gray-800 placeholder-gray-400 shadow-sm focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-200"
        />
        <svg className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        {loading && (
          <div className="absolute right-3 top-3.5 w-5 h-5 border-2 border-teal-200 border-t-teal-500 rounded-full animate-spin" />
        )}
      </div>

      {open && (
        <ul className="absolute z-10 mt-1 w-full rounded-xl border border-teal-100 bg-white shadow-lg overflow-hidden">
          {results.map((r, i) => (
            <li key={i}>
              <button
                onClick={() => select(r)}
                className="w-full text-left px-4 py-3 hover:bg-teal-50 transition-colors cursor-pointer"
              >
                <span className="font-medium text-gray-800">{r.name}</span>
                <span className="text-gray-500 text-sm ml-2">
                  {r.admin1 ? `${r.admin1}, ` : ''}{r.country}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
