import React from 'react'

export default function Card({image,alttext,title,text,linkCard}) {
    return (
        <>
            <div className='col-md-4 mt-4'>
            <div className="card">
                <img src={image} className="card-img-top" alt={alttext} />
                <div className="card-body">
                    <h5 className="card-title">{title}</h5>
                    <p className="card-text">{text}</p>
                    <a href="#" className="btn btn-primary">{linkCard}</a>
                </div>
            </div>
            </div>
        </>

    )
}
