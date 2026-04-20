import { TbTruckDelivery } from "react-icons/tb";
import { IoCalendarNumberOutline } from "react-icons/io5";
import { IoCardOutline } from "react-icons/io5";
import { Link } from "react-router-dom";

function ShopMode() {

    const image = [
        "/mode1.jpeg",
        "/mode2.jpeg",
        "/mode3.jpeg"
    ]


    return (
        <div className='grid grid-cols-1 lg:grid-cols-2'>
            {image.map((image, index) => (
                <div>
                    <img key={index} src={image} alt="{`image-${index}`}" />
                </div>
            ))}
            <div className='border m-1 grid grid-cols-1  lg:grid-cols-2'>
                <div>

                </div>
                <div>
                    <div>

                    </div>
                    <div className="flex flex-col ">
                        <div>
                            <h3 className="text-2xl lg:text-4xl font-serif my-8 lg:my-15">Nom du produit</h3>
                            <p className='font-mono my-5'>Livraison: 4-6 jours ouvrés</p>
                            <p className='font-mono mb-5 flex gap-3'> <TbTruckDelivery className='text-2xl' /> Livraison gratuite à partir de 100000 FCFA</p>
                            <p className='font-mono mb-5 flex gap-3'> <IoCalendarNumberOutline className='text-2xl' /> Retours gratuits sous 30 jours</p>
                            <p className='font-mono mb-5 flex gap-3'> <IoCardOutline className='text-2xl' /> Paiement par mobile money ou par carte</p>
                        </div>
                        <div>
                            <Link to="/boutique" className='btn'>Acheter</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ShopMode
