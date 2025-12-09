import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Users, Sprout, UserCircle, Briefcase, UsersRound, FileText, ClipboardCheck, CheckCircle2, MessageCircle, ArrowRight } from 'lucide-react';
import HomeBanner from '../components/HomeBanner';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import SchemeCard from '../components/SchemeCard';
import { getAllSchemes } from '../services/api';
import './Home.css';

function Home() {
  const [schemesData, setSchemesData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        const data = await getAllSchemes();
        setSchemesData(data);
      } catch (error) {
        console.error('Error fetching schemes:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSchemes();
  }, []);

  const featuredSchemes = schemesData.slice(0, 6);
  const categories = [
    { name: 'Students', Icon: GraduationCap, count: schemesData.filter(s => s.category === 'Students').length },
    { name: 'Women', Icon: Users, count: schemesData.filter(s => s.category === 'Women').length },
    { name: 'Farmers', Icon: Sprout, count: schemesData.filter(s => s.category === 'Farmers').length },
    { name: 'Senior Citizens', Icon: UserCircle, count: schemesData.filter(s => s.category === 'Senior Citizens').length },
    { name: 'Business', Icon: Briefcase, count: schemesData.filter(s => s.category === 'Business').length },
    { name: 'General', Icon: UsersRound, count: schemesData.filter(s => s.category === 'General').length }
  ];

  if (loading) {
    return (
      <div className="home-page">
        <HomeBanner />
        <div className="home-content" style={{ textAlign: 'center', padding: '4rem' }}>
          <p>Loading schemes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="home-page">
      <HomeBanner />
      
      <div className="home-content">
        <section className="search-section">
          <SearchBar />
        </section>

        <section className="categories-section">
          <h2 className="section-title">Browse by Category</h2>
          <div className="categories-grid">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/schemes?category=${category.name}`}
                className="category-card"
              >
                <category.Icon className="category-card-icon" size={40} />
                <h3 className="category-card-name">{category.name}</h3>
                <p className="category-card-count">{category.count} Schemes</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="featured-schemes-section">
          <div className="section-header">
            <h2 className="section-title">Featured Schemes</h2>
            <Link to="/schemes" className="view-all-link">
              View All <ArrowRight size={18} />
            </Link>
          </div>
          <div className="schemes-grid">
            {featuredSchemes.map((scheme) => (
              <SchemeCard key={scheme.id} scheme={scheme} />
            ))}
          </div>
        </section>

        <section className="info-section">
          <div className="info-cards">
            <div className="info-card">
              <ClipboardCheck className="info-icon" size={40} />
              <h3>Easy Application</h3>
              <p>Step-by-step guidance for applying to schemes</p>
            </div>
            <div className="info-card">
              <CheckCircle2 className="info-icon" size={40} />
              <h3>Eligibility Check</h3>
              <p>Quick check to see which schemes you qualify for</p>
            </div>
            <div className="info-card">
              <FileText className="info-icon" size={40} />
              <h3>Document Guide</h3>
              <p>Complete list of required documents with templates</p>
            </div>
            <div className="info-card">
              <MessageCircle className="info-icon" size={40} />
              <h3>24/7 Support</h3>
              <p>Get help anytime through our support channels</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;

