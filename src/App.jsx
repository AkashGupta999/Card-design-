import React from 'react'
import Background from './components/Background'
import Forground from './components/Forground'

function App() {
  const data=[
    {desc:""}
  ]
  return (
    <div className='relative min-w-screen min-h-screen bg-zinc-800'>
    <Background/>
    <Forground/>
  
    </div>
  )
}


export default App
