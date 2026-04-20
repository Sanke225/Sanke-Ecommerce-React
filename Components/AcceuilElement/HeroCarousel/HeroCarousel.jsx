import { useEffect, useState } from "react"
import HeroCarousel1 from "./HeroCarousel1"
import HeroCarousel2 from "./HeroCarousel2"
import HeroCarousel3 from "./HeroCarousel3"

function HeroCarousel() {
  const [heroSlide, setHeroSlide] = useState(0)
  const slides = [<HeroCarousel1 />, <HeroCarousel2 />, <HeroCarousel3 />]

  useEffect(() => {
    const interval = setInterval (() => {
      setHeroSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [slides.length])

  return (
    <div className="overflow-hidden w-full bg-gray-100">
            <div className="flex transition-transform duration-700 ease-in-out" style={{
                    transform: `translateX(-${heroSlide * 100}%)`,
                }}>
                {slides.map((slide, index) => (
                    <div key={index} className="w-full shrink-0">
                        {slide}
                    </div>
                ))}
            </div>
        </div>
  )
}

export default HeroCarousel
