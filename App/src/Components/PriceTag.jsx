const PriceTag = ({ price, currency = '₽', oldPrice }) => {
  return (
    <div className="price-tag">
      {oldPrice && (
        <span className="old-price">{oldPrice.toLocaleString()} {currency}</span>
      )}
      <span className="current-price">{price.toLocaleString()} {currency}</span>
    </div>
  );
};

export default PriceTag;