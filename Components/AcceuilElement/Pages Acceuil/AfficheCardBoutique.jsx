import React from 'react'

function AfficheCardBoutique() {

    const image = [
        "/afficheCard1.jpeg",
        "/afficheCard2.webp",
        "/afficheCard3.webp"
    ]
  return (
    <div className='flex my-5 mx-10'>
        {image.map((image, index) => (
            <div>
                <img key={index} src={image} alt="{`image-${index}`}" />
            </div>
        ))}
    </div>
  )
}

export default AfficheCardBoutique
