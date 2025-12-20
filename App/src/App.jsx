import { products } from './data';
import './App.css';
import ProductList from './Components/ProductList';
import ProductStats from './Components/ProductStats';
import CategoryFilter from './Components/CategoryFilter';
import PriceTag from './Components/PriceTag';
import StockIndicator from './Components/StockIndicator';

const App = () => {
  // Получаем уникальные категории из всех товаров
  const categories = ['Все', ...new Set(products.map(p => p.category))];
  
  // Пока используем статическую фильтрацию (на следующих парах добавите состояние)
  const activeCategory = 'Все';
  
  // Фильтруем товары по категории
  const filteredProducts = activeCategory === 'Все' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="app">
      <header className="app-header">
        <h1>🛒 Интернет-магазин</h1>
        <p className="app-subtitle">Лучшие товары для вас</p>
      </header>
      
      <CategoryFilter
        categories={categories} 
        activeCategory={activeCategory}
      />
      
<ProductStats products={products} />

<PriceTag price={products.price}/>

<StockIndicator stockCount={products.inStock ? 1 : 0} />

      <ProductList 
        products={filteredProducts}
        title="Наши товары"
      />
    </div>
  );
};

export default App;