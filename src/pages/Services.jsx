import './Page.css'

const Services = () => {
  const services = [
    { id: 1, title: 'Web Development', description: 'Custom web applications built with React' },
    { id: 2, title: 'UI/UX Design', description: 'Beautiful and intuitive user interfaces' },
    { id: 3, title: 'Consulting', description: 'Expert guidance for your projects' },
    { id: 4, title: 'Support', description: '24/7 customer support and maintenance' }
  ]

  return (
    <div className="page-container">
      <h1 className="page-title">Our Services</h1>
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={service.id} className={`service-card card-${index % 3}`}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Services
