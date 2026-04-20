import { Link } from "react-router-dom"
import { VscWorkspaceTrusted } from "react-icons/vsc";
import { GrMoney } from "react-icons/gr";
import { BsFillGlobeEuropeAfricaFill } from "react-icons/bs";
import { GrSecure } from "react-icons/gr";
import { RiCustomerService2Line } from "react-icons/ri";
import { BiBadgeCheck } from "react-icons/bi";


function ProccessusApropos() {
  return (
    <div className="py-10 lg:py-15 px-5 lg:px-50 flex flex-col gap-10 lg:gap-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 max-w-4xl mx-auto gap-5">
            <div className="flex flex-col justify-center items-center text-center gap-3">
                <VscWorkspaceTrusted className="text-3xl lg:text-7xl" />
                <h3 className="text-lg lg:text-xl font-serif">Shopping en toute confiance</h3>
                <p className="text-base font-mono text-gray-500">Chaque paire est soigneusement vérifiée par notre équipe à Abidjan pour garantir authenticité, qualité et conformité avant expédition.</p>
            </div>
            <div className="flex flex-col justify-center items-center text-center gap-3">
                <GrMoney className="text-3xl lg:text-7xl" />
                <h3 className="text-lg lg:text-xl font-serif">Transparence des prix</h3>
                <p className="text-base font-mono text-gray-500">Chez Urban Mode Sneak, nous proposons des sneakers aux prix justes, alignés sur le marché, sans frais cachés.</p>
            </div>
            <div className="flex flex-col justify-center items-center text-center gap-3">
                <BsFillGlobeEuropeAfricaFill className="text-3xl lg:text-7xl" />
                <h3 className="text-lg lg:text-xl font-serif">Sneakers partout en Afrique</h3>
                <p className="text-base font-mono text-gray-500">Depuis Abidjan, Urban Mode Sneak vous permet de commander facilement des modèles recherchés et livrés rapidement où que vous soyez sur le continent.</p>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 max-w-4xl mx-auto gap-5">
            <div className="flex flex-col justify-center items-center text-center gap-3">
                <BiBadgeCheck className="text-3xl lg:text-7xl" />
                <h3 className="text-lg lg:text-xl font-serif">Pas de complications inutiles</h3>
                <p className="text-base font-mono text-gray-500">Chez Urban Mode Sneak, nous simplifions l’achat de sneakers : des paires authentiques, vérifiées et livrées en toute confiance.</p>
            </div>
            <div className="flex flex-col justify-center items-center text-center gap-3">
                <GrSecure className="text-3xl lg:text-7xl" />
                <h3 className="text-lg lg:text-xl font-serif">Sécurisé et fiable</h3>
                <p className="text-base font-mono text-gray-500">Vos informations et vos commandes sont protégées grâce à des systèmes de paiement et de sécurité fiables, assurant une expérience d’achat sereine 24h/24.</p>
            </div>
            <div className="flex flex-col justify-center items-center text-center gap-3">
                <RiCustomerService2Line className="text-3xl lg:text-7xl" />
                <h3 className="text-lg lg:text-xl font-serif">À votre service</h3>
                <p className="text-base font-mono text-gray-500">L’équipe Urban Mode Sneak est disponible pour vous accompagner et répondre à toutes vos questions avant et après votre commande.</p>
            </div>
        </div>

        <div className="flex justify-center">
            <Link>
                <img src="/security.png" alt="" />
            </Link>
        </div>
    </div>
  )
}

export default ProccessusApropos
