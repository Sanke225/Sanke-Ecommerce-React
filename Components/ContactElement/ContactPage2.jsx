import { SlLocationPin } from "react-icons/sl";
import { LuPhone } from "react-icons/lu";
import { MdOutlineMailOutline } from "react-icons/md";
import { BsStopwatch } from "react-icons/bs";

function ContactPage2() {
  return (
    <div className='px-5 lg:px-50 pb-5 lg:pb-10 '>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
            <div className="flex flex-col bg-blue-100/80 rounded-2xl p-3 gap-2">
                <h3 className="flex gap-1 font-serif text-lg lg:text-xl font-meduim"> <SlLocationPin className="text-2xl"/> Notre adresse</h3>
                <p className="text-base font-mono text-gray-500">Koumassi, Grd marché, derrière l'Institut Traore ADMA, Abidjan - Côte d'Ivoire</p>
            </div>

            <div className="flex flex-col bg-blue-100/80 rounded-2xl p-3 gap-2">
                <h3 className="flex gap-1 font-serif text-lg lg:text-xl font-meduim"> <LuPhone className="text-2xl"/> Téléphone</h3>
                <p className="text-base font-mono text-gray-500">+225 07 07 07 07 07 <br /> 
                <span>+225 07 07 07 07 07</span>
                </p>
            </div>

            <div className="flex flex-col bg-blue-100/80 rounded-2xl p-3 gap-2">
                <h3 className="flex gap-1 font-serif text-lg lg:text-xl font-meduim"> <MdOutlineMailOutline className="text-2xl"/> Email</h3>
                <p className="text-base font-mono text-gray-500">admin@urbanmsneakers.ci <br /> 
                <span>urbanmode@sneakers.com</span>
                </p>
            </div>

            <div className="flex flex-col bg-blue-100/80 rounded-2xl p-3 gap-2">
                <h3 className="flex gap-1 font-serif text-lg lg:text-xl font-meduim"> <BsStopwatch className="text-2xl"/> Horaires</h3>
                <p className="text-base font-mono text-gray-500">Lun - Sam: 8h00 - 17h00 <br /> 
                <span>Dim: 9h00 - 15h00</span>
                </p>
            </div>
        </div>
    </div>
  )
}

export default ContactPage2
