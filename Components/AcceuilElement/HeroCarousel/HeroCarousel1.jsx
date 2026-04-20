import { Link } from "react-router-dom"

function HeroCarousel1() {
  return (
    <div className='background-hero1 px-5 lg:px-10 carousel-item w-full overflow-hidden'>
      <div className=' flex flex-col max-w-xl ml-auto justify-end py-2 lg:py-0 lg:justify-center gap-3 lg:gap-5'>
          <h1 className='text-blue-300 font-serif lg:text-white text-2xl md:text-3xl lg:text-4xl font-bold'>Découvre les sneakers qui définissent ton style. <br />
          <span className="hidden font-serif lg:block">Performance, confort et design réunis, trouve ta paire idéale dès maintenant.</span>
          </h1>
          <Link to="/">
            <button className='btn font-mono hover:bg-blue-100 transition-all duration-500'>Shop adidas Adistar Control 5</button>
          </Link>
          
      </div>
    </div>
  )
}

export default HeroCarousel1
