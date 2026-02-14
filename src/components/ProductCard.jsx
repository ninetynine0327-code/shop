import '../App.css';

function ProductCard(props) {
  return (
    <div className="col-lg-4 col-md-6 mb-4 d-flex">
      <div className="card w-100 shadow-lg">
        <img 
          src={props.image} 
          className="card-img-top" 
          alt={props.name}
          style={{ height: '280px', objectFit: 'cover', padding: '10px' }}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title text-white mb-2">{props.name}</h5>
          <p className="card-text text-secondary small flex-grow-1">
            {props.description}
          </p>
          <div className="mt-3">
            <p className="h4 text-success mb-3">฿{props.price}</p>
            <button className="btn-order">
              add order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;