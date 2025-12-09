import './HomeBanner.css';

function HomeBanner() {
  return (
    <div className="home-banner">
      <div className="banner-overlay">
        <div className="banner-content">
          <h1 className="banner-title">
            Discover Government Schemes & Benefits
          </h1>
          <p className="banner-subtitle">
            Your one-stop portal to find, understand, and apply for government schemes
            designed for students, women, farmers, senior citizens, and more.
          </p>
          <div className="banner-stats">
            <div className="stat-item">
              <span className="stat-number">50+</span>
              <span className="stat-label">Active Schemes</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">6</span>
              <span className="stat-label">Categories</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Support Available</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomeBanner;

