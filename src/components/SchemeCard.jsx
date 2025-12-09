import { Link } from 'react-router-dom';
import { GraduationCap, Users, Sprout, UserCircle, Briefcase, UsersRound, FileText, ArrowRight } from 'lucide-react';
import './SchemeCard.css';

function SchemeCard({ scheme }) {
  const getStatusClass = (status) => {
    switch (status) {
      case 'Open':
        return 'status-open';
      case 'Closed':
        return 'status-closed';
      case 'Coming Soon':
        return 'status-coming-soon';
      default:
        return '';
    }
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'Students': GraduationCap,
      'Women': Users,
      'Farmers': Sprout,
      'Senior Citizens': UserCircle,
      'Business': Briefcase,
      'General': UsersRound
    };
    const IconComponent = icons[category] || FileText;
    return <IconComponent size={16} />;
  };

  return (
    <div className="scheme-card">
      <div className="scheme-card-header">
        <div className="scheme-category-badge">
          <span className="category-icon">{getCategoryIcon(scheme.category)}</span>
          <span className="category-text">{scheme.category}</span>
        </div>
        <span className={`scheme-status ${getStatusClass(scheme.status)}`}>
          {scheme.status}
        </span>
      </div>

      <div className="scheme-card-body">
        <h3 className="scheme-name">{scheme.scheme_name}</h3>
        <p className="scheme-description">{scheme.description}</p>
        
        <div className="scheme-benefit">
          <span className="benefit-label">Benefit:</span>
          <span className="benefit-value">{scheme.benefit}</span>
        </div>
      </div>

      <div className="scheme-card-footer">
        <Link to={`/schemes/${scheme.id}`} className="scheme-details-link">
          View Details <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}

export default SchemeCard;

