import React from 'react'
import Header from '../components/Header'
import SpecialitySymptoms from '../components/SpecialitySymptoms'
import TopDoctors from '../components/TopDoctors'

import DocFooter from '../components/DocFooter'

const Home = () => {
  return (
    <div>
      <Header/>
      <SpecialitySymptoms/>
      <TopDoctors/>
      <DocFooter/>
    </div>
  )
}

export default Home