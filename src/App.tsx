
import { useState } from "react";
import "./App.css";
import { vehicles } from "./data/vehicles";
import carImages from "./data/car-images.json";
import type { BodyType } from "./types/vehicle";

const imageMap = new Map(
  carImages.map((car) => [
    car.name.trim().toLowerCase(),
    `/${car.file}`,
  ])
);

const cars = vehicles.map((vehicle, index) => ({
  ...vehicle,
  id: `${vehicle.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}-${index}`,
  imageUrl: imageMap.get(vehicle.name.trim().toLowerCase()) ?? "",
}));

type Car = (typeof cars)[number];

const bodyTypes: BodyType[] = [
  "Hatchback",
  "Sedan",
  "SUV",
  "Crossover",
  "MPV",
  "Pickup",
  "Van",
  "Coupe",
  "Other",
];

function formatPrice(price: number): string {
  return `PKR ${(price / 100000).toLocaleString("en-PK", {
    maximumFractionDigits: 2,
  })} lakh`;
}

function App() {
  const [budget, setBudget] = useState("10000000");
  const [bodyType, setBodyType] = useState("Any");
  const [fuelType, setFuelType] = useState("Any");
  const [searched, setSearched] = useState(false);
  const [comparison, setComparison] = useState<string[]>([]);

  const recommendations = cars.filter(
    (car) =>
      car.price <= Number(budget) &&
      (bodyType === "Any" || car.bodyType === bodyType) &&
      (fuelType === "Any" || car.fuelCategory === fuelType)
  );

  function findCars() {
    setSearched(true);

    document.getElementById("recommendations")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  function toggleComparison(id: string) {
    setComparison((current) => {
      if (current.includes(id)) {
        return current.filter((item) => item !== id);
      }

      if (current.length >= 3) return current;

      return [...current, id];
    });
  }

  const selectedCars = cars.filter((car) =>
    comparison.includes(car.id)
  );

  const comparisonRows: {
    label: string;
    getValue: (car: Car) => string;
  }[] = [
    { label: "Price", getValue: (car) => formatPrice(car.price) },
    { label: "Body Type", getValue: (car) => car.bodyType },
    { label: "Fuel", getValue: (car) => car.fuelCategory },
    {
      label: "Fuel Average",
      getValue: (car) =>
        car.fuelCategory === "Electric" ? "N/A" : `${car.fuelAvg} km/L`,
    },
    { label: "Horsepower", getValue: (car) => `${car.horsepower} HP` },
    { label: "Torque", getValue: (car) => `${car.torque} Nm` },
    { label: "Top Speed", getValue: (car) => `${car.topSpeed} km/h` },
    { label: "0–100 km/h", getValue: (car) => `${car.acceleration} sec` },
    { label: "Safety", getValue: (car) => `${car.safety}/10` },
  ];

  return (
    <div className="app">
      <header className="navbar">
        <a className="brand" href="#home">
          <span className="brand-icon">C</span>
          <span>
            CarMatch<span className="brand-ai"> AI</span>
          </span>
        </a>

        <nav className="nav-links">
          <a className="active" href="#home">Home</a>
          <a href="#find-cars">Find Cars</a>
          <a href="#recommendations">Recommendations</a>
          <a href="#compare">Compare</a>
        </nav>

        <a className="login-button" href="#find-cars">
          Get Started ↗
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot" />
              SMARTER CAR BUYING STARTS HERE
            </div>

            <h1>
              Find the car
              <br />
              that fits <span>your life.</span>
            </h1>

            <p className="hero-description">
              Your budget. Your lifestyle. Your perfect match.
              Discover brand-new vehicles available in Pakistan
              and find the right one for you.
            </p>

            <div className="hero-actions">
              <a className="primary-button" href="#find-cars">
                Find My Perfect Car <span>↗</span>
              </a>
              <a className="secondary-button" href="#recommendations">
                Explore Cars <span>→</span>
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <strong>AI-powered</strong>
                <span>Smart matching</span>
              </div>
              <div>
                <strong>Pakistan Market</strong>
                <span>Local vehicle database</span>
              </div>
              <div>
                <strong>Easy comparison</strong>
                <span>Compare up to 3 cars</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow" />
            <img
              className="hero-car"
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=90"
              alt="Modern car"
            />
            <div className="floating-card">
              <span className="floating-icon">✦</span>
              <div>
                <strong>Your next car awaits</strong>
                <p>Matched to your preferences</p>
              </div>
            </div>
            <div className="visual-caption">DRIVE WHAT MOVES YOU.</div>
          </div>
        </section>

        <section className="finder-section" id="find-cars">
          <div className="section-heading">
            <div>
              <span className="section-label">YOUR SEARCH STARTS HERE</span>
              <h2>Find your perfect match.</h2>
              <p>Choose your budget, body style and preferred fuel.</p>
            </div>
            <span className="step-label">01 / YOUR PREFERENCES</span>
          </div>

          <div className="preference-panel">
            <label>
              <span>Maximum budget</span>
              <select value={budget} onChange={(event) => setBudget(event.target.value)}>
                <option value="3000000">Up to 30 lakh</option>
                <option value="5000000">Up to 50 lakh</option>
                <option value="7000000">Up to 70 lakh</option>
                <option value="10000000">Up to 1 crore</option>
                <option value="15000000">Up to 1.5 crore</option>
                <option value="20000000">Up to 2 crore</option>
                <option value="30000000">Up to 3 crore</option>
                <option value="50000000">Up to 5 crore</option>
                <option value="100000000">Up to 10 crore</option>
              </select>
            </label>

            <label>
              <span>Preferred body type</span>
              <select value={bodyType} onChange={(event) => setBodyType(event.target.value)}>
                <option value="Any">Any body type</option>
                {bodyTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </label>

            <label>
              <span>Fuel type</span>
              <select value={fuelType} onChange={(event) => setFuelType(event.target.value)}>
                <option value="Any">Any fuel type</option>
                <option value="Petrol">Petrol</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Electric">Electric</option>
                <option value="Diesel">Diesel</option>
                <option value="Plug-in Hybrid">Plug-in Hybrid</option>
              </select>
            </label>

            <button type="button" className="primary-button search-button" onClick={findCars}>
              Find Matches <span>→</span>
            </button>
          </div>
        </section>

        <section className="recommendations-section" id="recommendations">
          <div className="section-heading">
            <div>
              <span className="section-label">YOUR VEHICLE COLLECTION</span>
              <h2>{searched ? "Your car matches." : "Explore vehicles."}</h2>
              <p>
                {searched
                  ? "Vehicles matching your selected preferences."
                  : "Explore vehicles available in our database."}
              </p>
            </div>
            <span className="step-label">{recommendations.length} MATCHES</span>
          </div>

          {recommendations.length > 0 ? (
            <div className="car-grid">
              {recommendations.map((car) => (
                <article className="car-card" key={car.id}>
                  <div className="car-image-wrap">
                    {car.imageUrl ? (
                      <img
                        src={car.imageUrl}
                        alt={`${car.name} vehicle`}
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="car-image-placeholder">
                        <span>🚘</span>
                        <p>{car.name}</p>
                        <small>Image unavailable</small>
                      </div>
                    )}

                    <span className="car-type">{car.bodyType}</span>

                    {car.model3dUrl && (
                      <span className="model-3d-label">3D Available</span>
                    )}
                  </div>

                  <div className="car-card-content">
                    <div className="car-title-row">
                      <h3>{car.name}</h3>
                      <span className="car-fuel">{car.fuelCategory}</span>
                    </div>

                    <p>
                      {car.horsepower} HP · {car.torque} Nm torque
                      <br />
                      {car.fuelCategory === "Electric"
                        ? "Fully electric vehicle"
                        : `Fuel average: ${car.fuelAvg} km/L`}
                    </p>

                    <div className="car-card-bottom">
                      <strong>{formatPrice(car.price)}</strong>
                      <button
                        type="button"
                        className={comparison.includes(car.id) ? "compare-toggle selected" : "compare-toggle"}
                        onClick={() => toggleComparison(car.id)}
                      >
                        {comparison.includes(car.id) ? "✓ Added" : "+ Compare"}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span>⌕</span>
              <h3>No matching vehicles found</h3>
              <p>Try increasing your budget or changing your filters.</p>
            </div>
          )}

          <p className="data-note">
            Prices are database estimates. Confirm current showroom
            prices and availability with the authorized dealer.
          </p>
        </section>

        <section className="compare-section" id="compare">
          <div>
            <span className="section-label">MAKE A CONFIDENT DECISION</span>
            <h2>Compare before you decide.</h2>
            <p>
              {comparison.length
                ? `${comparison.length} vehicles selected for comparison.`
                : "Select up to three vehicles above to compare them."}
            </p>
          </div>

          <button
            type="button"
            className="secondary-button"
            onClick={() =>
              document.getElementById("comparison-results")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Review Comparison →
          </button>
        </section>

        {selectedCars.length > 0 && (
          <section className="comparison-results" id="comparison-results">
            <h2>Vehicle Comparison</h2>
            <div className="comparison-table-wrap">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th>Specification</th>
                    {selectedCars.map((car) => (
                      <th key={car.id}>{car.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row.label}>
                      <td>{row.label}</td>
                      {selectedCars.map((car) => (
                        <td key={car.id}>{row.getValue(car)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <a className="brand" href="#home">
          <span className="brand-icon">C</span>
          <span>CarMatch<span className="brand-ai"> AI</span></span>
        </a>
        <p>Make every drive a better match.</p>
        <span>CarMatch AI · Student Project</span>
      </footer>
    </div>
  );
}

export default App;
