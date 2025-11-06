import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Componentes from './Componentes'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Componentes />
    </>
  )
}

export default App
