import HeroCarousel from '../../Components/AcceuilElement/HeroCarousel/HeroCarousel'
import AfficheCardBoutique from '../../Components/AcceuilElement/Pages Acceuil/AfficheCardBoutique'
import GrandBgAcceuil from '../../Components/AcceuilElement/Pages Acceuil/GrandBgAcceuil'
import GrandImageAcceuil from '../../Components/AcceuilElement/Pages Acceuil/GrandImageAcceuil'
import PageSousHero from '../../Components/AcceuilElement/Pages Acceuil/PageSousHero'
import ShopMode from '../../Components/AcceuilElement/Pages Acceuil/ShopMode'
import Newsletters from '../../Components/AproposElement/Newsletters'
import PageBoutique from '../../Components/BoutiqueElement/PageBoutique'
import PageBoutique0 from '../../Components/BoutiqueElement/PageBoutique0'
import MarqueContact from '../../Components/ContactElement/MarqueContact'

function Acceuil() {
  return (
    <>
      <HeroCarousel />
      <PageBoutique0 />
      <PageBoutique />
      <PageSousHero />
      <GrandImageAcceuil />
      <GrandBgAcceuil />
      <AfficheCardBoutique />
      <MarqueContact />
      <ShopMode />
      <Newsletters />
    </>
  )
}

export default Acceuil
