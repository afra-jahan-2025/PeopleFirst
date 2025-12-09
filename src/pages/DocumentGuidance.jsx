import { FileText, Download, MapPin, AlertCircle } from 'lucide-react';
import jsPDF from 'jspdf';
import './DocumentGuidance.css';

const documents = [
  {
    name: 'Aadhaar Card',
    description: '12-digit unique identification number issued by UIDAI',
    required: true,
    sample: 'Available'
  },
  {
    name: 'Income Certificate',
    description: 'Issued by Tehsildar/Revenue Officer certifying annual family income',
    required: true,
    sample: 'Available'
  },
  {
    name: 'Community Certificate',
    description: 'Caste certificate for SC/ST/OBC categories',
    required: false,
    sample: 'Available'
  },
  {
    name: 'Bank Account Details',
    description: 'Cancelled cheque or bank passbook with IFSC code',
    required: true,
    sample: 'Available'
  },
  {
    name: 'Identity Proof',
    description: 'PAN Card, Voter ID, Driving License, or Passport',
    required: true,
    sample: 'Available'
  },
  {
    name: 'Address Proof',
    description: 'Electricity bill, Gas bill, or Rent agreement',
    required: true,
    sample: 'Available'
  },
  {
    name: 'Educational Certificates',
    description: 'Mark sheets and degree certificates',
    required: false,
    sample: 'Available'
  },
  {
    name: 'Birth Certificate',
    description: 'Issued by Municipal Corporation or Registrar',
    required: false,
    sample: 'Available'
  },
  {
    name: 'Disability Certificate',
    description: 'Issued by authorized medical board (40% or more disability)',
    required: false,
    sample: 'Available'
  },
  {
    name: 'Land Ownership Documents',
    description: 'Property papers, 7/12 extract, or land records',
    required: false,
    sample: 'Available'
  },
  {
    name: 'MCP Card',
    description: 'Mother Child Protection card for maternity schemes',
    required: false,
    sample: 'Available'
  },
  {
    name: 'BPL Card',
    description: 'Below Poverty Line card issued by state government',
    required: false,
    sample: 'Available'
  }
];

function DocumentGuidance() {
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
    <div className="document-guidance-page">
      <div className="document-header">
        <h1 className="page-title">Document Guidance</h1>
        <p className="page-subtitle">
          Complete list of documents required for government schemes with sample templates
        </p>
      </div>

      <div className="documents-content">
        <div className="documents-grid">
          {documents.map((doc, index) => (
            <div key={index} className="document-card">
              <div className="document-header-card">
                <FileText className="document-icon" size={32} />
                <div className="document-title-section">
                  <h3 className="document-name">{doc.name}</h3>
                  {doc.required && (
                    <span className="required-badge">Required</span>
                  )}
                </div>
              </div>
              <p className="document-description">{doc.description}</p>
              <div className="document-actions">
                <button 
                  className="download-template-btn"
                  onClick={() => handleDownload(doc.name)}
                >
                  <Download className="download-icon" size={18} />
                  Download Template
                </button>
                <span className="sample-status">{doc.sample}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="document-info-section">
          <div className="info-box">
            <h3><AlertCircle size={20} style={{ display: 'inline', marginRight: '8px' }} /> Important Notes</h3>
            <ul>
              <li>All documents should be self-attested copies</li>
              <li>Original documents may be required for verification</li>
              <li>Documents should be clear and legible</li>
              <li>Keep digital copies of all documents for easy upload</li>
              <li>Check scheme-specific requirements before applying</li>
            </ul>
          </div>

          <div className="info-box">
            <h3><MapPin size={20} style={{ display: 'inline', marginRight: '8px' }} /> Where to Get Documents</h3>
            <ul>
              <li><strong>Aadhaar:</strong> UIDAI centers or online at uidai.gov.in</li>
              <li><strong>Income Certificate:</strong> Tehsildar office or online portal</li>
              <li><strong>Community Certificate:</strong> Revenue Department or online</li>
              <li><strong>Birth Certificate:</strong> Municipal Corporation or Registrar office</li>
              <li><strong>Bank Details:</strong> Your bank branch or online banking</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DocumentGuidance;

