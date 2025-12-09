import { useState } from 'react';
import { IndianRupee, CheckCircle2, FileText, ClipboardList, Download, ThumbsUp, ThumbsDown } from 'lucide-react';
import jsPDF from 'jspdf';
import './SchemeDetails.css';

function SchemeDetails({ scheme }) {
  const [helpful, setHelpful] = useState(null);

  const getStatusClass = (status) => {
    switch (status) {
      case 'Open':
        return 'status-open';
      case 'Closed':
        return 'status-closed';
      case 'Coming Soon':
        return 'status-coming-soon';
      default:
        return '';
    }
  };

  const handleReaction = (isHelpful) => {
    setHelpful(isHelpful);
  };

  const handleDownload = (docName) => {
    // Generate a dummy PDF using jsPDF
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('Tamil Nadu Government', 105, 20, { align: 'center' });
    doc.setFontSize(16);
    doc.text('Document Template', 105, 30, { align: 'center' });
    doc.setFontSize(14);
    doc.text(docName, 105, 45, { align: 'center' });
    doc.setFontSize(12);
    doc.text('This is a sample template for ' + docName, 20, 60);
    doc.text('Please fill in the required information:', 20, 70);
    doc.text('Name: ___________________________', 20, 85);
    doc.text('Date: ___________________________', 20, 95);
    doc.text('Signature: ________________________', 20, 105);
    doc.text('Note: This is a dummy template for demonstration purposes.', 20, 130);
    doc.text('For actual documents, please visit the respective government offices.', 20, 140);
    doc.save(`${docName.replace(/\s+/g, '_')}.pdf`);
  };

  return (
    <div className="scheme-details">
      <div className="scheme-details-header">
        <div className="scheme-header-content">
          <div className="scheme-meta">
            <span className="scheme-category-tag">{scheme.category}</span>
            <span className={`scheme-status-badge ${getStatusClass(scheme.status)}`}>
              {scheme.status}
            </span>
          </div>
          <h1 className="scheme-details-title">{scheme.scheme_name}</h1>
          <p className="scheme-details-description">{scheme.description}</p>
        </div>
      </div>

      <div className="scheme-details-content">
        <div className="scheme-benefit-highlight">
          <IndianRupee className="benefit-icon" size={32} />
          <div className="benefit-content">
            <span className="benefit-label">Benefit Amount</span>
            <span className="benefit-amount">{scheme.benefit}</span>
          </div>
        </div>

        <div className="scheme-section">
          <h2 className="section-title">
            <CheckCircle2 className="section-icon" size={24} />
            Eligibility Criteria
          </h2>
          <ul className="eligibility-list">
            {scheme.eligibility.map((item, index) => (
              <li key={index} className="eligibility-item">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="scheme-section">
          <h2 className="section-title">
            <FileText className="section-icon" size={24} />
            Required Documents
          </h2>
          <ul className="documents-list">
            {scheme.documents_required.map((doc, index) => (
              <li key={index} className="document-item">
                <ClipboardList className="document-icon" size={20} />
                {doc}
                <button className="download-btn" title="Download template" onClick={() => handleDownload(doc)}>
                  <Download size={16} />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="scheme-section">
          <h2 className="section-title">
            <ClipboardList className="section-icon" size={24} />
            How to Apply
          </h2>
          <div className="apply-steps">
            {scheme.apply_steps.map((step, index) => (
              <div key={index} className="apply-step">
                <div className="step-number">{index + 1}</div>
                <div className="step-content">
                  <div className="step-connector"></div>
                  <p className="step-text">{step}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="scheme-section">
          <div className="action-buttons">
            <a href={scheme.application_link} className="apply-button">
              Apply Now
            </a>
            <div className="contact-info">
              <span className="contact-label">Helpline:</span>
              <span className="contact-value">{scheme.helpline}</span>
            </div>
          </div>
        </div>

        <div className="reaction-section">
          <p className="reaction-question">Was this information helpful?</p>
          <div className="reaction-buttons">
            <button
              className={`reaction-btn ${helpful === true ? 'active helpful' : ''}`}
              onClick={() => handleReaction(true)}
            >
              <ThumbsUp size={18} /> Helpful
            </button>
            <button
              className={`reaction-btn ${helpful === false ? 'active not-helpful' : ''}`}
              onClick={() => handleReaction(false)}
            >
              <ThumbsDown size={18} /> Not Helpful
            </button>
          </div>
          {helpful !== null && (
            <p className="reaction-thanks">
              Thank you for your feedback!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default SchemeDetails;

