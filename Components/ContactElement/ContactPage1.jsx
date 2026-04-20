import { Link } from "react-router-dom";
import { FiUsers } from "react-icons/fi";
import { BiMessage } from "react-icons/bi";
import { IoBusinessOutline } from "react-icons/io5";

function ContactPage1() {
    return (
        <div className="py-10 lg:py-15 px-5 lg:px-50 flex flex-col gap-5 lg:gap-10">
            <div>
                <h3 className="text-lg lg:text-xl font-serif flex justify-start items-start text-start font-bold">- Pourquoi Nous Contacter ?</h3>
            </div>
            <div className="flex flex-col text-center items-center">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 lg:gap-5">
                    <div className="flex flex-col gap-3 border border-gray-300 rounded-2xl p-3 bg-blue-100/80">
                        <Link className="text-center text-5xl flex justify-center">
                            <BiMessage />
                        </Link>
                        <h3 className="text-lg lg:text-xl font-serif">Support Technique</h3>
                        <p className="text-base font-mono text-gray-500">Une équipe d'experts pour répondre à vos questions techniques et vous guider.</p>
                    </div>
                    <div className="flex flex-col gap-3 border border-gray-300 rounded-2xl p-3 bg-blue-100/80">
                        <Link className="text-center text-5xl flex justify-center">
                            <IoBusinessOutline />
                        </Link>
                        <h3 className="text-lg lg:text-xl font-serif">Partenariat Commercial</h3>
                        <p className="text-base font-mono text-gray-500">Explorez les opportunités de collaboration et de partenariat avec nous.</p>
                    </div>
                    <div className="flex flex-col gap-3 border border-gray-300 rounded-2xl p-3 bg-blue-100/80">
                        <Link className="text-center text-5xl flex justify-center">
                            <FiUsers className="text-5xl flex justify-center" />
                        </Link>
                        <h3 className="text-lg lg:text-xl font-serif">Service Client</h3>
                        <p className="text-base font-mono text-gray-500">Un accompagnement personnalisé pour tous vos besoins.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContactPage1
