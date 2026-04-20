import { Link } from "react-router-dom"

function HeroCarousel2() {
  return (
    <div className='background-hero2 px-5 lg:px-30 carousel-item w-full overflow-hidden'>
      <div className=' flex flex-col max-w-xl mr-auto justify-end py-2 lg:py-0 lg:justify-center gap-3 lg:gap-5'>
          <h1 className='text-white font-serif text-2xl md:text-3xl lg:text-4xl font-bold'>Découvre les dernières nouveautés. <br />
          <span className="hidden font-serif lg:block">Des sneakers pensées pour bouger avec toi, style et performance à chaque pas.</span>
          </h1>
          <Link to="/">
            <button className='btn font-mono hover:bg-blue-100 transition-all duration-500'>Shop Karhu Fusion XT</button>
          </Link>
          
      </div>
    </div>
  )
}

export default HeroCarousel2
