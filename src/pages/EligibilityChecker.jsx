import EligibilityForm from '../components/EligibilityForm';
import './EligibilityChecker.css';

function EligibilityChecker() {
  return (
    <div className="eligibility-checker-page">
      <div className="eligibility-header">
        <h1 className="page-title">Eligibility Checker</h1>
        <p className="page-subtitle">
          Fill in your details to discover which government schemes you may be eligible for
        </p>
      </div>
      <EligibilityForm />
    </div>
  );
}

export default EligibilityChecker;

