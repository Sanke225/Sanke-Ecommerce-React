import { IoReturnUpBackSharp } from "react-icons/io5";
import { Link } from "react-router-dom";

function RetourDetails() {
  return (
    <div className="mt-10 lg:mt-20 max-w-7xl mx-auto">
        <Link to='/Boutique'>
            <p className="flex items-center gap-5 text-2xl font-mono"> <IoReturnUpBackSharp className="text-5xl"/> Retour dans la boutique</p>
        </Link>
    </div>
  )
}

export default RetourDetails
