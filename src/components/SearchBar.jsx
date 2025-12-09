import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { getAllSchemes } from '../services/api';
import './SearchBar.css';

function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (searchTerm.trim().length > 0) {
        try {
          const allSchemes = await getAllSchemes();
          const filtered = allSchemes
            .filter(scheme =>
              scheme.scheme_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
              scheme.category.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .slice(0, 5);
          setSuggestions(filtered);
          setShowSuggestions(true);
        } catch (error) {
          console.error('Error fetching suggestions:', error);
          setSuggestions([]);
        }
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    };
    
    fetchSuggestions();
  }, [searchTerm]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchTerm);
    }
    navigate(`/schemes?search=${encodeURIComponent(searchTerm)}`);
    setShowSuggestions(false);
  };

  const handleSuggestionClick = (scheme) => {
    setSearchTerm(scheme.scheme_name);
    setShowSuggestions(false);
    navigate(`/schemes/${scheme.id}`);
  };

  const handleSuggestionMouseDown = (e, scheme) => {
    e.preventDefault(); // Prevent input blur
    handleSuggestionClick(scheme);
  };

  return (
    <div className="search-bar-container">
      <form onSubmit={handleSearch} className="search-form">
        <div className="search-input-wrapper">
          <input
            type="text"
            className="search-input"
            placeholder="Search schemes by name or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={() => searchTerm && setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          />
          <button type="submit" className="search-button">
            <Search className="search-icon" size={20} />
          </button>
        </div>

        {showSuggestions && suggestions.length > 0 && (
          <div className="suggestions-dropdown">
            {suggestions.map((scheme) => (
              <div
                key={scheme.id}
                className="suggestion-item"
                onMouseDown={(e) => handleSuggestionMouseDown(e, scheme)}
              >
                <div className="suggestion-name">{scheme.scheme_name}</div>
                <div className="suggestion-category">{scheme.category}</div>
              </div>
            ))}
          </div>
        )}
      </form>
    </div>
  );
}

export default SearchBar;

