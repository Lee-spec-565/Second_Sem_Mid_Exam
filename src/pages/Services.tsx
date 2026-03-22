import { Card, Row, Col, Button } from 'react-bootstrap'

function Services() {
  const services = [
    { icon: '📝', title: 'Enrollment', desc: 'Online registration and subject enrollment', color: 'primary' },
    { icon: '📈', title: 'Grade Inquiry', desc: 'View grades and academic performance', color: 'success' },
    { icon: '📄', title: 'Documents', desc: 'Request transcripts and certificates', color: 'info' },
    { icon: '📖', title: 'Library', desc: 'Access digital resources and book reservations', color: 'warning' },
    { icon: '💰', title: 'Financial', desc: 'Check balances and make payments', color: 'danger' },
    { icon: '🔧', title: 'IT Support', desc: 'Technical assistance and ticket system', color: 'secondary' },
    { icon: '💼', title: 'Career', desc: 'Job postings and career counseling', color: 'primary' },
    { icon: '🎓', title: 'Scholarship', desc: 'Apply for financial aid programs', color: 'success' },
    { icon: '👥', title: 'Organizations', desc: 'Join student clubs and activities', color: 'info' }
  ]

  return (
    <div>
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold text-info mb-3">Student Services</h1>
        <p className="lead text-secondary">All the tools you need for academic success</p>
      </div>

      <Row xs={1} md={2} lg={3} className="g-4">
        {services.map((service, idx) => (
          <Col key={idx}>
            <Card className="bg-dark border-secondary h-100 service-card" 
                  style={{transition: 'all 0.3s', cursor: 'pointer'}}>
              <Card.Body>
                <div className="d-flex align-items-center mb-3">
                  <span className="display-6 me-3">{service.icon}</span>
                  <Card.Title className="text-light mb-0">{service.title}</Card.Title>
                </div>
                <Card.Text className="text-secondary">{service.desc}</Card.Text>
                <Button variant={`outline-${service.color}`} size="sm" className="rounded-pill">
                  Access →
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  )
}

export default Services