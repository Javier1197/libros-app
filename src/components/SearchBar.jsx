import { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({ libros, onSelect, onClear }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  
  const wrapperRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    
    if (value.trim() === '') {
      setIsOpen(false);
      setResults([]);
      onClear();
      return;
    }

    const searchTerm = value.toLowerCase();
    const filtered = libros.filter(libro => 
      libro.titulo.toLowerCase().includes(searchTerm) || 
      libro.autor.toLowerCase().includes(searchTerm)
    );
    
    setResults(filtered);
    setIsOpen(true);
  };

  const handleSelect = (libro) => {
    setQuery(libro.titulo); 
    setIsOpen(false); 
    onSelect(libro); 
  };

  const handleClear = () => {
    setQuery('');
    setIsOpen(false);
    setResults([]);
    onClear(); 
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-2xl mx-auto mb-8 z-40">
      <div className="relative flex items-center">
        <Search className="absolute left-4 text-gray-400 dark:text-gray-500" size={20} />
        <input 
          type="text" 
          value={query}
          onChange={handleSearch}
          onFocus={() => query.trim() !== '' && setIsOpen(true)}
          placeholder="Buscar libro por título o autor..." 
          className="w-full pl-12 pr-10 py-3.5 rounded-full border border-gray-200 dark:border-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-700 dark:text-gray-100 bg-white dark:bg-gray-800"
        />
        {query && (
          <button onClick={handleClear} className="absolute right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition cursor-pointer">
            <X size={20} />
          </button>
        )}
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute top-full mt-2 w-full bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 max-h-80 overflow-y-auto overflow-x-hidden animate-in fade-in slide-in-from-top-2">
          {results.map((libro) => (
            <div 
              key={libro.id} 
              onClick={() => handleSelect(libro)}
              className="flex items-center px-4 py-3 hover:bg-blue-50 dark:hover:bg-gray-700 cursor-pointer border-b border-gray-50 dark:border-gray-700 last:border-0 transition"
            >
              <img 
                src={libro.portada_url || 'https://via.placeholder.com/40'} 
                alt={libro.titulo} 
                className="w-10 h-14 object-cover rounded shadow-sm mr-4" 
              />
              <div className="flex flex-col">
                <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100 line-clamp-1">{libro.titulo}</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">{libro.autor}</p>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {isOpen && results.length === 0 && query.trim() !== '' && (
         <div className="absolute top-full mt-2 w-full bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 p-6 text-center text-gray-500 dark:text-gray-400">
            No se encontraron libros que coincidan con "<span className="font-semibold text-gray-700 dark:text-gray-200">{query}</span>"
         </div>
      )}
    </div>
  );
}