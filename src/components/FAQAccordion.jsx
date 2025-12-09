import { useState } from 'react';
import './FAQAccordion.css';

const faqs = [
  {
    question: 'How do I apply for a government scheme?',
    answer: 'Each scheme has specific application steps. Visit the scheme details page to see the step-by-step process. Generally, you need to register on the official portal, fill the application form, upload required documents, and submit for verification.'
  },
  {
    question: 'What documents are typically required?',
    answer: 'Common documents include Aadhaar Card, Income Certificate, Bank Account Details, Identity Proof, and scheme-specific documents. Check the Document Guidance page for a complete list with templates.'
  },
  {
    question: 'How long does it take to get approval?',
    answer: 'Processing time varies by scheme, typically ranging from 15 days to 3 months. You can track your application status on the respective scheme portal using your application ID.'
  },
  {
    question: 'Can I apply for multiple schemes?',
    answer: 'Yes, you can apply for multiple schemes as long as you meet the eligibility criteria for each. However, some schemes may have restrictions on concurrent benefits.'
  },
  {
    question: 'What if my application is rejected?',
    answer: 'If your application is rejected, you will receive a notification with the reason. You can reapply after addressing the issues mentioned, or file an appeal within the specified time period.'
  },
  {
    question: 'Is there any fee to apply?',
    answer: 'Most government schemes are free to apply. However, some schemes may require nominal processing fees. Check the scheme details page for specific information.'
  },
  {
    question: 'How can I check my application status?',
    answer: 'You can check your application status on the official scheme portal using your application ID or registered mobile number. Some schemes also provide SMS updates.'
  },
  {
    question: 'Who can I contact for help?',
    answer: 'You can contact the scheme helpline number mentioned on each scheme page, or reach out through our Contact page. Our support team is available Monday to Saturday, 9 AM to 6 PM.'
  }
];

function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-accordion">
      <h2 className="faq-title">Frequently Asked Questions</h2>
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div key={index} className={`faq-item ${openIndex === index ? 'open' : ''}`}>
            <button
              className="faq-question"
              onClick={() => toggleFAQ(index)}
            >
              <span className="faq-question-text">{faq.question}</span>
              <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
            </button>
            {openIndex === index && (
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default FAQAccordion;

