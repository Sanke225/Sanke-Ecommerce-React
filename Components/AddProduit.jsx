import { useState } from 'react'
import { NotifRouge, NotifVert } from '../src/Controllers/ToastEmetteur';
import { onValue, push, ref, set } from "firebase/database";
import { BaseDeDonnees } from '../src/firebaseConfig';
import { useRef } from 'react';
import { useEffect } from 'react';

function AddProduit() {

    const [designation, setDesignation] = useState("")
    const [prix, setPrix] = useState(0)
    const [qte, setQte] = useState(0)
    const [image, setImage] = useState("")
    const [description, setDescription] = useState("")
    const [load, setLoad] = useState(false)
    //On crée un tableau pour recuperer les éléments dans la base de donée pour l'afficher a l'écran
    const [listeProduit, setListeProduit] = useState([])
    //Reference de notre formulaire (Remplace le documentgetbyid)
    const formRef = useRef()


    // On récupérer les données depuis Firebase au chargement
    useEffect(() => {
        const produitsRef = ref(BaseDeDonnees, "produits")

        onValue(produitsRef, (snapshot) => {
            const data = snapshot.val()

            if (data) {
                const tableau = Object.keys(data).map(key => ({
                    id: key,
                    ...data[key]
                }))
                setListeProduit(tableau)
            } else {
                setListeProduit([])
            }
        })
    }, [])


    //Soumission du formulaire pour ajouter un produit dans la db
    const SubmitForm = async (e) => {
        try {

            e.preventDefault() // On empêche le rafraîchissement de la page
            setLoad(true) // True pour lancer le chargement visuelle pour montrer que le serveurs travail
            //  NotifVert("Bravo, le formulaire a été soumis...") // Pour afficher le toast, faire appelle.

            //On ajoute les données dans la base de données
            const data = { designation, prix, qte, description, image }

            //Contactez la base de données, conexion a la base de donnée en mode temps réel(Native de realtime database)
            const collection = ref(BaseDeDonnees, "produits") //On selectionne la collection produit dans la db ! Sellectionner une table produit

            //On créer une ligne dans la base de donnée pour ne pas écraser l'ancien produit afin de sauvegarder les datas
            const modifDb = push(collection)

            //On sauvegarde dans la base de donnée. Ajouter le body (données) dans la collection
            const reponse = await set(modifDb, data)

            // Pour vider le champs input une fois formulaire soumis
            formRef.current.reset()

            NotifVert("Le produit a été ajouter avec succes !")

        } catch (error) {
            console.log(error)
            NotifRouge("Une erreur s'est produite, veuillez ressayer plus tard!")
        } finally {
            setLoad(false) // False pour revenir a sa place initial
        }
    }

    return (
        <div className='py-10 px-5 lg:px-50 pb-'>
            <h3 className="text-2xl font-serif mb-10">Nouveau produit</h3>
            <div className="flex w-full gap-10 items-center">
                <form ref={formRef} onSubmit={(e) => SubmitForm(e)} className='flex w-[50vh] flex-col gap-5'> {/* Lorsqu'on soummet le Form, exécute submitForm */}
                    <input onChange={(e) => setDesignation(e.target.value)} required type="text" className='input w-full input-lg placeholder:font-mono' placeholder='Désignation du produit' /> {/* Pour envoyer le formulaire a la base de données au clic */}
                    <input onChange={(e) => setPrix(e.target.value)} required type="number" className='input w-full input-lg placeholder:font-mono' placeholder='Prix' />
                    <input onChange={(e) => setQte(e.target.value)} required type="number" className='input w-full input-lg placeholder:font-mono' placeholder='Qté en stock' />
                    <textarea onChange={(e) => setDescription(e.target.value)} required className="border border-gray-300 placeholder:font-mono" rows={5} placeholder='Description'></textarea>
                    <input onChange={(e) => setImage(e.target.value)} required type="text" className='input w-full input-lg placeholder:font-mono' placeholder='Image URL' />
                    <button className='btn bg-white font-mono hover:bg-blue-100/80 transition-all duration-500' type='submit' disabled={load}>
                        {!load ? "Ajouter un produit" : (
                            <>
                                <span className="loading loading-spinner loading-md"></span> En cours de traitement...
                            </>
                        )} {/*Si load est faux affiche ajouter produit, au cas contraire affiche traitement */}
                    </button>
                </form>
            </div>

            <div>
                <h3 className='text-center text-2xl font-serif pt-10 underline'>Liste des Sneakers en stock</h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-15 py-10 lg:py-20 pt-10 lg:pt-20">
                    {listeProduit && listeProduit.length > 0 && listeProduit.map(item => (
                        <div key={item.id} className="card bg-base-100 w-96 h-150 shadow-sm">
                            <figure className='object-cover '>
                                <img
                                    src={item.image}
                                    alt="Shoes" />
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title font-serif">
                                    {item.designation}
                                    <div className="badge badge-dash hover:bg-blue-100">NEW</div>
                                </h2>
                                <div className="badge badge-outline p-4 font-extralight bg-blue-100/80"> {item.prix} FCFA</div>
                                <p className='font-mono'> {item.description} </p>
                                <div className="card-actions justify-between items-center">
                                    <button className='btn bg-white hover:bg-blue-100/80'>Détails</button>
                                    <div className='text-white rounded badge badge-error'>Stock {item.qte} </div>
                                    
                                </div>
                            </div>
                        </div>
                    ))} {/*Si la longuer de listeproduit est superieur a 0 alors on MAP liste produit  */}
                </div>
        </div>
    )
}

export default AddProduit
