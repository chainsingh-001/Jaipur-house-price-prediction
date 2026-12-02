import { useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const initialForm = {
  area_sqft: "",
  bathrooms: "",
  furnishing: "Unfurnished",
  parking: "None",
  bhk: "",
  transaction: "Resale",
  locality_clean: "",
  society_grouped: "Other",
  status_group: "Ready to Move",
  possession_year: new Date().getFullYear(),
};

function PredictionForm() {
  const [formData, setFormData] = useState(initialForm);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submittedProperty, setSubmittedProperty] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const validateForm = () => {
    const area = Number(formData.area_sqft);
    const bhk = Number(formData.bhk);
    const bathrooms = Number(formData.bathrooms);
    const year = Number(formData.possession_year);

    if (area < 300 || area > 20000) {
      return "Area must be between 300 and 20,000 sq ft.";
    }

    if (bhk < 1 || bhk > 20) {
      return "BHK must be between 1 and 20.";
    }

    if (bathrooms < 1 || bathrooms > 20) {
      return "Bathrooms must be between 1 and 20.";
    }

    if (bathrooms > bhk + 2) {
      return "Bathrooms value looks unrealistic for the selected BHK.";
    }

    if (!formData.locality_clean.trim()) {
      return "Please enter the locality.";
    }

    if (year < 2000 || year > 2050) {
      return "Please enter a valid possession year.";
    }

    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setPrediction(null);
    setError("");

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      const area = Number(formData.area_sqft);
      const bathrooms = Number(formData.bathrooms);
      const bhk = Number(formData.bhk);

      const area_per_bhk = area / bhk;

      const bathrooms_per_bhk = bathrooms / bhk;

      let parking_spaces = 0;
      let covered_parking = 0;

      if (formData.parking === "1 Covered") {
        parking_spaces = 1;
        covered_parking = 1;
      } else if (formData.parking === "2 Covered") {
        parking_spaces = 2;
        covered_parking = 2;
      } else if (formData.parking === "1 Open") {
        parking_spaces = 1;
      } else if (formData.parking === "2 Open") {
        parking_spaces = 2;
      }

      const ready_to_move = formData.status_group === "Ready to Move" ? 1 : 0;

      const is_luxury_bhk = bhk >= 5 ? 1 : 0;

      const payload = {
        area_sqft: area,
        bathrooms,
        furnishing: formData.furnishing,
        parking: formData.parking,
        bhk,
        transaction: formData.transaction,

        area_per_bhk,
        bathrooms_per_bhk,
        parking_spaces,
        covered_parking,

        ready_to_move,
        possession_year: Number(formData.possession_year),

        status_group: formData.status_group,
        locality_clean: formData.locality_clean.trim(),
        society_grouped: formData.society_grouped || "Other",

        is_luxury_bhk,
      };

      const response = await axios.post(`${API_URL}/predict`, payload);

      setPrediction(response.data);

      setSubmittedProperty({
        ...formData,
        area_per_bhk,
        bathrooms_per_bhk,
        parking_spaces,
        covered_parking,
        ready_to_move,
        is_luxury_bhk,
      });

      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth",
      });
    } catch (err) {
      console.error(err);

      if (err.response?.data?.detail) {
        setError(
          typeof err.response.data.detail === "string"
            ? err.response.data.detail
            : "The server rejected the property data.",
        );
      } else {
        setError(
          "Unable to connect to the prediction server. Make sure FastAPI is running.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData(initialForm);
    setPrediction(null);
    setSubmittedProperty(null);
    setError("");
  };

  return (
    <div className="app-shell">
      {/* MAIN */}

      <main className="main-content">
        <section className="prediction-card">
          <div className="section-heading">
            <div>
              <h2>Property Details</h2>

              <p>Provide the details of the property you want to evaluate.</p>
            </div>

            <div className="step-badge">STEP 1</div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label>Area</label>

                <div className="input-with-unit">
                  <input
                    type="number"
                    name="area_sqft"
                    value={formData.area_sqft}
                    onChange={handleChange}
                    placeholder="1500"
                    required
                  />
                  <span>sq ft</span>
                </div>
              </div>

              <div className="field">
                <label>BHK</label>

                <input
                  type="number"
                  name="bhk"
                  value={formData.bhk}
                  onChange={handleChange}
                  placeholder="3"
                  min="1"
                  max="20"
                  required
                />
              </div>

              <div className="field">
                <label>Bathrooms</label>

                <input
                  type="number"
                  name="bathrooms"
                  value={formData.bathrooms}
                  onChange={handleChange}
                  placeholder="2"
                  min="1"
                  max="20"
                  step="0.5"
                  required
                />
              </div>

              <div className="field">
                <label>Furnishing</label>

                <select
                  name="furnishing"
                  value={formData.furnishing}
                  onChange={handleChange}
                >
                  <option>Unfurnished</option>
                  <option>Semi-Furnished</option>
                  <option>Furnished</option>
                </select>
              </div>

              <div className="field">
                <label>Parking</label>

                <select
                  name="parking"
                  value={formData.parking}
                  onChange={handleChange}
                >
                  <option>None</option>
                  <option>1 Covered</option>
                  <option>2 Covered</option>
                  <option>1 Open</option>
                  <option>2 Open</option>
                </select>
              </div>

              <div className="field">
                <label>Transaction</label>

                <select
                  name="transaction"
                  value={formData.transaction}
                  onChange={handleChange}
                >
                  <option>Resale</option>
                  <option>New Property</option>
                </select>
              </div>

              <div className="field field-wide">
                <label>Locality</label>

                <input
                  type="text"
                  name="locality_clean"
                  value={formData.locality_clean}
                  onChange={handleChange}
                  placeholder="e.g. Vaishali Nagar Jaipur"
                  required
                />
              </div>

              <div className="field">
                <label>Society / Project</label>

                <input
                  type="text"
                  name="society_grouped"
                  value={formData.society_grouped}
                  onChange={handleChange}
                  placeholder="Other"
                />
              </div>

              <div className="field">
                <label>Property Status</label>

                <select
                  name="status_group"
                  value={formData.status_group}
                  onChange={handleChange}
                >
                  <option>Ready to Move</option>
                  <option>Under Construction</option>
                </select>
              </div>

              <div className="field">
                <label>Possession Year</label>

                <input
                  type="number"
                  name="possession_year"
                  value={formData.possession_year}
                  onChange={handleChange}
                  min="2000"
                  max="2050"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="error-box">
                <strong>Unable to predict</strong>
                <span>{error}</span>
              </div>
            )}

            <button type="submit" className="primary-button" disabled={loading}>
              {loading ? "Predicting..." : "Predict House Price →"}
            </button>
          </form>
        </section>

        {/* RESULT */}

        {prediction && submittedProperty && (
          <section className="result-card">
            <div className="result-header">
              <div>
                <p className="eyebrow">PREDICTION RESULT</p>

                <h2>Estimated Market Value</h2>
              </div>

              <button className="secondary-button" onClick={resetForm}>
                New Prediction
              </button>
            </div>

            <div className="price-display">
              <span className="currency">₹</span>

              <span className="price">{prediction.predicted_price_lakh}</span>

              <span className="unit">Lakh</span>
            </div>

            <div className="crore-display">
              Approximately ₹{prediction.predicted_price_crore}
              Crore
            </div>

            <div className="property-summary">
              <div>
                <span>Area</span>
                <strong>{submittedProperty.area_sqft} sq ft</strong>
              </div>

              <div>
                <span>Configuration</span>
                <strong>
                  {submittedProperty.bhk} BHK • {submittedProperty.bathrooms}{" "}
                  Bath
                </strong>
              </div>

              <div>
                <span>Locality</span>
                <strong>{submittedProperty.locality_clean}</strong>
              </div>

              <div>
                <span>Status</span>
                <strong>{submittedProperty.status_group}</strong>
              </div>
            </div>

            <div className="model-note">
              <div className="model-icon">ML</div>

              <div>
                <strong>Powered by XGBoost</strong>

                <p>
                  The prediction was generated using the trained house-price
                  regression pipeline and engineered property features.
                </p>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default PredictionForm;
