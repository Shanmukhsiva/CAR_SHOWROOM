function CarCard({ car }) {
  return (
    <div className="card">
      <img src={car.image} alt={car.name} />
      <h3>{car.name}</h3>
      <p>{car.price}</p>
      <span>{car.offer}</span>
      <button>View Details</button>
    </div>
  );
}

export default CarCard;