import React, { useEffect, useState } from "react";
import { Container, Navbar, Offcanvas, Nav } from "react-bootstrap";
import { NavLink, Link } from "react-router-dom";
import "../Header/header.css";

const Header = () => {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => {
    setOpen(!open);
  };

  useEffect(() => {
    window.addEventListener("scroll", isSticky);
    return () => window.removeEventListener("scroll", isSticky);
  }, []);

  const isSticky = () => {
    const header = document.querySelector(".header-section");
    window.scrollY >= 120
      ? header.classList.add("is-sticky")
      : header.classList.remove("is-sticky");
  };

  return (
    <header className="header-section">
      <Container>
        <Navbar expand="lg" className="p-0">
          <Navbar.Brand>
            <NavLink to="/" className="logo">YatraVerse</NavLink>
          </Navbar.Brand>

          <Navbar.Offcanvas
            id={`offcanvasNavbar-expand-lg`}
            aria-labelledby={`offcanvasNavbarLabel-expand-lg`}
            placement="start"
            show={open}
          >
            <Offcanvas.Header>
              <h1 className="logo">YatraVerse</h1>
              <span className="navbar-toggler ms-auto" onClick={toggleMenu}>
                <i className="bi bi-x-lg"></i>
              </span>
            </Offcanvas.Header>

            <Offcanvas.Body>
              <Nav className="justify-content-end flex-grow-1 pe-3">
                <NavLink className="nav-link" to="/">Home</NavLink>
               
                <Link className="nav-link" to="/experiences">Experiences</Link>
                <Link className="nav-link" to="/festivals">Festivals</Link>
                <Link className="nav-link" to="/rewards">Rewards</Link>
                <Link className="nav-link" to="/travel-buddy">Travel Buddy</Link>
                <Link className="nav-link" to="/security">Security</Link>
                <Link className="nav-link" to="/insights">Insights</Link>
                <Link className="nav-link" to="/ai">AI</Link>
                {/* Added Sustainable Travel */}
                <Link className="nav-link" to="/sustainable-travel">Sustainable Travel</Link>
                <Link className="nav-link" to="/signin">Sign In</Link>
              </Nav>
            </Offcanvas.Body>
          </Navbar.Offcanvas>

          <div className="ms-md-4 ms-2 d-flex align-items-center">
            <NavLink className="primaryBtn d-none d-sm-inline-block me-2" to="/">Book Now</NavLink>
            <li className="d-inline-block d-lg-none ms-3 toggle_btn">
              <i className={open ? "bi bi-x-lg" : "bi bi-list"} onClick={toggleMenu}></i>
            </li>
          </div>
        </Navbar>
      </Container>
    </header>
  );
};

export default Header;
