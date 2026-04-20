import { onValue, ref } from 'firebase/database'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { BaseDeDonnees } from '../../src/firebaseConfig'
import { useEffect } from 'react'

function DescriptionDetails() {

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
    <div>
        { detailsProduits ? (
            <div className='max-w-7xl mx-auto mb-10 lg:mb-20'>
                <h3 className='font-serif text-xl mb-5 lg:mb-10 lg:text-2xl'>Description du produit</h3>
                <p className='font-mono text-base'>Découvrez l’alliance parfaite entre élégance contemporaine et confort exceptionnel avec ces baskets signées <span className='font-bold underline'>{detailsProduits.designation}</span>. Conçues pour répondre aux exigences du quotidien, elles séduisent par leur dessus en nubuck de qualité supérieure, offrant à la fois une allure raffinée et une grande durabilité. La toebox perforée garantit une ventilation optimale, idéale pour garder vos pieds frais même lors d’activités intenses. La semelle intermédiaire en polyuréthane durable, associée à un lit plantaire abaissé, assure un amorti remarquable et un soutien prolongé à chaque pas. La semelle extérieure à motif chevron avec cercle de pivotement procure une adhérence fiable sur toutes les surfaces, pour une sécurité maximale. Les détails subtils, tels que l’étiquette tissée sur la languette et le logo sur le talon, ajoutent une touche contemporaine et distinctive. Ces baskets unisexes sont le choix incontournable pour ceux qui recherchent la qualité, le style et la fonctionnalité, tout en profitant du savoir-faire reconnu de <span className='font-bold underline'>{detailsProduits.designation}</span>, une marque emblématique qui allie mode et performance depuis plus d’un siècle. Adoptez un modèle polyvalent qui s’adapte à tous les styles et accompagne chacun de vos déplacements avec distinction.</p>
            </div>
            ) : (
                <p>NULL</p>
        )}
    </div>
  )
}

export default DescriptionDetails
