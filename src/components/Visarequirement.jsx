import React, { useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import visaData from './visaData.json';


export default function Visarequirement() {

  const [selectedCountry, setSelectedCountry] = useState('');



  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
  };
  const data = visaData[selectedCountry];

  return (
    <div>
      <Navbar></Navbar>


      <div className="container mt-5">
        <h2 className="visa-heading">Visa Requirement</h2>

        <div className="dropdown text-center my-4">
          <button
            className="btn btn-secondary dropdown-toggle mb-5"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            {selectedCountry ? selectedCountry : "Select Country"}
          </button>
          <ul className="dropdown-menu">
            {Object.keys(visaData).map((country) => (
              <li key={country}>
                <button
                  className="dropdown-item"
                  onClick={() => handleCountrySelect(country)}
                >
                  {country}
                </button>
              </li>
            ))}
          </ul>
        </div>

       {data && (
  <div className="visa-box">
    <h4 className="visa-country-title">{selectedCountry} Visa Information</h4>

    {typeof data === 'string' ? (
      // OLD FORMAT: string with \n\n line breaks
      <ul>
        {data.split('\n\n').map((item, index) => (
          <li key={index}>{item.replace(/^•\s*/, '')}</li>
        ))}
      </ul>
    ) : (
      // NEW FORMAT: structured object
      <>
        <ul>
          {data.general && data.general.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>

        {data.sections && Object.entries(data.sections).map(([section, items], i) => (
          <div key={i} style={{ marginTop: '20px' }}>
            <strong>{section}</strong>
            <ul style={{ marginTop: '10px' }}>
              {items.map((point, j) => (
                <li key={j}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </>
    )}
  </div>
)}
      </div>
      <Footer />
    </div>
  )
}
