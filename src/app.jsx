import { useSelector } from "react-redux";
import CarCard from "./components/CarCard";
import "./App.css";

function App() {
  const cars = useSelector((state) => state.cars.cars);

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <h1>🚗 AutoDrive Showroom</h1>

        <p>
          Discover Luxury, Sports, SUVs & Electric Cars at the Best Prices.
        </p>

        <button className="hero-btn">
          Explore Cars
        </button>
      </section>

      {/* Featured Heading */}
      <section className="featured">
        <h2>🔥 Featured Cars</h2>
        <p>Choose your dream car from our premium collection.</p>
      </section>

      {/* Car List */}
      <section className="cars">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </section>

      {/* Footer */}
      <footer className="footer">
        <h3>🚘 AutoDrive Showroom</h3>

        <p>
          Premium Cars • Best Offers • Luxury Experience
        </p>

        <p>© 2026 AutoDrive. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default App;