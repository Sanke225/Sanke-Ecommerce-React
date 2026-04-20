import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import { useState } from 'react'
import { BaseDeDonnees } from '../../src/firebaseConfig'
import { onValue, ref } from 'firebase/database'
import { useParams } from 'react-router-dom'
import { TbTruckDelivery } from "react-icons/tb";
import { IoCalendarNumberOutline } from "react-icons/io5";
import { IoCardOutline } from "react-icons/io5";
import { MdAddShoppingCart } from "react-icons/md";
import { FaRegHeart } from "react-icons/fa6";

function PageDetails() {

    //Pour afficher un seul element de la base de donnée
    const [detailsProduits, setDetailsProduits] = useState(null)
    const { id } = useParams()

    //Recupère des données depuis firebase pendant le chargement
    useEffect(() => {
        const produitsRef = ref(BaseDeDonnees, `produits/${id}`)

        onValue(produitsRef, (snapshot) => {
            const data = snapshot.val()

            setDetailsProduits(data)
        })

    }, [id])
    return (
        <div className='py-10'>
            {detailsProduits ? (
                <div className='relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-15 max-w-7xl mx-auto py-5 lg:py-10 shadow-2xl'>
                    <Link className='absolute right-10 top-10'>
                        <div className=' border border-gray-300 bg-gray-100 p-2'> 
                        <FaRegHeart className='text-2xl'/>
                    </div>
                    </Link>
                    <div className='grid grid-cols-2'>
                        <div className='flex'>
                            <img src={detailsProduits.image} className='w-full hover:shadow-2xl' alt="" />
                        </div>
                        <div>
                            <img src={detailsProduits.image} className='w-full hover:shadow-2xl' alt="" />
                            <img src={detailsProduits.image} className='w-full hover:shadow-2xl' alt="" />
                        </div>
                    </div>
                    <div>
                        <div>
                            <h3 className='text-2xl lg:text-4xl font-serif mt-5 lg:mt-10 mb-3 lg:mb-7'> {detailsProduits.designation} </h3>
                            <h3 className='relative text-2xl lg:text-3xl font-mono mb-3 lg:mb-7'> {detailsProduits.prix} FCFA <span className='absolute text-white ms-5 bottom-5 badge bg-red-500'> {(detailsProduits.prix * 0.95).toFixed()} FCFA (-5%)</span> </h3>
                            <div>
                                <p className='font-mono pb-5'>Couleur</p>
                                <div className='flex gap-5'>
                                    <div>
                                        <Link>
                                            <p className='p-3 w-3 bg-blue-500'></p>
                                        </Link>
                                    </div>
                                    <div>
                                        <Link>
                                            <p className='p-3 w-3 bg-neutral-950'></p>
                                        </Link>
                                    </div>
                                    <div>
                                        <Link>
                                            <p className='p-3 w-3 bg-red-500'></p>
                                        </Link>
                                    </div>
                                    <div>
                                        <Link>
                                            <p className='p-3 w-3 bg-teal-500'></p>
                                        </Link>
                                    </div>
                                </div>
                                <div>
                                    <p className='font-mono mt-10 lg:mt-15'>Prix le plus bas au cours des 30 derniers jours</p>
                                    <p className='font-mono my-5'>Livraison: 4-6 jours ouvrés</p>
                                    <p className='font-mono mb-5 flex gap-3'> <TbTruckDelivery className='text-2xl' /> Livraison gratuite à partir de 100000 FCFA</p>
                                    <p className='font-mono mb-5 flex gap-3'> <IoCalendarNumberOutline className='text-2xl' /> Retours gratuits sous 30 jours</p>
                                    <p className='font-mono mb-5 flex gap-3'> <IoCardOutline className='text-2xl' /> Paiement par mobile money ou par carte</p>
                                </div>
                                <div className='flex gap-10 pt-10'>
                                    <button className='flex btn font-mono bg-blue-300 hover:bg-blue-100'>Ajoutez au panier <MdAddShoppingCart className='text-2xl' /> </button>
                                    <button className='flex btn font-mono bg-blue-400 hover:bg-blue-200'> Passer au paiement  <IoCardOutline className='text-2xl' /> </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            ) : (
                <p>Chargement de la page...</p>
            )}
        </div>
    )
}

export default PageDetails
