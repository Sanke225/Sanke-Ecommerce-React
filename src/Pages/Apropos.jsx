import React from 'react'
import HeroApropos from '../../Components/AproposElement/HeroApropos'
import ProccessusApropos from '../../Components/AproposElement/ProccessusApropos'
import AproposMission from '../../Components/AproposElement/AproposMission'
import UtilisateurApropos from '../../Components/AproposElement/UtilisateurApropos'
import Newsletters from '../../Components/AproposElement/Newsletters'

function Apropos() {
  return (
    <>
      <HeroApropos />
      <ProccessusApropos />
      <AproposMission />
      <UtilisateurApropos />
      <Newsletters />
    </>
  )
}

export default Apropos
