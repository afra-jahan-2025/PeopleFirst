import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import SchemesList from './pages/SchemesList';
import SchemeDetail from './pages/SchemeDetail';
import EligibilityChecker from './pages/EligibilityChecker';
import DocumentGuidance from './pages/DocumentGuidance';
import Contact from './pages/Contact';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/schemes" element={<SchemesList />} />
          <Route path="/schemes/:id" element={<SchemeDetail />} />
          <Route path="/eligibility" element={<EligibilityChecker />} />
          <Route path="/documents" element={<DocumentGuidance />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
