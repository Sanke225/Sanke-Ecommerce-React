import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { FaStarHalf } from "react-icons/fa";


function UtilisateurApropos() {
  return (
    <div className="pb-5 lg:pb-10 bg-blue-100">
        <div className="text-center py-5">
            <h3 className="text-lg font-bold font-serif lg:text-xl">Avis de nos clients satisfaits</h3>
        </div>

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-5 max-w-4xl mx-auto'>
        <div className="flex flex-col gap-3">
            <Link className="flex justify-center">
                <img src="/temoi1.avif" className="w-20 h-20 rounded-full shadow-2xl" alt="" />
            </Link>
            <div>
                <h3 className="font-serif">- Jean Jacque Kouame, Abidjan</h3>
                <p className="text-base font-mono text-gray-500">Service au top ! J’ai reçu ma paire en bon état et dans les délais. Urban Mode Sneak est devenu mon site préféré pour les sneakers.</p>
            </div>
            <div className="flex ">
                <FaStar className="text-yellow-400"/>
                <FaStar className="text-yellow-400"/>
                <FaStar className="text-yellow-400"/>
                <FaStar className="text-yellow-400"/>
                <FaStarHalf className="text-yellow-400"/>
            </div>
        </div>

        <div className="flex flex-col gap-3">
            <Link className="flex justify-center">
                <img src="/temoin2.avif" className="w-20 h-20 rounded-full shadow-2xl" alt="" />
            </Link>
            <div>
                <h3 className="font-serif">- Cheick Issa, Abidjan</h3>
                <p className="text-base font-mono text-gray-500">J’ai commandé une paire de sneakers chez Urban Mode Sneak et j’ai été surpris par la qualité du service. Livraison rapide à Abidjan.</p>
            </div>
            <div className="flex ">
                <FaStar className="text-yellow-400"/>
                <FaStar className="text-yellow-400"/>
                <FaStar className="text-yellow-400"/>
                <FaStar className="text-yellow-400"/>
                <FaStar className="text-yellow-400"/>
            </div>
        </div>

        <div className="flex flex-col gap-3">
            <Link className="flex justify-center">
                <img src="/temoin3.avif" className="w-20 h-20 rounded-full shadow-2xl" alt="" />
            </Link>
            <div>
                <h3 className="font-serif">- Sir Alexandre Marc, Accra</h3>
                <p className="text-base font-mono text-gray-500">Enfin une boutique fiable pour acheter des sneakers en Afrique. Tout est clair, simple et les chaussures sont authentiques. Très bonne expérience.</p>
            </div>
            <div className="flex ">
                <FaStar className="text-yellow-400"/>
                <FaStar className="text-yellow-400"/>
                <FaStar className="text-yellow-400"/>
                <FaStar className="text-yellow-400"/>
                <FaStarHalf className="text-yellow-400"/>
            </div>
        </div>
      </div>
    </div>
  )
}

export default UtilisateurApropos
