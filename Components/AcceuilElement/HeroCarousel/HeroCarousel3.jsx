import { Link } from "react-router-dom"

function HeroCarousel3() {
    return (
        <div className='background-hero3 px-5 lg:px-10 carousel-item w-full overflow-hidden'>
            <div className=' flex flex-col max-w-xl ml-auto justify-end py-2 lg:py-0 lg:justify-center gap-3 lg:gap-5'>
                <h1 className='text-orange-500 font-serif lg:text-white text-2xl md:text-3xl lg:text-4xl font-bold'>Affirme ton look au quotidien avec Suede. <br />
                    <span className="hidden font-serif lg:block">Des modèles iconiques aux designs modernes — trouve la paire qui te correspond.</span>
                </h1>
                <Link to="/">
                    <button className='btn font-mono hover:bg-blue-100 transition-all duration-500'>Shop PUMA Suede</button>
                </Link>

            </div>
        </div>
    )
}

export default HeroCarousel3
