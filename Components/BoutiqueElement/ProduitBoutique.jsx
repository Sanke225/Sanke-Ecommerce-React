import { useEffect, useState } from 'react'
import { ref, onValue } from 'firebase/database'
import { BaseDeDonnees } from '../../src/firebaseConfig'
import { Link } from 'react-router-dom'
import { TbEyeShare } from "react-icons/tb";
import { MdAddShoppingCart } from "react-icons/md";


function ProduitBoutique() {

  const [ProduitsListe, setProduitsListe] = useState([])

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
        setProduitsListe(tableau)
      } else {
        setProduitsListe([])
      }
    })
  }, [])


  return (
    <div className='grid grid-cols-4 md:grid-cols-3 gap-15 lg:grid-cols-4 px-11 lg:px-30 py-10 lg:py-20'>
      {ProduitsListe && ProduitsListe.length > 0 && ProduitsListe.map(item => (

        <div key={item.id} className='card bg-base-100 w-96 h-150 shadow-sm flex  '>
          <Link to={`/details/${item.id}`}>
              <img src={item.image} className='' alt="" />
          </Link>
          <div className='card-body'>
            <div>
              <h3 className='font-serif text-xl'> {item.designation} </h3>
              <p className='font-mono text-base'> {item.description} </p>
              <p className='font-mono text-xs badge mt-5 bg-blue-500 text-white'> Stock restant : {item.qte} </p>
            </div>
            <div className='flex gap-5 justify-end'>
              <Link to={`/details/${item.id}`} className='border-2 border-blue-500 p-1'>
                  <TbEyeShare className='text-4xl'/>
              </Link>
              <Link className=' border-2 border-blue-500 p-1'>
                <MdAddShoppingCart className='text-4xl'/>
              </Link>
            </div>
            
          </div> 
        </div>
          
      ) )}
    </div>
  )
}

export default ProduitBoutique
