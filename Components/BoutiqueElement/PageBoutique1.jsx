import { MdOutlineNavigateNext } from "react-icons/md";


function PageBoutique1() {
    return (
        <div className='px-5 lg:px-46'>
            <div className="max-w-2xl mr-auto">
                <h3 className='text-lg lg:text-4xl font-serif py-5 lg:py-10'> - Explorer nos sneakers</h3>
                <p className="font-mono">Mettez la main sur les modèles de sneakers les plus emblématiques ou les sorties de sneakers les plus recherchées dans notre boutique en ligne. Chez FOOTDISTRICT, nous vous proposons une sélection qui combine les dernières sorties, les classiques OG et les éditions limitées des meilleures marques.</p>
            </div>
            <div className="py-10">
                <h3 className="text-center font-serif text-lg lg:text-4xl">SNEAKERS</h3>
            </div>
            <div className='flex gap-3 justify-center'>
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-5">
                    <div>
                    <button className='btn bg-white text-xl font-mono btn-lg flex gap-0 lg:gap-20 hover:bg-blue-100/80 '>Prix <span> <MdOutlineNavigateNext /> </span> </button>
                    </div>
                    <div>
                    <button className='btn bg-white text-xl font-mono btn-lg flex gap-0 lg:gap-20 hover:bg-blue-100/80'>Marque <span> <MdOutlineNavigateNext /> </span> </button>
                    </div>
                    <div>
                    <button className='btn bg-white text-xl font-mono btn-lg flex gap-0 lg:gap-20 hover:bg-blue-100/80'>Couleur <span> <MdOutlineNavigateNext /> </span> </button>
                    </div>
                    <div>
                    <button className='btn bg-white text-xl font-mono btn-lg flex gap-0 lg:gap-20 hover:bg-blue-100/80'>Taille <span> <MdOutlineNavigateNext /> </span> </button>
                    </div>
                    <button className='btn bg-white text-xl font-mono btn-lg flex gap-0 lg:gap-20 hover:bg-blue-100/80'>Rabbais <span> <MdOutlineNavigateNext /> </span> </button>
                </div>
            </div>
        </div>
    )
}

export default PageBoutique1
