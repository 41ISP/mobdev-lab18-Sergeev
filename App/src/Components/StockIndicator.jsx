const getColor = (count) => {
  if (count === 0) return 'gray';
  if (count <= 2) return 'red';
  if (count <= 10) return 'yellow';
  return 'green';
};

const StockIndicator = ({ stockCount }) => {
  const color = getColor(stockCount);
  let text;

  switch (color) {
    case 'green':
      text = 'Много';
      break;
    case 'yellow':
      text = 'Мало';
      break;
    case 'red':
      text = 'Очень мало';
      break;
    case 'gray':
      text = 'Нет в наличии';
      break;
    default:
      text = '';
  }

  return (
    <div className={`stock-indicator stock-${color}`}>
      {text}
    </div>
  );
};

export default StockIndicator;