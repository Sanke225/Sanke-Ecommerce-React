import { Link } from "react-router-dom"

function MarqueContact() {
    return (
        <div>
            <div className="carousel w-full bg-blue-100">
                <div className="carousel-item w-full">
                    <div id="item1" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-center items-center max-w-7xl mx-auto">
                        <div>
                            <Link>
                                <img src="/marque4.webp" className=" lg:w-50 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>
                        <div>
                            <Link>
                                <img src="/marque2.webp" className="w-20 lg:w-30 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>
                        <div>
                            <Link>
                                <img src="/marque3.webp" className="w-30 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>
                        <div>
                            <Link>
                                <img src="/marque5.webp" className="w-45 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>

                        <div>
                            <Link>
                                <img src="/marque1.webp" className="w-45 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>
                        <div>
                            <Link>
                                <img src="/marque14.webp" className="w-20 lg:w-30 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>
                        <div>
                            <Link>
                                <img src="/marque18.webp" className="w-30 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>
                        <div>
                            <Link>
                                <img src="/marque34.webp" className="w-45 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>

                        <div>
                            <Link>
                                <img src="/marque18.webp" className="w-45 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>
                        <div>
                            <Link>
                                <img src="/marque17.webp" className="w-20 lg:w-30 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>
                        <div>
                            <Link>
                                <img src="/marque19.webp" className="w-30 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>
                        <div>
                            <Link>
                                <img src="/marque28.webp" className="w-45 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>
                    </div>
                </div>


                <div id="item2" className="carousel-item w-full">
                    <div id="item1" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-center items-center max-w-7xl mx-auto">
                        <div>
                            <Link>
                                <img src="/marque16.webp" className=" lg:w-30 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>
                        <div>
                            <Link>
                                <img src="/marque20.webp" className="w-30 lg:w-30 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>
                        <div>
                            <Link>
                                <img src="/marque36.webp" className="w-30 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>
                        <div>
                            <Link>
                                <img src="/marque22.webp" className="w-45 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>

                        <div>
                            <Link>
                                <img src="/marque30.webp" className="w-30 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>
                        <div>
                            <Link>
                                <img src="/marque27.webp" className="w-30 lg:w-30 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>
                        <div>
                            <Link>
                                <img src="/marque32.webp" className="w-30 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>
                        <div>
                            <Link>
                                <img src="/marque11.webp" className="w-30 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>

                        <div>
                            <Link>
                                <img src="/marque24.webp" className="w-30 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>
                        <div>
                            <Link>
                                <img src="/marque221.webp" className="w-30 lg:w-30 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>
                        <div>
                            <Link>
                                <img src="/marque21.webp" className="w-30 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>
                        <div>
                            <Link>
                                <img src="/marque15.webp" className="w-30 hover:shadow-2xl rounded" alt="" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex w-full justify-center gap-2 py-2 mb-10">
                <a href="#item1" className="btn btn-xs">1</a>
                <a href="#item2" className="btn btn-xs">2</a>
            </div>
        </div>
    )
}

export default MarqueContact
