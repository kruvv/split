import { useState } from 'react'
import left from './assets/left.jpg'
import right from './assets/right.jpg'
import { Split } from './components/split/split'

function App() {


  return (
    <div style={{display:'flex', justifyContent: 'center', alignItems: 'center', background: '#357EFE', height:'100vh'}}>
      <Split left={left} right={right}/>

    </div>
  )
}

export default App
