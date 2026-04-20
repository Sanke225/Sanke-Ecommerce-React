import { Link } from "react-router-dom"
import { GoSearch } from "react-icons/go";
import { FaRegUser } from "react-icons/fa";
import { LuShoppingCart } from "react-icons/lu";
import { GiSmartphone } from "react-icons/gi";
import { FaFacebookF } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io5";
import { FaTiktok } from "react-icons/fa";
import { FaQuestion } from "react-icons/fa";
import { AiOutlineMail } from "react-icons/ai";


function Navbar() {
  return (
    <div className="sticky top-0 z-50 bg-white">

      <div className="px-5 lg:px-10 py-2 flex justify-between items-center bg-blue-100/80">
        <div>
          <Link to="/" className="flex justify-center gap-3 items-center">
            <p className="text-blue-400 font-serif text-3xl lg:text-7xl relative">U <span className="absolute top-1.5 lg:top-3.5 left-3 lg:left-7"> M </span> S</p>
            <div className="w-px h-10 lg:h-15 bg-gray-500"></div>
            <div className="">
              <div className="flex flex-col">
                <p className="font-serif text-[8px] lg:text-[12.5px] text-blue-300">THE</p>
                <p className="font-serif text-[8px] lg:text-[12.5px] text-blue-400">URBAN</p>
                <p className="font-serif text-[8px] lg:text-[12.5px] text-blue-500">MODE</p>
                <p className="font-serif text-[8px] lg:text-[12.5px] text-blue-600">SNEAK</p>
              </div>
            </div>
          </Link>
        </div>

        <div className=" hidden lg:block">
          <div className="relative lg:w-150">
            <input type="text" className="w-full p-2.5 pl-12 border border-blue-400 placeholder:font-mono placeholder:text-2xl" placeholder="Rechercher un sneakers..." />
            <Link to="/">
              <GoSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-400 text-2xl lg:text-4xl" />
            </Link>
          </div>
        </div>

        <div className="flex gap-3 items-center">
          <div className="flex gap-2">
            <Link to="/">
              <FaRegUser className="text-2xl text-blue-400" />
            </Link>
            <Link to="/">
              <LuShoppingCart className="text-2xl text-blue-400" />
            </Link>
            <Link to="/" className="lg:hidden">
              <GoSearch className="text-2xl text-blue-400" />
            </Link>
          </div>
          <div className="w-px h-10 lg:h-8 bg-blue-400 hidden lg:block"></div>
          <div className="hidden lg:block text-blue-400">
            <div className="flex items-center border border-blue-400 rounded">
              <GiSmartphone className="text-4xl" />
              <div className="text-sm px-1">
                <p className="font-mono">Service client</p>
                <p className="font-mono">+225 07 07 07 07</p>
              </div>
            </div>
          </div>
        </div>
      </div>


      <div className="navbar bg-white px-0 lg:px-50 shadow-sm">

        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost hover:bg-blue-100/80 lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400 " fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
              <li> <Link to="/" className="text-blue-400 font-mono hover:text-neutral-950">ACCEUIL</Link> </li>
              <li> <Link to="/boutique" className="font-mono hover:text-blue-400">BOUTIQUE</Link> </li>
              <li> <Link to="/apropos" className="font-mono hover:text-blue-400">A PROPOS</Link> </li>
              <li> <Link to="/contact" className="font-mono hover:text-blue-400">CONTACT</Link> </li>
            </ul>
          </div>

          <div className="flex gap-3">
            <ul className="flex items-center gap-3">
              <li> <Link to="/new-produit" className="btn w-25 lg:w-full font-mono bg-white border-blue-400 hover:bg-blue-100/80 hover:text-blue-400">Nouveautés</Link> </li>
              <li> <Link to="/" className="btn bg-white font-mono border-blue-400 hover:bg-blue-100/80 hover:text-blue-400">Promos</Link> </li>
            </ul>
            <ul className="menu menu-horizontal px-1">
              <li className="hidden lg:block">
                <details>
                  <summary className="p-2.5 hover:bg-blue-100/80 font-mono hover:text-blue-400">MARQUES</summary>
                  <ul className="p-2 bg-blue-100/80 w-25 z-1 font-mono">
                    <li><Link to="/">Converse</Link></li>
                    <li><Link to="/">Nike</Link></li>
                    <li><Link to="/">Adidas</Link></li>
                    <li><Link to="/">Puma</Link></li>
                    <li><Link to="/">Asics</Link></li>
                    <li><Link to="/">Bensimon</Link></li>
                    <li><Link to="/">Reebok</Link></li>
                    <li><Link to="/">Ye</Link></li>
                  </ul>
                </details>
              </li>
            </ul>
          </div>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li> <Link to="/" className="text-blue-400 font-mono hover:text-neutral-950">ACCEUIL</Link> </li>
            <li> <Link to="/boutique" className="font-mono hover:text-blue-400">BOUTIQUE</Link> </li>
            <li> <Link to="/apropos" className="font-mono hover:text-blue-400">A PROPOS</Link> </li>
            <li> <Link to="/contact" className="font-mono hover:text-blue-400">CONTACT</Link> </li>
          </ul>
        </div>

        <div className="navbar-end ">
          <div className="hidden lg:block">
            <div className="flex gap-3 items-center">
              <Link to="/" className="border border-gray-300 p-0.5 rounded-full hover:bg-blue-700 ">
                <FaFacebookF className="text-2xl text-blue-400 hover:text-white" />
              </Link>
              <Link to="/" className="border border-gray-300 p-0.5 rounded-full hover:bg-red-500">
                <IoLogoInstagram className="text-2xl text-blue-400 hover:text-white" />
              </Link>
              <Link to="/" className="border border-gray-300 p-0.5 rounded-full hover:bg-neutral-950">
                <FaTiktok className="text-2xl text-blue-400 hover:text-white" />
              </Link>
              <ul className="menu menu-horizontal px-1">
                <li>
                  <details>
                    <summary><FaQuestion className="text-2xl text-blue-400 hover:text-white" /></summary>
                    <ul className="p-2 bg-blue-100/80 w-40 font-mono z-1">
                      <li><Link to="/">Centre d'assistance</Link></li>
                      <li><Link to="/">Annuler une commande</Link></li>
                      <li><Link to="/">Faire un retour</Link></li>
                      <li><Link to="/">Politique de retour</Link></li>
                    </ul>
                  </details>
                </li>
              </ul>
              <Link to="/" className="">
                <p className="flex items-center gap-1 btn p-1 border-blue-400 hover:bg-blue-100/80 hover:text-blue-400"> <AiOutlineMail className="text-2xl" /> Newsletter</p>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Navbar
