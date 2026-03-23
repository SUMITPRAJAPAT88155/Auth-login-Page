import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Userprovider from './Context/userprovider'
import Login from './Componate/Login'
import Profile from './Componate/Profile'

function App() {
  

  return (
    <>
      <Userprovider>
          <Login/>
          <Profile/>
      </Userprovider>
    </>
  )
}

export default App
