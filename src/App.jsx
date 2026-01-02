// use of useState, sending data as props
import { useState } from "react"
import data from "./data"
import Tours from "./Tours"
import { useGSAP } from '@gsap/react'
import gsap from "gsap";
import { useRef } from 'react';


function App() {

  const toursRef = useRef();

  useGSAP(()=>{
    gsap.from(toursRef.current,{
      duration:1,
      opacity:0,
      y:50
    })
  })
  
  const[tours, setTours] = useState(data);

  function reloadHandler(){
    setTours(data);
  }

  function removeTour(id){
    
    // console.log(tours.filter((tour) => tour.id != id));
    setTours( tours.filter((tour) => tour.id != id) );
  
  }

  if(tours.length == 0){
    
    return(
      <div className="h-[100vh] w-full flex items-center justify-center">
        <div className="flex items-center justify-center flex-col gap-4">
          <p className="text-xl">No Cards Left</p>
          <button onClick={reloadHandler} className="bg-blue-500 py-[4px] px-4 rounded-lg">Reload</button>
        </div>
      </div>
    )
  }

  return (
    <div ref={toursRef} className="w-full h-[100vh] flex items-center flex-col gap-10 mt-8">
      <h2 className="text-4xl text-gray-200">PLAN WITH DEV</h2>

      {/* now this will render a cards component for all cards, card data wil be send a prop */}
      {/* Method-1: tours={tours} A single prop named tours is created inside the Tours component */}

      {/* Method-2: using Prop Spreading {...tours} */}
      
      <Tours tours={tours} removeTour={removeTour}></Tours>

    </div>
  )
}

export default App