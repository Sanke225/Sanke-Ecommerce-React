import { onValue, ref } from 'firebase/database'
import { Link, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import { useState } from 'react'
import { BaseDeDonnees } from '../../../src/firebaseConfig'

function PageSousHero() {

    const [produitsVedette, setProduitsVedette] = useState([])
    const { id } = useParams

    useEffect (() => {
        const produitsRef = ref(BaseDeDonnees, `produits`)

        onValue(produitsRef, (snapshot) => {
            const data = snapshot.val()
                if (data) {
                    const tableau = Object.keys(data).map(key =>({
                        id: key,
                        ...data[key]
                    }))
                    setProduitsVedette(tableau.slice(0, 4))
                }
            
        })
    }, [id])
    return (
        <div className='flex max-w-7xl mx-auto'>
            {produitsVedette && produitsVedette.length > 0 && produitsVedette.map(item => (
                <div className='grid grid-cols1 lg:grid-cols-4 gap-5'>
                        <div className='flex-col w-[430%] hover:shadow-2xl hover:translate-5 transition-all duration-1000'>
                            <Link to={`/details/${item.id}`}>
                                <img src={item.image} className='' alt="" />
                            </Link>
                            <h3 className='font-serif mt-2 text-xl lg:text-2xl'> {item.designation} </h3>
                        </div>
                </div>
            ))}
                
        </div>
    )
}

export default PageSousHero
