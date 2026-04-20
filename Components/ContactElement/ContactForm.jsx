import { Link } from "react-router-dom"

function ContactForm() {
  return (
    <div className="flex flex-col clear-bothom max-w-xl mx-auto pb-10 lg:pb-15">
        <h3 className="text-lg lg:text-xl font-bold text-center pb-5">Contactez nous</h3>
        <div className="flex flex-col gap-3 lg:gap-5">
            <label className="flex flex-col text-base font-serif text-gray-500"> Nom complet
                <Link className="">
                    <input type="text" className="w-full p-3 border placeholder:font-mono border-gray-300" placeholder="Entrez votre nom complet"/>
                </Link>
            </label>
            <label className="flex flex-col text-base font-serif text-gray-500"> Téléphone
                <Link>
                    <input type="number" className="w-full p-3 border placeholder:font-mono border-gray-300" placeholder="Entrez votre numéro de téléphone"/>
                </Link>
            </label>
            <label className="flex flex-col text-base font-serif text-gray-500"> E-mail
                <Link>
                    <input type="text" className="w-full p-3 border placeholder:font-mono border-gray-300" placeholder="Entrez votre e-mail"/>
                </Link>
            </label>
            <label className="flex flex-col text-base font-serif text-gray-500"> Sujet
                <Link>
                    <input type="text" className="w-full p-3 border placeholder:font-mono border-gray-300" placeholder="Entrez le sujet"/>
                </Link>
            </label>
            <label>
                <textarea name=""className="w-full p-3 border placeholder:font-mono border-gray-300" placeholder="Veuillez entrer le message..." rows={5}></textarea>
            </label>
            <div>
                <Link>
                <button className="btn bg-white font-mono hover:bg-blue-100">Soumettre votre message</button>
            </Link>
        
            </div>
        </div>
    </div>
  )
}

export default ContactForm
