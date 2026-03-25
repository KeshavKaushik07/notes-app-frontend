import React, { createContext, useContext, useState } from 'react'

const AuthContaxt = createContext();

export const AuthProvider = ({children}) => {
    const [userData,setUserData] = useState({});// Object.keys(userData).length
    const [token,setToken] = useState("");

    return (
        <AuthContaxt.Provider value={{userData,token}}>
            {children}
        </AuthContaxt.Provider>
    )

}

export const useAuth = () => useContext(AuthContaxt);