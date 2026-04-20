import React from 'react'

function GrandImageAcceuil() {

    const image = [
        "/page-hero1.jpeg",
        "/page-hero2.jpeg",
        "/page-hero3.jpeg"
    ]
  return (
    <div className='lg:mt-10 mt-25 flex'>
      { image.map((image, index) => (
        <div>
            <img key={index} src={image} alt="" />
        </div>
      ))}
    </div>
  )
}

export default GrandImageAcceuil
