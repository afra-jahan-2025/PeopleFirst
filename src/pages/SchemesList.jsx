import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import CategoryFilter from '../components/CategoryFilter';
import SchemeCard from '../components/SchemeCard';
import SearchBar from '../components/SearchBar';
import { getAllSchemes } from '../services/api';
import './SchemesList.css';

function SchemesList() {
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredSchemes, setFilteredSchemes] = useState([]);
  const [allSchemes, setAllSchemes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        const data = await getAllSchemes();
        setAllSchemes(data);
      } catch (error) {
        console.error('Error fetching schemes:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSchemes();
  }, []);

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    const searchParam = searchParams.get('search');
    
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
    if (searchParam) {
      setSearchTerm(searchParam);
    }
  }, [searchParams]);

  useEffect(() => {
    let filtered = allSchemes;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(scheme => scheme.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm.trim()) {
      filtered = filtered.filter(scheme =>
        scheme.scheme_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        scheme.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        scheme.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredSchemes(filtered);
  }, [selectedCategory, searchTerm, allSchemes]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  return (
    <div className="schemes-list-page">
      <div className="schemes-header">
        <h1 className="page-title">All Government Schemes</h1>
        <p className="page-subtitle">
          Browse through all available government schemes and find the ones that match your needs
        </p>
      </div>

      <div className="schemes-content">
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem' }}>
            <p>Loading schemes...</p>
          </div>
        ) : (
          <>
            <div className="filters-section">
              <SearchBar onSearch={handleSearch} />
              <CategoryFilter
                selectedCategory={selectedCategory}
                onCategoryChange={handleCategoryChange}
              />
            </div>

            <div className="results-section">
              <div className="results-header">
                <p className="results-count">
                  {filteredSchemes.length} {filteredSchemes.length === 1 ? 'scheme' : 'schemes'} found
                  {selectedCategory !== 'All' && ` in ${selectedCategory}`}
                  {searchTerm && ` matching "${searchTerm}"`}
                </p>
              </div>

              {filteredSchemes.length > 0 ? (
                <div className="schemes-grid">
                  {filteredSchemes.map((scheme) => (
                    <SchemeCard key={scheme.id} scheme={scheme} />
                  ))}
                </div>
              ) : (
                <div className="no-results">
                  <h3>No schemes found</h3>
                  <p>Try adjusting your filters or search terms</p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default SchemesList;

