import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SchemeDetails from '../components/SchemeDetails';
import './SchemeDetail.css';
import schemesData from '../data/schemes.json';

function SchemeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const scheme = schemesData.find(s => s.id === parseInt(id));

  if (!scheme) {
    return (
      <div className="scheme-detail-page">
        <div className="not-found">
          <h2>Scheme not found</h2>
          <p>The scheme you're looking for doesn't exist.</p>
          <button onClick={() => navigate('/schemes')} className="back-button">
            Back to Schemes
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="scheme-detail-page">
      <button onClick={() => navigate(-1)} className="back-button">
        <ArrowLeft size={18} style={{ marginRight: '8px' }} />
        Back
      </button>
      <SchemeDetails scheme={scheme} />
    </div>
  );
}

export default SchemeDetail;

