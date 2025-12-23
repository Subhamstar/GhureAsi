// import Hero from 'components/custom/Hero'
import Hero from '../components/custom/Hero'
import './CreateTrip.css'

import React from 'react'
// import CreateTripAi from './CreateTripAi'

function CreateTrip() {
  return (
    <div className=" bg-black p-4 flex-grow">
       {/* <h2 className="text-white">This is CreateTrip</h2> */}
        <Hero />
    </div>
  )
}

export default CreateTrip