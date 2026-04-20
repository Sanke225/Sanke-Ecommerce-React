import { Link } from "react-router-dom"
import { PiTimerBold } from "react-icons/pi";
import { FaFacebookF } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io5";
import { FaTiktok } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";

function Footer() {
  return (
    <div className="py-8 lg:py-15 bg-blue-100/80">
      <div className='grid grid-cols-1 lg:grid-cols-4 gap-5 lg:gap-10 max-w-7xl mx-auto pb-5 lg:pb-10'>
        <div className='flex flex-col gap-3 lg:gap-5 bg-blue-100 p-1 h-85 px-5 lg:px-0'>
          <Link className="r">
            <img src="/logofooter.png" className="w-50 rounded" alt="" />
          </Link>
          <div>
            <p className="text-xs px-2 text-gray-600 font-mono leading-relaxed">Urban Mode Sneak, ce n’est pas juste une boutique. C’est une sélection pensée par des passionnés, pour ceux qui savent reconnaître une bonne paire. On fait simple : des sneakers authentiques, pas de détour, livrées depuis Abidjan vers toute l’Afrique.</p>
          </div>
          <div className="flex items-center gap-3 border border-blue-400 shadow-2xl lg:w-65 px-1 rounded">
            <Link>
              <PiTimerBold className="text-3xl text-blue-400" />
            </Link>
            <div className="">
              <p className="text-sm lg:text-xs font-mono text-gray-600 leading-relaxed">Assistance 24h/24</p>
              <p className="text-sm lg:text-xs font-mono text-neutral-900 leading-relaxed">Lundi à Dimanche : 9h - 18h</p>
            </div>
          </div>
        </div>

        <div className="px-5 lg:px-0">
          <h3 className="text-blue-400 text-lg font-serif md:text-xl lg:text-3xl font-medium pb-3">Lien rapide</h3>
          <ul className="">
            <li> <Link to="/" className="font-mono hover:text-blue-400">ACCEUIL</Link> </li>
            <li> <Link to="/boutique" className="font-mono hover:text-blue-400 transition-all duration-500">BOUTIQUE</Link> </li>
            <li> <Link to="/apropos" className="font-mono hover:text-blue-400 transition-all duration-500">A PROPOS</Link> </li>
            <li> <Link to="/contact" className="font-mono hover:text-blue-400 transition-all duration-500">CONTACT</Link> </li>
            <li> <Link to="/" className="font-mono hover:text-blue-400 transition-all duration-500">NOUVEAUTÉS</Link> </li>
            <li> <Link to="/" className="font-mono hover:text-blue-400 transition-all duration-500">PROMOS</Link> </li>
            <li> <Link to="/" className="font-mono hover:text-blue-400 transition-all duration-500">DEVENIR PARTENAIRE</Link> </li>
            <li> <Link to="/" className="font-mono hover:text-blue-400 transition-all duration-500">NEWSLETTERS</Link> </li>
          </ul>
          <Link className="flex justify-items-start">
            <img src="/footer-ios.png" className="w-30 lg:w-43" alt="" />
          </Link>
        </div>

        <div className="px-5 lg:px-0">
          <h3 className="text-blue-400 text-lg font-serif md:text-xl lg:text-3xl font-medium pb-3">Nos Marques</h3>
          <ul>
            <li> <Link to="/" className="font-mono hover:text-blue-400 transition-all duration-500">CONVERSE</Link> </li>
            <li> <Link to="/" className="font-mono hover:text-blue-400 transition-all duration-500">NIKE</Link> </li>
            <li> <Link to="/" className="font-mono hover:text-blue-400 transition-all duration-500">ADIDAS</Link> </li>
            <li> <Link to="/" className="font-mono hover:text-blue-400 transition-all duration-500">PUMA</Link> </li>
            <li> <Link to="/" className="font-mono hover:text-blue-400 transition-all duration-500">ASICS</Link> </li>
            <li> <Link to="/" className="font-mono hover:text-blue-400 transition-all duration-500">BENSIMON</Link> </li>
            <li> <Link to="/" className="font-mono hover:text-blue-400 transition-all duration-500">REEBOK</Link> </li>
            <li> <Link to="/" className="font-mono hover:text-blue-400 transition-all duration-500">YE</Link> </li>
          </ul>
          <Link className="flex justify-items-start">
            <img src="/footer-playstore.png" className="w-38 lg:w-53" alt="" />
          </Link>
        </div>

        <div className="px-5 lg:px-0">
          <h3 className="text-blue-400 text-lg font-serif md:text-xl lg:text-3xl font-medium pb-3">Politiques des consommateurs</h3>
          <ul>
            <li> <Link to="/" className="font-mono hover:text-blue-400 transition-all duration-500 underline">Politique de confidentialité</Link> </li>
            <li> <Link to="/" className="font-mono hover:text-blue-400 transition-all duration-500 underline">Termes & Conditions</Link> </li>
            <li> <Link to="/" className="font-mono hover:text-blue-400 transition-all duration-500 underline">Guide des tailles</Link> </li>
            <li> <Link to="/" className="font-mono hover:text-blue-400 transition-all duration-500 underline">FAQ</Link> </li>
          </ul>
          <div className="flex gap-3 py-5">
            <Link to="/" className="border border-gray-300 p-0.5 rounded-full hover:bg-blue-700 ">
              <FaFacebookF className="text-2xl text-blue-400 hover:text-white" />
            </Link>
            <Link to="/" className="border border-gray-300 p-0.5 rounded-full hover:bg-red-500">
              <IoLogoInstagram className="text-2xl text-blue-400 hover:text-white" />
            </Link>
            <Link to="/" className="border border-gray-300 p-0.5 rounded-full hover:bg-neutral-950">
              <FaTiktok className="text-2xl text-blue-400 hover:text-white" />
            </Link>
          </div>
          <div className="flex items-center gap-3 border border-blue-400 shadow-2xl lg:w-55">
            <Link>
              <IoLocationOutline className="text-3xl text-blue-400" />
            </Link>
            <div>
              <p className="text-xs lg:text-xs font-mono text-gray-600 leading-relaxed">Abidjan, Koumassi 147</p>
              <p className="text-xs lg:text-xs font-mono text-neutral-900 leading-relaxed">+225 07 07 07 07 07</p>
            </div>
          </div>
        </div>
      </div>
      <div className="my-1 border border-gray-300 w-[68%] mx-60"></div>
      <div className="flex justify-center items-center gap-5 py-3">
        <Link>
          <img src="/paiement1.png" className="w-15" alt="" />
        </Link>
        <Link>
          <img src="/paiement2.png" className="w-11" alt="" />
        </Link>
        <Link>
          <img src="/paiement3.png" className="w-11" alt="" />
        </Link>
        <Link>
          <img src="/paiement4.png" className="w-15" alt="" />
        </Link>
        <Link>
          <img src="/paiement5.png" className="w-11" alt="" />
        </Link>
        <Link>
          <img src="/paiement6.png" className="w-20" alt="" />
        </Link>
      </div>
    </div>
  )
}

export default Footer
