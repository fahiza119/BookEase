import { useState } from "react";


function Navbar(){
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu=() => {
        setMenuOpen(false);
    };

    return(
        <nav className="navbar">
            <div className="logo">
                <a href="/" className="logo">
  <img
    src="/images/bookease-logo.png"
    alt="BookEase Logo"
    className="logo-image"
  />
</a>
</div>

            {/* hamburger button */}
            <button className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}>{menuOpen ? "✖" : "☰" }</button>

            <div className={`nav-links ${menuOpen ? "active" : ""}`}>
                <a href="#home" onClick={closeMenu}>Home</a>
                <a href="#services" onClick={closeMenu}>Services</a>
                <a href="#booking" onClick={closeMenu}>Book Appointment</a>
                <a href="#appointments" onClick={closeMenu}>My Bookings</a>
                <a href="#reviews" onClick={closeMenu}>Reviews</a>
                <a href="#booking" className="mobile-book-button" onClick={closeMenu}>Book Now</a>
            </div>

             <a href="#booking" className="nav-button">Book Now</a>
        </nav>
    );
}

export default Navbar;