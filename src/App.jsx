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
            <Route path='/' element={<NavBar Element={Home} />} />
            <Route path='/settings' element={<NavBar Element={Settings} />} />
            <Route />
          </Routes>
        </BrowserRouter>
      </AuthProvider>

      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />

        <Route
          path="settings"
          element={
            <PrivateRoute>
              <Settings />
            </PrivateRoute>
          }
        />
      </Route>
    </>
  )
}

export default App