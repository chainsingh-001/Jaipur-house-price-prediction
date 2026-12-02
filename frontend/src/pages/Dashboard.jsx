function Dashboard() {
  return (
    <div className="page">

      {/* HERO */}

      <section className="dashboard-hero">

        <div className="hero-badge">
          MACHINE LEARNING PROJECT
        </div>

        <h1>
          Jaipur House Price
          <span> Prediction System</span>
        </h1>

        <p>
          A machine-learning based system for estimating
          residential property prices in Jaipur using
          property characteristics and engineered
          real-estate features.
        </p>

        <div className="hero-actions">

          <a
            href="/prediction"
            className="primary-link"
          >
            Predict a Property →
          </a>

          <a
            href="/analytics"
            className="secondary-link"
          >
            View Analytics
          </a>

        </div>

      </section>

      {/* PROBLEM STATEMENT */}

      <section className="content-section">

        <div className="section-label">
          01 — PROBLEM STATEMENT
        </div>

        <div className="two-column">

          <div>
            <h2>
              Understanding property prices
              through data.
            </h2>
          </div>

          <div>
            <p className="large-text">
              Residential property prices vary considerably
              based on factors such as location, property
              size, number of bedrooms and bathrooms,
              furnishing, parking facilities, transaction
              type and property status.
            </p>

            <p>
              Manual estimation can be difficult because
              multiple factors interact with each other.
              This project applies data engineering and
              machine learning techniques to identify
              relationships within property listing data
              and produce a data-driven price estimate.
            </p>
          </div>

        </div>

      </section>

      {/* OBJECTIVES */}

      <section className="content-section">

        <div className="section-label">
          02 — OBJECTIVES
        </div>

        <div className="objective-grid">

          <div className="objective-card">
            <div className="objective-number">
              01
            </div>

            <h3>
              Prepare Property Data
            </h3>

            <p>
              Clean, transform and engineer the
              residential property dataset for
              machine-learning applications.
            </p>
          </div>

          <div className="objective-card">
            <div className="objective-number">
              02
            </div>

            <h3>
              Identify Important Patterns
            </h3>

            <p>
              Analyse how property characteristics
              and location-related information
              influence house prices.
            </p>
          </div>

          <div className="objective-card">
            <div className="objective-number">
              03
            </div>

            <h3>
              Train a Prediction Model
            </h3>

            <p>
              Compare regression approaches and
              select a suitable model for price
              prediction.
            </p>
          </div>

          <div className="objective-card">
            <div className="objective-number">
              04
            </div>

            <h3>
              Build a Prediction System
            </h3>

            <p>
              Expose the trained model through
              FastAPI and provide an interactive
              React interface.
            </p>
          </div>

        </div>

      </section>

      {/* METHODOLOGY */}

      <section className="content-section">

        <div className="section-label">
          03 — PROPOSED METHODOLOGY
        </div>

        <h2 className="methodology-title">
          From raw property listings to
          machine-learning predictions.
        </h2>

        <div className="methodology">

          <div className="method-step">
            <span>01</span>
            <div>
              <h3>Data Collection</h3>
              <p>
                Property listing data is collected
                and assembled into a structured
                dataset.
              </p>
            </div>
          </div>

          <div className="method-step">
            <span>02</span>
            <div>
              <h3>Data Engineering</h3>
              <p>
                Missing values, inconsistent values,
                categorical fields and duplicate or
                unsuitable information are handled.
              </p>
            </div>
          </div>

          <div className="method-step">
            <span>03</span>
            <div>
              <h3>Feature Engineering</h3>
              <p>
                Derived variables such as area per BHK,
                bathrooms per BHK, parking indicators,
                readiness status and luxury indicators
                are created.
              </p>
            </div>
          </div>

          <div className="method-step">
            <span>04</span>
            <div>
              <h3>Model Training</h3>
              <p>
                Regression models are trained and
                evaluated using appropriate metrics.
              </p>
            </div>
          </div>

          <div className="method-step">
            <span>05</span>
            <div>
              <h3>Model Selection</h3>
              <p>
                The best-performing model is selected
                based on validation performance.
              </p>
            </div>
          </div>

          <div className="method-step">
            <span>06</span>
            <div>
              <h3>Deployment</h3>
              <p>
                The trained pipeline is exposed through
                FastAPI and consumed by the React
                frontend.
              </p>
            </div>
          </div>

        </div>

      </section>

      {/* ARCHITECTURE */}

      <section className="content-section">

        <div className="section-label">
          04 — SYSTEM ARCHITECTURE
        </div>

        <div className="architecture">

          <div className="architecture-box">
            <strong>Property Data</strong>
            <span>Raw listings</span>
          </div>

          <div className="architecture-arrow">→</div>

          <div className="architecture-box">
            <strong>Data Engineering</strong>
            <span>Cleaning + features</span>
          </div>

          <div className="architecture-arrow">→</div>

          <div className="architecture-box">
            <strong>XGBoost</strong>
            <span>Regression model</span>
          </div>

          <div className="architecture-arrow">→</div>

          <div className="architecture-box">
            <strong>FastAPI</strong>
            <span>Prediction API</span>
          </div>

          <div className="architecture-arrow">→</div>

          <div className="architecture-box">
            <strong>React</strong>
            <span>User interface</span>
          </div>

        </div>

      </section>

      {/* TECHNOLOGY */}

      <section className="content-section">

        <div className="section-label">
          05 — TECHNOLOGY STACK
        </div>

        <div className="tech-grid">

          <div className="tech-card">
            <span>DATA</span>
            <strong>Python</strong>
            <p>
              Pandas • NumPy • Jupyter
            </p>
          </div>

          <div className="tech-card">
            <span>MACHINE LEARNING</span>
            <strong>XGBoost</strong>
            <p>
              Regression • Scikit-learn
            </p>
          </div>

          <div className="tech-card">
            <span>BACKEND</span>
            <strong>FastAPI</strong>
            <p>
              REST API • Uvicorn
            </p>
          </div>

          <div className="tech-card">
            <span>FRONTEND</span>
            <strong>React</strong>
            <p>
              Vite • Axios • CSS
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Dashboard;