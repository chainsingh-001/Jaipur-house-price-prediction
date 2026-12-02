import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
} from "recharts";

import "./Analytics.css";

/* =========================================================
   NOTEBOOK DATA
========================================================= */

/* Model comparison from augmented_data(2).ipynb */
const modelData = [
  {
    model: "XGBoost",
    r2: 0.8926,
    mae: 22.73,
    rmse: 38.54,
  },
  {
    model: "CatBoost",
    r2: 0.8876,
    mae: 23.41,
    rmse: 39.42,
  },
  {
    model: "Random Forest",
    r2: 0.8416,
    mae: 27.2,
    rmse: 46.82,
  },
  {
    model: "Linear Regression",
    r2: 0.8188,
    mae: 31.98,
    rmse: 50.07,
  },
  {
    model: "Decision Tree",
    r2: 0.7917,
    mae: 31.49,
    rmse: 53.68,
  },
];

/* BHK distribution from notebook */
const bhkData = [
  { bhk: "1 BHK", properties: 122 },
  { bhk: "2 BHK", properties: 674 },
  { bhk: "3 BHK", properties: 874 },
  { bhk: "4 BHK", properties: 422 },
  { bhk: "5 BHK", properties: 152 },
  { bhk: "6 BHK", properties: 112 },
  { bhk: "7 BHK", properties: 47 },
  { bhk: "8 BHK", properties: 44 },
  { bhk: "9 BHK", properties: 26 },
  { bhk: "10 BHK", properties: 27 },
];

/* Property status from notebook */
const statusData = [
  {
    name: "Ready to Move",
    value: 1847,
  },
  {
    name: "Under Construction",
    value: 653,
  },
];

/* Price per square foot statistics */
const priceSqftData = [
  {
    label: "Minimum",
    value: 1631.41,
  },
  {
    label: "25th Percentile",
    value: 4264.08,
  },
  {
    label: "Median",
    value: 5614.63,
  },
  {
    label: "Mean",
    value: 6298.7,
  },
  {
    label: "75th Percentile",
    value: 7421.02,
  },
  {
    label: "Maximum",
    value: 17788.82,
  },
];

/* Final tuned XGBoost metrics */
const finalMetrics = {
  r2: 0.8983,
  mae: 22.55,
  rmse: 37.51,
};

/* Feature engineering */
const numericalFeatures = [
  "area_sqft",
  "bathrooms",
  "bhk",
  "area_per_bhk",
  "bathrooms_per_bhk",
  "parking_spaces",
  "covered_parking",
  "possession_year",
  "ready_to_move",
  "is_luxury_bhk",
];

const categoricalFeatures = [
  "furnishing",
  "transaction",
  "locality_clean",
  "society_grouped",
  "status_group",
];

const featureData = [
  {
    type: "Numerical",
    count: 10,
  },
  {
    type: "Categorical",
    count: 5,
  },
  {
    type: "Original / derived",
    count: 16,
  },
];

/* =========================================================
   CUSTOM TOOLTIP
========================================================= */

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) {
    return null;
  }

  return (
    <div className="analytics-tooltip">
      <div className="tooltip-label">{label}</div>

      {payload.map((item, index) => (
        <div className="tooltip-row" key={index}>
          <span>{item.name}</span>

          <strong>
            {typeof item.value === "number"
              ? item.value.toFixed(2)
              : item.value}
          </strong>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   METRIC CARD
========================================================= */

function MetricCard({ label, value, suffix, description, highlight = false }) {
  return (
    <div className={`analytics-metric-card ${highlight ? "highlight" : ""}`}>
      <div className="metric-label">{label}</div>

      <div className="metric-value">
        {value}
        {suffix && <span className="metric-suffix">{suffix}</span>}
      </div>

      {description && <div className="metric-description">{description}</div>}
    </div>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

function Analytics() {
  return (
    <main className="analytics-page">
      {/* =====================================================
          HEADER
      ===================================================== */}

      <section className="analytics-header">
        <div className="analytics-eyebrow">MACHINE LEARNING ANALYTICS</div>

        <h1>
          Jaipur Housing
          <span>Data & Model Analytics</span>
        </h1>

        <p>
          Explore the engineered Jaipur housing dataset, compare regression
          models, and understand the performance of the final XGBoost prediction
          system.
        </p>
      </section>

      {/* =====================================================
          DATASET KPI CARDS
      ===================================================== */}

      <section className="analytics-container">
        <div className="analytics-kpi-grid">
          <MetricCard
            label="PROPERTY RECORDS"
            value="2,500"
            description="Augmented Jaipur listings"
          />

          <MetricCard
            label="MODEL FEATURES"
            value="16"
            description="Engineered features"
          />

          <MetricCard
            label="FINAL MODEL R²"
            value="89.83"
            suffix="%"
            description="Held-out test performance"
            highlight
          />

          <MetricCard
            label="TEST SET"
            value="500"
            description="20% of the dataset"
          />
        </div>

        {/* =====================================================
            BEST MODEL PERFORMANCE
        ===================================================== */}

        <section className="analytics-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">FINAL MODEL</span>

              <h2>XGBoost Performance</h2>
            </div>

            <div className="model-badge">BEST MODEL</div>
          </div>

          <div className="final-model-grid">
            <div className="final-model-card">
              <div className="final-model-title">XGBoost</div>

              <div className="final-model-subtitle">
                Tuned gradient boosting regression model
              </div>

              <div className="final-model-metrics">
                <div>
                  <span>R²</span>
                  <strong>{finalMetrics.r2.toFixed(4)}</strong>
                </div>

                <div>
                  <span>MAE</span>
                  <strong>₹{finalMetrics.mae.toFixed(2)} L</strong>
                </div>

                <div>
                  <span>RMSE</span>
                  <strong>₹{finalMetrics.rmse.toFixed(2)} L</strong>
                </div>
              </div>
            </div>

            <div className="final-model-explanation">
              <div className="explanation-title">Model configuration</div>

              <div className="parameter-grid">
                <div>
                  <span>Estimators</span>
                  <strong>500</strong>
                </div>

                <div>
                  <span>Learning Rate</span>
                  <strong>0.03</strong>
                </div>

                <div>
                  <span>Max Depth</span>
                  <strong>6</strong>
                </div>

                <div>
                  <span>Subsample</span>
                  <strong>0.8</strong>
                </div>

                <div>
                  <span>Column Sample</span>
                  <strong>0.8</strong>
                </div>

                <div>
                  <span>Random State</span>
                  <strong>42</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            MODEL COMPARISON
        ===================================================== */}

        <section className="analytics-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">MODEL EVALUATION</span>

              <h2>Regression Model Comparison</h2>

              <p>
                Test-set R² comparison across the models evaluated in the
                notebook.
              </p>
            </div>
          </div>

          <div className="chart-card">
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height={380}>
                <BarChart
                  data={modelData}
                  margin={{
                    top: 10,
                    right: 20,
                    left: 0,
                    bottom: 10,
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(148,163,184,0.10)"
                  />

                  <XAxis
                    dataKey="model"
                    tick={{
                      fill: "#94a3b8",
                      fontSize: 11,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    domain={[0.7, 0.95]}
                    tick={{
                      fill: "#64748b",
                      fontSize: 11,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip content={<ChartTooltip />} />

                  <Bar
                    dataKey="r2"
                    name="Test R²"
                    fill="#3b82f6"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* =====================================================
            ERROR METRICS
        ===================================================== */}

        <section className="analytics-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">ERROR ANALYSIS</span>

              <h2>MAE & RMSE Comparison</h2>

              <p>Lower values indicate lower prediction error.</p>
            </div>
          </div>

          <div className="chart-card">
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height={380}>
                <BarChart
                  data={modelData}
                  margin={{
                    top: 10,
                    right: 20,
                    left: 0,
                    bottom: 10,
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(148,163,184,0.10)"
                  />

                  <XAxis
                    dataKey="model"
                    tick={{
                      fill: "#94a3b8",
                      fontSize: 11,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    tick={{
                      fill: "#64748b",
                      fontSize: 11,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip content={<ChartTooltip />} />

                  <Legend
                    wrapperStyle={{
                      color: "#94a3b8",
                      fontSize: "11px",
                    }}
                  />

                  <Bar
                    dataKey="mae"
                    name="MAE"
                    fill="#60a5fa"
                    radius={[5, 5, 0, 0]}
                  />

                  <Bar
                    dataKey="rmse"
                    name="RMSE"
                    fill="#2563eb"
                    radius={[5, 5, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* =====================================================
            HOUSING DISTRIBUTION
        ===================================================== */}

        <section className="analytics-two-column">
          {/* BHK */}

          <div className="chart-card">
            <div className="card-heading">
              <div>
                <span className="section-kicker">PROPERTY MIX</span>

                <h3>BHK Distribution</h3>
              </div>

              <span className="card-count">2,500</span>
            </div>

            <div className="chart-wrapper compact">
              <ResponsiveContainer width="100%" height={350}>
                <BarChart
                  data={bhkData}
                  layout="vertical"
                  margin={{
                    top: 5,
                    right: 20,
                    left: 10,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(148,163,184,0.08)"
                  />

                  <XAxis
                    type="number"
                    tick={{
                      fill: "#64748b",
                      fontSize: 10,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    type="category"
                    dataKey="bhk"
                    width={55}
                    tick={{
                      fill: "#94a3b8",
                      fontSize: 10,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip content={<ChartTooltip />} />

                  <Bar
                    dataKey="properties"
                    name="Properties"
                    fill="#3b82f6"
                    radius={[0, 5, 5, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* STATUS */}

          <div className="chart-card">
            <div className="card-heading">
              <div>
                <span className="section-kicker">PROPERTY STATUS</span>

                <h3>Construction Status</h3>
              </div>
            </div>

            <div className="status-chart">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={statusData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={75}
                    outerRadius={110}
                    paddingAngle={4}
                  >
                    <Cell fill="#3b82f6" />
                    <Cell fill="#64748b" />
                  </Pie>

                  <Tooltip content={<ChartTooltip />} />

                  <Legend
                    wrapperStyle={{
                      fontSize: "11px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>

              <div className="status-center">
                <strong>2,500</strong>

                <span>Properties</span>
              </div>
            </div>

            <div className="status-summary">
              <div>
                <span className="status-indicator ready"></span>

                <div>
                  <strong>1,847</strong>

                  <small>Ready to Move</small>
                </div>
              </div>

              <div>
                <span className="status-indicator construction"></span>

                <div>
                  <strong>653</strong>

                  <small>Under Construction</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            PRICE PER SQFT
        ===================================================== */}

        <section className="analytics-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">MARKET ANALYSIS</span>

              <h2>Price per Square Foot</h2>

              <p>
                Distribution statistics calculated from the 2,500-property
                dataset.
              </p>
            </div>
          </div>

          <div className="chart-card">
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height={330}>
                <LineChart
                  data={priceSqftData}
                  margin={{
                    top: 10,
                    right: 20,
                    left: 0,
                    bottom: 10,
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(148,163,184,0.08)"
                  />

                  <XAxis
                    dataKey="label"
                    tick={{
                      fill: "#64748b",
                      fontSize: 10,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    tick={{
                      fill: "#64748b",
                      fontSize: 10,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip content={<ChartTooltip />} />

                  <Line
                    type="monotone"
                    dataKey="value"
                    name="₹ / sq.ft"
                    stroke="#60a5fa"
                    strokeWidth={3}
                    dot={{
                      r: 5,
                      fill: "#60a5fa",
                    }}
                    activeDot={{
                      r: 7,
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="price-stat-grid">
              <div>
                <span>Minimum</span>
                <strong>₹1,631</strong>
              </div>

              <div>
                <span>Median</span>
                <strong>₹5,615</strong>
              </div>

              <div>
                <span>Mean</span>
                <strong>₹6,299</strong>
              </div>

              <div>
                <span>Maximum</span>
                <strong>₹17,789</strong>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            FEATURE ENGINEERING
        ===================================================== */}

        <section className="analytics-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">FEATURE ENGINEERING</span>

              <h2>From Raw Listings to Model Features</h2>

              <p>
                The final model uses 16 engineered features derived from the
                original property attributes.
              </p>
            </div>
          </div>

          <div className="feature-layout">
            <div className="feature-flow">
              <div className="feature-step">
                <span>01</span>
                <strong>Raw Property Data</strong>
                <small>
                  Area, BHK, bathrooms, parking, furnishing and locality
                </small>
              </div>

              <div className="feature-arrow">↓</div>

              <div className="feature-step">
                <span>02</span>
                <strong>Derived Features</strong>
                <small>
                  Area/BHK, bathrooms/BHK, parking spaces and status indicators
                </small>
              </div>

              <div className="feature-arrow">↓</div>

              <div className="feature-step">
                <span>03</span>
                <strong>Model-Ready Dataset</strong>
                <small>
                  16 final features with categorical variables encoded
                </small>
              </div>
            </div>

            <div className="feature-list-card">
              <div className="feature-list-header">
                <span>FEATURE TYPE</span>
                <span>COUNT</span>
              </div>

              <div className="feature-list-row">
                <span>Numerical Features</span>

                <strong>10</strong>
              </div>

              <div className="feature-list-row">
                <span>Categorical Features</span>

                <strong>5</strong>
              </div>

              <div className="feature-list-row total">
                <span>Total Model Features</span>

                <strong>16</strong>
              </div>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}

export default Analytics;
