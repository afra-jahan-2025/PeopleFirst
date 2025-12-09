import { FileText, GraduationCap, Users, Sprout, UserCircle, Briefcase, UsersRound } from 'lucide-react';
import './CategoryFilter.css';

const categories = [
  { name: 'All', Icon: FileText },
  { name: 'Students', Icon: GraduationCap },
  { name: 'Women', Icon: Users },
  { name: 'Farmers', Icon: Sprout },
  { name: 'Senior Citizens', Icon: UserCircle },
  { name: 'Business', Icon: Briefcase },
  { name: 'General', Icon: UsersRound }
];

function CategoryFilter({ selectedCategory, onCategoryChange }) {
  return (
    <div className="category-filter">
      <h3 className="filter-title">Filter by Category</h3>
      <div className="category-buttons">
        {categories.map((category) => (
          <button
            key={category.name}
            className={`category-button ${selectedCategory === category.name ? 'active' : ''}`}
            onClick={() => onCategoryChange(category.name)}
          >
            <category.Icon className="category-icon" size={20} />
            <span className="category-name">{category.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default CategoryFilter;

