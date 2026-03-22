import {  Row, Col, Badge } from 'react-bootstrap'

function About() {
  return (
    <div>
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold text-info mb-3">About Us</h1>
        <p className="lead text-secondary">Discover the University of Information School of Information Technology</p>
      </div>

      <Row className="g-4 mb-5">
        <Col lg={6}>
          <div className="p-4 bg-secondary bg-opacity-25 rounded-4 h-100">
            <h3 className="text-warning mb-3">University of Information</h3>
            <p className="text-light">
              A premier institution committed to academic excellence and innovation. 
              We provide state of the art facilities and experienced faculty to shape 
              future leaders.
            </p>
            <div className="d-flex gap-4 mt-4">
              <div className="text-center">
                <h4 className="text-info fw-bold">1948</h4>
                <small className="text-secondary">Established</small>
              </div>
              <div className="text-center">
                <h4 className="text-info fw-bold">15K+</h4>
                <small className="text-secondary">Students</small>
              </div>
              <div className="text-center">
                <h4 className="text-info fw-bold">50+</h4>
                <small className="text-secondary">Programs</small>
              </div>
            </div>
          </div>
        </Col>
        <Col lg={6}>
          <div className="p-4 bg-secondary bg-opacity-25 rounded-4 h-100">
            <h3 className="text-warning mb-3">School of IT</h3>
            <p className="text-light">
              Dedicated to producing competent IT professionals through cutting-edge 
              curriculum and hands-on training. We prepare students for the rapidly 
              evolving tech industry.
            </p>
            <div className="mt-4">
              <Badge bg="info" className="me-2">Programming</Badge>
              <Badge bg="success" className="me-2">Networking</Badge>
              <Badge bg="warning" text="dark" className="me-2">Database</Badge>
              <Badge bg="danger">Cybersecurity</Badge>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  )
}

export default About