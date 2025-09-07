import React from 'react';
import Navbar from './Navbar';

import Footer from './Footer';

export default function Home() {
    return (
        <>
            <Navbar />
            <h5 className='touristBackground text-center pt-5'>Visa Updates</h5>
            <div className='container'>
                <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel" data-bs-interval="3000" data-bs-pause="false">
                    <div className="carousel-indicators">
                        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
                        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
                    </div>
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                            <img src="./TDAC.webp" className="d-block mx-auto img-fluid tdac-image" alt="Visa banner 1"/>
                        </div>
                        <div className="carousel-item">
                            <img src="./MalysiaDC.png" className="d-block mx-auto img-fluid tdac-image" alt="Visa banner 1"/>
                        </div>
                        <div className="carousel-item">
                            <img src="./PDC.png" className="d-block mx-auto img-fluid tdac-image" alt="Visa banner 1"/>
                        </div>
                    </div>
                    <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Previous</span>
                    </button>
                    <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                        <span className="carousel-control-next-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Next</span>
                    </button>
                </div>
            </div>
       
            <Footer />
        </>
    )
}
