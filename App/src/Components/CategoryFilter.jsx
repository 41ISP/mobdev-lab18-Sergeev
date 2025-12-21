import './CategoryFilter.css';
import Badge from './Badge';

const CategoryFilter = ({ categories, activeCategory }) => {
  return (
    <div className="category-filter">
      <h3 className="filter-title">Категории:</h3>
      <div className="category-list">
        {categories.map((category) => (
          <div 
            key={category}
            className={`category-item ${activeCategory === category ? 'active' : ''}`}
          >
            <Badge text={category} type="category" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;