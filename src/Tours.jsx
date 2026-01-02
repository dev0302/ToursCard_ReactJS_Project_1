import React from 'react'
import Card from './Card'

function Tours({tours, removeTour}) {
  // to access tours as send from parent to this child use {}

  return (

    <div className='w-9/12 mx-auto h-full flex flex-wrap items-center justify-evenly gap-y-10'>
      
        {/* using map function for all tours to give a single single tour data to each card */}

        {
          tours.map( (tour)=>{
            // sending tour data using spread operator
            return <Card {...tour} key={tour.id} removeTour={removeTour}></Card>
          } )
        }
        
    </div>
  )
}

export default Tours