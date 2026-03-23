import React from 'react'
import NavBar from './components/NavBar'
import Home from './components/Home'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Settings from './components/Settings';

const App = () => {

  return (
    <>
      <BrowserRouter>
       
      <Routes>
        <Route path='/' element={<NavBar Element={Home}/>}/>
        <Route path='/settings' element={<NavBar Element={Settings}/>}/>
        <Route/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App