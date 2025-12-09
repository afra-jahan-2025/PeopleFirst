# PeopleFirst - Government Schemes & Benefits Guide Portal

A comprehensive static frontend portal to help citizens discover, understand, and apply for government schemes. This project provides a user-friendly interface to browse schemes for students, women, farmers, senior citizens, businesses, and general categories.

## 🎯 Project Purpose

Many people are unaware of the government schemes available for different categories. This portal helps them:
- Discover available schemes
- Understand eligibility criteria
- Know required documents
- Learn how to apply
- All in one convenient place

## 📄 Pages (6 Pages)

1. **Home Page** - Banner, intro, search bar, quick categories, featured schemes
2. **Schemes List Page** - All schemes displayed as cards with category filters
3. **Scheme Details Page** - Complete information: eligibility, documents, benefits, application steps
4. **Eligibility Checker** - Form UI to check which schemes you may qualify for
5. **Document Guidance Page** - List of required documents with download templates
6. **Contact / Help Page** - FAQs, support information, contact form

## ✨ Unique Features

- **Category Filter**: Filter schemes by Women / Students / Farmers / Senior Citizens / Business / General
- **Search Bar**: Real-time search with suggestion dropdown
- **Scheme Status Tags**: Visual indicators for Open / Closed / Coming Soon
- **FAQ Accordion**: Expandable FAQ section for common questions
- **Stepwise Timeline**: Visual "How to Apply" steps with numbered timeline
- **Reaction Buttons**: Helpful / Not Helpful feedback system
- **Download Buttons**: UI for downloading document templates as PDFs
- **JSON Server API**: RESTful API for data management

## 🎨 Design Theme

- **Colors**: Dark Blue (#1e3a8a), White, Gold (#fbbf24)
- **Style**: Government/clean theme with modern UI
- **Typography**: Clear, readable fonts
- **Responsive**: Mobile-friendly design
- **Icons**: Lucide React icons (no emojis)

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start JSON Server (in one terminal):
```bash
npm run server
```
This will start the JSON Server on `http://localhost:3001`

3. Start the development server (in another terminal):
```bash
npm run dev
```

Or run both together:
```bash
npm run dev:all
```

4. Build for production:
```bash
npm run build
```

5. Preview production build:
```bash
npm run preview
```

## 📦 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── HomeBanner.jsx
│   ├── SearchBar.jsx
│   ├── CategoryFilter.jsx
│   ├── SchemeCard.jsx
│   ├── SchemeDetails.jsx
│   ├── EligibilityForm.jsx
│   └── FAQAccordion.jsx
├── pages/              # Page components
│   ├── Home.jsx
│   ├── SchemesList.jsx
│   ├── SchemeDetail.jsx
│   ├── EligibilityChecker.jsx
│   ├── DocumentGuidance.jsx
│   └── Contact.jsx
├── services/           # API services
│   └── api.js         # API utility functions
├── App.jsx             # Main app component with routing
└── main.jsx            # Entry point
db.json                 # JSON Server database
```

## 🔌 API Endpoints (JSON Server)

The project uses JSON Server to provide RESTful API endpoints:

- `GET /schemes` - Get all schemes
- `GET /schemes/:id` - Get a single scheme by ID
- `GET /schemes?category=Students` - Filter schemes by category
- `GET /schemes?q=searchterm` - Search schemes (client-side filtering)

## 🧩 Components

- **Navbar**: Sticky navigation with Tamil Nadu government logo
- **HomeBanner**: Hero section with statistics
- **SearchBar**: Search with autocomplete suggestions (fetches from API)
- **CategoryFilter**: Filter buttons for scheme categories
- **SchemeCard**: Card component displaying scheme information
- **SchemeDetails**: Detailed view with eligibility, documents, and steps
- **EligibilityForm**: Form to check scheme eligibility
- **FAQAccordion**: Expandable FAQ section
- **Footer**: Footer with links and contact information

## 📊 Data Model

Schemes are stored in `db.json` (JSON Server format) with the following structure:

```json
{
  "schemes": [
    {
      "id": 1,
      "scheme_name": "Scheme Name",
      "category": "Students",
      "status": "Open",
      "description": "Scheme description",
      "eligibility": ["Criteria 1", "Criteria 2"],
      "documents_required": ["Doc 1", "Doc 2"],
      "benefit": "Benefit amount/description",
      "apply_steps": ["Step 1", "Step 2"],
      "application_link": "#",
      "helpline": "1800-XXX-XXXX"
    }
  ]
}
```

## 🛠️ Technologies Used

- **React 19** - UI library
- **React Router DOM** - Client-side routing
- **Vite** - Build tool and dev server
- **JSON Server** - RESTful API mock server
- **Lucide React** - Icon library
- **jsPDF** - PDF generation for document downloads
- **CSS3** - Styling with modern features

## 📝 Notes

- This project uses **JSON Server** for API simulation
- All data is stored in `db.json` file
- Forms and interactions are UI-only demonstrations
- PDF downloads are generated dynamically using jsPDF
- Perfect for portfolio and interview projects

## 🎯 Why This Project is Special

✅ Socially useful idea  
✅ Real-world problem solving  
✅ Professional UI with filters & components  
✅ RESTful API integration with JSON Server  
✅ Looks like a real application  
✅ Best for interview & portfolio  

## 📄 License

This project is created for educational and portfolio purposes.
