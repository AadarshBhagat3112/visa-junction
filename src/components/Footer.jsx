import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
    return (
        <div>
            <footer className="bg-dark text-white pt-4 pb-3 mt-5" id='contact'>
                <div className="container">
                    <div className="row">
                        <div className="col-md-6">
                            <h5>Contact Us</h5>
                            <p className="mb-1"><strong>Visa Junction</strong></p>
                            <p className="mb-1">LG-4, Prime Chambers, Opp. Sainath Dhosawala,<br /> Nanpura, Surat</p>
                            <p className="mb-1"><i className="fa-solid fa-phone me-2"/><a href="tel:9979056222" className="text-white">9979056222</a><br/> <i className="fa-solid fa-phone me-2"/><a href="tel:9512536064" className="text-white">9512536064</a></p>
                            <p className="mb-1 "><i className="fa-solid fa-envelope me-2"></i><a href="mailto:info.visajunction@gmail.com" className="text-white">info.visajunction@gmail.com</a></p>
                            <p className="mb-0"><i className="fa-solid fa-envelope me-2"></i><a href="mailto:stv.visajunction@gmail.com" className="text-white">stv.visajunction@gmail.com</a></p>
                        </div>


                        <div className="col-md-6">
                            <h5>Quick Links</h5>
                            <ul className="list-unstyled">
                                <li><Link to="/" className="text-white text-decoration-none">Home</Link></li>
                                <li><Link to="/visa-requirement" className="text-white text-decoration-none">Visa Requirement</Link></li>
                                {/* <li><a href="#contact" className="text-white text-decoration-none">Contact Us</a></li> */}
                            </ul>
                        </div>

                    </div>

                    <hr className="bg-white" />

                    <div className="text-center">
                        <small>© 2025 Visa Junction. All rights reserved.</small>
                    </div>
                </div>
            </footer>

        </div>
    )
}
