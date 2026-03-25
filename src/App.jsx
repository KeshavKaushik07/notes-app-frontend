import React from 'react'
import NavBar from './components/NavBar'
import Home from './components/Home'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Settings from './components/Settings';
import { AuthProvider } from "./contaxt/UserContext";

const App = () => {

  return (
    <>
    <AuthProvider>
      <BrowserRouter>
       
      <Routes>
        <Route path='/' element={<NavBar Element={Home}/>}/>
        <Route path='/settings' element={<NavBar Element={Settings}/>}/>
        <Route/>
      </Routes>
      </BrowserRouter>
      </AuthProvider>
    </>
  )
}

export default App