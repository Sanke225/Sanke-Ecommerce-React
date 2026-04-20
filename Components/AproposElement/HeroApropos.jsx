import React from 'react'

function HeroApropos() {
  return (
    <div className='background-hero-Apropos flex flex-col justify-center items-center gap-5 lg:gap-10 px-10 lg:px-30'>
      <div className='max-w-xl mr-auto'>
            <h1 className='text-white text-2xl md:text-3xl lg:text-4xl font-mono'>Le Marché des tendances</h1>
            <p className='text-xs md:text-lg text-blue-400 lg:text-white leading-relaxed'>Notre mission est de rendre les sneakers les plus convoitées accessibles à tous. Depuis Abidjan, nous sélectionnons les meilleures paires pour les passionnés, avec une livraison partout en Afrique.</p>
      </div>
      <div className='bg-blue-100 p-1 lg:p-4 rounded flex gap-2.5 lg:gap-5 lg:max-w-xl lg:mr-auto'>
        <div className='flex flex-col items-center hover:shadow-2xl px-2'>
            <h3 className='text-blue-400 lg:text-white font-mono text-lg md:text-xl lg:text-3xl font-medium'>689+</h3>
            <p className='text-sm font-mono md:text-lg text-gray-400 lg:text-gray-600 leading-relaxed'>Sneaker vendu</p>
        </div>
        <div className='flex flex-col items-center hover:shadow-2xl px-2.5'>
            <h3 className='text-blue-400 lg:text-white font-mono text-lg md:text-xl lg:text-3xl font-medium'>6+</h3>
            <p className='text-sm font-mono md:text-lg text-gray-400 lg:text-gray-600 leading-relaxed'>Years Expérience</p>
        </div>
        <div className='flex flex-col items-center hover:shadow-2xl px-2.5'>
            <h3 className='text-blue-400 lg:text-white font-mono text-lg md:text-xl lg:text-3xl font-medium'>675+</h3>
            <p className='text-sm font-mono md:text-lg text-gray-400 lg:text-gray-600 leading-relaxed'>Client UP</p>
        </div>
        <div className='flex flex-col items-center hover:shadow-2xl px-2.5'>
            <h3 className='text-blue-400 lg:text-white font-mono text-lg md:text-xl lg:text-3xl font-medium'>24/7</h3>
            <p className='text-sm font-mono md:text-lg text-gray-400 lg:text-gray-600 leading-relaxed'>Support</p>
        </div>
      </div>
    </div>
  )
}

export default HeroApropos
