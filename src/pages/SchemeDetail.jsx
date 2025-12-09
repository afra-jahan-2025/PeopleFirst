import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SchemeDetails from '../components/SchemeDetails';
import { getSchemeById } from '../services/api';
import './SchemeDetail.css';

function SchemeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [scheme, setScheme] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchScheme = async () => {
      try {
        const data = await getSchemeById(parseInt(id));
        setScheme(data);
      } catch (error) {
        console.error('Error fetching scheme:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchScheme();
  }, [id]);

  if (loading) {
    return (
      <div className="scheme-detail-page">
        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <p>Loading scheme details...</p>
        </div>
      </div>
    );
  }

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

