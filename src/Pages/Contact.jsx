import HeroContact from '../../Components/ContactElement/HeroContact'
import ContactPage1 from '../../Components/ContactElement/ContactPage1'
import ContactPage2 from '../../Components/ContactElement/ContactPage2'
import Contactassistance from '../../Components/ContactElement/Contactassistance'
import ContactForm from '../../Components/ContactElement/ContactForm'
import MarqueContact from '../../Components/ContactElement/MarqueContact'

function Contact() {
  return (
    <div>
      <HeroContact />
      <ContactPage1 />
      <ContactPage2 />
      <Contactassistance />
      <ContactForm />
      <MarqueContact />
    </div>
  )
}

export default Contact
