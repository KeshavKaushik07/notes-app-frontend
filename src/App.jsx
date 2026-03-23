import React from 'react'
import NavBar from './components/NavBar'
import Home from './components/Home'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const App = () => {

  return (
    <>
      <BrowserRouter>
       
      <Routes>
        <Route path='/' element={<NavBar Element={Home}/>}/>
        <Route/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App