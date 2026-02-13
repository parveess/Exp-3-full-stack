import './Page.css'

const Home = () => {
  return (
    <div className="page-container">
      <div className="hero-section">
        <h1 className="page-title">Welcome to Parv</h1>
        <p className="page-subtitle">Your journey starts here</p>
        <div className="feature-cards">
          <div className="feature-card blue">
            <h3>Fast</h3>
            <p>Lightning-fast performance with modern React</p>
          </div>
          <div className="feature-card yellow">
            <h3>Beautiful</h3>
            <p>Clean and elegant design with smooth animations</p>
          </div>
          <div className="feature-card beige">
            <h3>Responsive</h3>
            <p>Works perfectly on all devices and screen sizes</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
