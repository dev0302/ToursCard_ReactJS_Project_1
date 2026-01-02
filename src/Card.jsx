import { useGSAP } from '@gsap/react'
import gsap from "gsap";
import { useRef, useState } from 'react';


function Card({id, name, info, image, price, removeTour}) {

    const cardRef = useRef();

    const {contextSafe} = useGSAP();

    const animateCard = contextSafe(() => {
        console.log("hello");
        
        gsap.to(cardRef.current, {
        duration: 0.2,
        opacity:0,
        y:-100,
        scale:0.2,
        onComplete: () => removeTour(id),
        });
    });

    const description = `${info.substring(0,200)}`

    const [readMore, setReadMore] = useState(false);

    function setInfo(){
        setReadMore(!readMore)
    }



  return (
    <div  ref={cardRef} className='w-[16rem] border-2 border-opacity-25 border-white rounded-xl flex flex-col gap-2 p-2 h-[500px] justify-around'>

        <img className='max-h-[200px]' src={image} alt="nf" />

        <div>

            <p>{price}</p>
            <h2>{name}</h2>

            <p className='text-xs'>{readMore ? info : description } 

                <span onClick={setInfo} className='text-blue-400 cursor-pointer'>
                    {
                        readMore ? ` show less` : `....read more`
                    }
                </span>
            </p>


        </div>

        <button onClick={()=>{animateCard()}} className='mt-2 w-11/12 bg-red-400 mx-auto py-[6px] rounded-md'>Not Intereseted</button>

    </div>
  )
}

export default Card