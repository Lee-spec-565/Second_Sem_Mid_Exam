import { useState } from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import BookRequest from './pages/BookRequest'
import EventFeedback from './pages/EventFeedback'


import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  function goToPage(pageName: string) {
    setCurrentPage(pageName)
  }

  return (
    <div>
    
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
        <Container>
          <Navbar.Brand href="#" onClick={() => goToPage('home')}>
            University Student Services
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link 
                onClick={() => goToPage('home')}
                active={currentPage === 'home'}
              >
                Home
              </Nav.Link>
              <Nav.Link 
                onClick={() => goToPage('about')}
                active={currentPage === 'about'}
              >
                About
              </Nav.Link>
              <Nav.Link 
                onClick={() => goToPage('services')}
                active={currentPage === 'services'}
              >
                Services
              </Nav.Link>
              <Nav.Link 
                onClick={() => goToPage('contact')}
                active={currentPage === 'contact'}
              >
                Contact
              </Nav.Link>
              <Nav.Link 
                onClick={() => goToPage('bookrequest')}
                active={currentPage === 'bookrequest'}
              >
                Book Request
              </Nav.Link>
              <Nav.Link 
                onClick={() => goToPage('eventfeedback')}
                active={currentPage === 'eventfeedback'}
              >
                Event Feedback
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      
      <Container className="mb-5">
        {currentPage === 'home' && <Home />}
        {currentPage === 'about' && <About />}
        {currentPage === 'services' && <Services />}
        {currentPage === 'contact' && <Contact />}
        {currentPage === 'bookrequest' && <BookRequest />}
        {currentPage === 'eventfeedback' && <EventFeedback />}
      </Container>

  
      <footer className="bg-light text-center py-3 mt-5 border-top">
        <Container>
          <p className="mb-0 text-muted">
            © 2026 School of Information Technology
          </p>
        </Container>
      </footer>
    </div>
  )
}

export default App