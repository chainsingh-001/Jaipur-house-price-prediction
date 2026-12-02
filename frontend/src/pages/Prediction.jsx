import PredictionForm from "../components/PredictionForm";

function Prediction() {
  return (
    <div>
      <section className="page-header">
        <div>
          <div className="section-label">
            PROPERTY PREDICTION
          </div>

          <h1>
            Estimate a property's
            <span> market value.</span>
          </h1>

          <p>
            Enter the property characteristics and
            let the trained machine-learning model
            estimate its price.
          </p>
        </div>
      </section>

      <PredictionForm />
    </div>
  );
}

export default Prediction;