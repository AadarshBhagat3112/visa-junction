import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {

  const backGroundColor = {backgroundColor: '#2F5249'}
  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary back" style={backGroundColor}>
     
        <div className="container-fluid">
           <img src="/Logo.png" alt="Bootstrap" width="50" height="44" />
          <a className="navbar-brand ps-2" href="#">Visa Junction</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link" aria-current="page" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/visa-requirement">Visa Requirement</Link>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact Us</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  )
}
