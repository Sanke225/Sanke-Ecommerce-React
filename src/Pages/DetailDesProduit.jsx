import React from 'react'
import DetailsHero from '../../Components/DetailsElement/DetailsHero'
import PageDetails from '../../Components/DetailsElement/PageDetails'
import RetourDetails from '../../Components/DetailsElement/RetourDetails'
import DescriptionDetails from '../../Components/DetailsElement/DescriptionDetails'
import PageBoutique from '../../Components/BoutiqueElement/PageBoutique'

function DetailDesProduit() {
  return (
    <>
    <DetailsHero />
    <RetourDetails />
    <PageDetails />
    <DescriptionDetails />
    <PageBoutique />
    </>
  )
}

export default DetailDesProduit
