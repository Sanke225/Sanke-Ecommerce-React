import { BrowserRouter, Route, Routes, } from "react-router-dom"
import Navbar from "../Components/Navbar"
import Acceuil from '../src/Pages/Acceuil'
import Boutique from '../src/Pages/Boutique'
import Apropos from '../src/Pages/Apropos'
import Contact from '../src/Pages/Contact'
import Panier from '../Components/Panier'
import ConfirmationCommande from "../Components/ConfirmationCommande"
import DetailsDesProduit from "./Pages/DetailDesProduit"
import AddProduit from "../Components/AddProduit"
import Page404 from '../src/Pages/Page404'
import Footer from "../Components/Footer"
import { ToastContainer } from "react-toastify"
import { Bounce } from "react-toastify"



function App() {

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Acceuil />} />
        <Route path="/boutique" element={<Boutique />} />
        <Route path="/apropos" element={<Apropos />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/panier" element={<Panier />} />
        <Route path="/checkout" element={<ConfirmationCommande />} />
        <Route path="/details/:id" element={<DetailsDesProduit />} />
        <Route path="/new-produit" element={<AddProduit />} />

        <Route path="/*" element={<Page404 />} />
      </Routes>
      <Footer />

      {/*Pour les alerts toats (notification dans l'application, in app) */}
      {/*Ensuite aller créer un fichier de controleurs pour le toast */}
      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />

    </BrowserRouter>
  )
}

export default App
