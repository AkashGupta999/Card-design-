import React, { useRef } from 'react'
import Card from './Card'

function Forground() {
  const ref=useRef(null)

  const data=[
    {desc:"Background color of the card will be displayed",filesize:"0.9mb",close:true,tag:{isopen:true,tagTitle:"Downloadnow",tagcolor:"green"}
  },
 {desc:"Background color of the card will be displayed",filesize:"0.9mb",close:true,tag:{isopen:true,tagTitle:"upload now",tagcolor:"blue"}
  },
   {desc:"Background color of the card will be displayed",filesize:"0.9mb",close:true,tag:{isopen:true,tagTitle:"Downloadnow",tagcolor:"green"}
  }
  

  ]
  return (
    <div ref={ref} className=' fixed w-full h-full fixed top-0 left-0 z-[3] bg-sky-800/2 flex flex-wrap gap-5 p-5'>
    {data.map((item,index)=>(
      <Card data={item} reference={ref} />
    ))}
       {/* <Card/> */}
    </div>
  )
}

export default Forground