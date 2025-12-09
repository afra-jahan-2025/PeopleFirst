import { useState } from 'react';
import { CheckCircle2, FileText, AlertCircle } from 'lucide-react';
import './EligibilityForm.css';

function EligibilityForm() {
  const [formData, setFormData] = useState({
    age: '',
    category: '',
    location: '',
    income: '',
    education: '',
    gender: ''
  });

  const [results, setResults] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // This is a static UI, so we'll show a mock result
    setResults({
      eligible: true,
      schemes: [
        'Post Matric Scholarship for SC/ST Students',
        'Skill India - Pradhan Mantri Kaushal Vikas Yojana'
      ],
      message: 'Based on your details, you may be eligible for the following schemes:'
    });
  };

  return (
    <div className="eligibility-form-container">
      <div className="form-header">
        <h2>Eligibility Checker</h2>
        <p>Fill in your details to find out which schemes you may be eligible for</p>
      </div>

      <form onSubmit={handleSubmit} className="eligibility-form">
        <div className="form-group">
          <label htmlFor="age">Age *</label>
          <input
            type="number"
            id="age"
            name="age"
            value={formData.age}
            onChange={handleChange}
            required
            min="1"
            max="100"
            placeholder="Enter your age"
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select category</option>
            <option value="Students">Students</option>
            <option value="Women">Women</option>
            <option value="Farmers">Farmers</option>
            <option value="Senior Citizens">Senior Citizens</option>
            <option value="Business">Business</option>
            <option value="General">General</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="location">State / Union Territory *</label>
          <select
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
          >
            <option value="">Select location</option>
            <option value="Andhra Pradesh">Andhra Pradesh</option>
            <option value="Delhi">Delhi</option>
            <option value="Gujarat">Gujarat</option>
            <option value="Karnataka">Karnataka</option>
            <option value="Maharashtra">Maharashtra</option>
            <option value="Tamil Nadu">Tamil Nadu</option>
            <option value="Uttar Pradesh">Uttar Pradesh</option>
            <option value="West Bengal">West Bengal</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="income">Annual Family Income (₹) *</label>
          <select
            id="income"
            name="income"
            value={formData.income}
            onChange={handleChange}
            required
          >
            <option value="">Select income range</option>
            <option value="0-1">Less than 1 Lakh</option>
            <option value="1-2.5">1 Lakh - 2.5 Lakhs</option>
            <option value="2.5-5">2.5 Lakhs - 5 Lakhs</option>
            <option value="5-10">5 Lakhs - 10 Lakhs</option>
            <option value="10+">Above 10 Lakhs</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="education">Education Level</label>
          <select
            id="education"
            name="education"
            value={formData.education}
            onChange={handleChange}
          >
            <option value="">Select education level</option>
            <option value="Below 10th">Below 10th</option>
            <option value="10th Pass">10th Pass</option>
            <option value="12th Pass">12th Pass</option>
            <option value="Graduate">Graduate</option>
            <option value="Post Graduate">Post Graduate</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="gender">Gender</label>
          <select
            id="gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
          >
            <option value="">Select gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <button type="submit" className="submit-button">
          Check Eligibility
        </button>
      </form>

      {results && (
        <div className="eligibility-results">
          <div className="results-header">
            <CheckCircle2 className="results-icon" size={32} />
            <h3>Eligibility Results</h3>
          </div>
          <p className="results-message">{results.message}</p>
          <ul className="results-list">
            {results.schemes.map((scheme, index) => (
              <li key={index} className="result-item">
                <FileText className="result-icon" size={20} />
                {scheme}
              </li>
            ))}
          </ul>
          <div className="results-note">
            <AlertCircle size={18} />
            <p>Note: This is a preliminary check. Please verify eligibility criteria on the scheme details page before applying.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default EligibilityForm;

