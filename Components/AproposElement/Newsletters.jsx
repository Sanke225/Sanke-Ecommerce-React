import { Link } from "react-router-dom"

function Newsletters() {
    return (
            <div className='background-newsletter bg-blue-100 py-12 px-4'>
                    <div className="max-w-2xl mx-auto text-center">
                        <h2 className="text-2xl md:text-3xl font-serif mb-4">Ne manque rien</h2>
                        <p className="text-gray-500 font)mono mb-6">Inscris-toi pour recevoir les nouvelles sneakers, les offres exclusiveset les dernières tendances Urban Mode Sneak.</p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <input type="email" placeholder="Votre email..." className="input input-bordered w-full sm:max-w-xs"/>
                            <Link>
                                <button className="btn bg-white border font-mono border-blue-500 placeholder:font-mono hover:bg-blue-200">S’inscrire</button>
                            </Link>
                        </div>

                    </div>
            </div>
    )
}

export default Newsletters
