import { Button, Container, } from 'react-bootstrap'

function Home() {
  return (
    <div>
      <div className="p-5 mb-4 bg-light rounded-3 border">
        <Container fluid className="py-5">
          <h1 className="display-4 fw-bold text-primarys">Welcome to Student Services Portal</h1>
          <p className="col-md-8 fs-4">
            Your one-stop destination for all university services and information.
            We are here to help you succeed in your academic journey.
          </p>
          <Button variant="primary" size="lg">Get Started</Button>
        </Container>
      </div>

    

    </div>
  )
}

export default Home