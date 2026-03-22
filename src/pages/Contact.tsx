import { Card, Row, Col, Button, Form } from 'react-bootstrap'

function Contact() {
  return (
    <div>
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold text-info mb-3">Get in Touch</h1>
        <p className="lead text-secondary">We're here to help you succeed</p>
      </div>

      <Row className="g-4">
        <Col lg={5}>
          <div className="bg-dark bg-opacity-25 rounded-4 p-4 h-100">
            <h4 className="text-warning mb-4">Contact Information</h4>
            
            <div className="mb-4">
              <h6 className="text-info">📍 Address</h6>
              <p className="text-dark mb-0">
                University of Information<br />
                School of Information Technology<br />
                General Luna Road, Information City<br />
                2600 Benguet, Philippines
              </p>
            </div>

            <div className="mb-4">
              <h6 className="text-info">📞 Phone</h6>
              <p className="text-dark mb-0">
                Main: (074) 442-3071<br />
                Student Services: (074) 442-3072<br />
                IT Support: (074) 442-3073
              </p>
            </div>

            <div className="mb-4">
              <h6 className="text-info">✉️ Email</h6>
              <p className="text-dark mb-0">
                General: sit@ Information.edu<br />
                Support: itsupport@ Information.edu
              </p>
            </div>

            <div>
              <h6 className="text-info">🕐 Office Hours</h6>
              <p className="text-dark mb-0">
                Mon-Fri: 8:00 AM - 5:00 PM<br />
                Saturday: 8:00 AM - 12:00 PM
              </p>
            </div>
          </div>
        </Col>

        <Col lg={7}>
          <Card className="bg-dark border-secondary">
            <Card.Body className="p-4">
              <h4 className="text-warning mb-4">Send Message</h4>
              <Form>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label className="text-secondary">Full Name</Form.Label>
                      <Form.Control type="text" placeholder="Your name" className="bg-secondary bg-opacity-25 border-secondary text-dark" />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label className="text-secondary">Student ID</Form.Label>
                      <Form.Control type="text" placeholder="ID number" className="bg-secondary bg-opacity-25 border-secondary text-dark" />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label className="text-secondary">Email</Form.Label>
                  <Form.Control type="email" placeholder="your@email.com" className="bg-secondary bg-opacity-25 border-secondary text-dark" />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="text-secondary">Subject</Form.Label>
                  <Form.Select className="bg-secondary bg-opacity-25 border-secondary text-dark">
                    <option>Select topic...</option>
                    <option>Enrollment</option>
                    <option>Grades</option>
                    <option>Technical Support</option>
                    <option>Other</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="text-secondary">Message</Form.Label>
                  <Form.Control as="textarea" rows={4} placeholder="How can we help?" className="bg-secondary bg-opacity-25 border-secondary text-dark" />
                </Form.Group>

                <Button variant="info" className="w-100 rounded-pill fw-bold">
                  Send Message →
                </Button>
              </Form>
            </Card.Body>
          </Card>

       
          <Card className="bg-dark border-secondary mt-4">
            <Card.Body className="p-4">
              <h4 className="text-warning mb-3">Campus Location</h4>
              <div className="rounded-3 overflow-hidden">
                <img 
                  src="/gym-entrance.gif" 
                  alt="University of Information Campus" 
                  className="w-100"
                  style={{objectFit: 'cover', height: '250px'}}
                />
              </div>
              <p className="text-secondary mt-3 mb-0 text-center">
                University of Information Main Campus - General Luna Road, Information City
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Contact