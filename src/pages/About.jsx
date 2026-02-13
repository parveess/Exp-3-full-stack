import './Page.css'

const About = () => {
  return (
    <div className="page-container">
      <h1 className="page-title">About Us</h1>
      <div className="content-box">
        <p className="page-text">
          Welcome to Parv, a modern single-page application built with React and React Router.
          We demonstrate seamless navigation and beautiful design using a carefully selected color palette.
        </p>
        <div className="info-grid">
          <div className="info-card">
            <h3>Our Mission</h3>
            <p>To create beautiful and functional web applications that delight users.</p>
          </div>
          <div className="info-card">
            <h3>Our Vision</h3>
            <p>Leading the way in modern web development with cutting-edge technologies.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
