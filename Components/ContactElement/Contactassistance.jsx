import { Link } from "react-router-dom";
import { FaRegUser } from "react-icons/fa";
import { LuPackage } from "react-icons/lu";

function Contactassistance() {
  return (
    <div className="pb-5 lg:pb-20">
        <div className="text-center pb-5 lg:pb-10">
            <h3 className="text-lg font-serif lg:text-xl font-bold">Besoin d'assistance ?</h3>
            <p className="text-base font-mono text-gray-500">Nous sommes là pour vous aider !</p>
        </div>
        <div className='grid grid-cols-1 lg:grid-cols-2 max-w-xl mx-auto gap-5 lg:gap-10'>
            <div className="border border-gray-300 p-10 hover:shadow-2xl hover:bg-blue-100 transition-all duration-500">
                <Link to="/" className="flex justify-center pb-3">
                    <FaRegUser className="text-5xl border rounded-full p-2 bg-blue-100"/>
                </Link>
                <Link>
                    <p className="text-base font-mono text-gray-500">Suivre une commande en cours</p>
                </Link>
            </div>
            <div className="border border-gray-300 p-10 hover:shadow-2xl hover:bg-blue-100 transition-all duration-500">
                <Link to="/" className="flex justify-center pb-3">
                    <LuPackage className="text-5xl border rounded-full p-2 bg-blue-100"/>
                </Link>
                <Link>
                    <p className="text-base font-mono text-gray-500">Vous n'estes pas encore client</p>
                </Link>
            </div>
        </div>
    </div>
  )
}

export default Contactassistance
