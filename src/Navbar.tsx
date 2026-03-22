import { Link } from "react-router-dom";
function Navbar() {
    return (
        <nav>

            <Link to="/">Home</Link>

            <Link to="/about">About</Link>

            <Link to="/contact">Contact</Link>

            <Link to="/service">Service</Link>
            
            <Link to="/bookrequest">Book Request</Link>
            
            <Link to="/eventfeedback">Event Feedback</Link>

        </nav>
    );
}

export default Navbar;