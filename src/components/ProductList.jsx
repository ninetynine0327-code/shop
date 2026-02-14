import { products2 } from '../Data/products2';

function Shop2() {
  return (
    <div>
      {products2.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>ราคา: {product.price} บาท</p>
        </div>
      ))}
    </div>
  );
}