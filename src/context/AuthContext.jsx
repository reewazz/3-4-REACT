import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext()

export const AuthProvider = ({children})=> {

    const [user,setUser] = useState(null)
    const [token,setToken] = useState(localStorage.getItem("token"))


    useEffect(()=> {
      
        const checkUser = async()=> {
            const res = await axios.get("http://localhost:8000/verify",{
                headers : {
                    Authorization : `Bearer ${token}`
                }
            })
            setUser(res.data)
        }

        checkUser()
    },[])

    console.log(user,"in context")
    
       return (
        <AuthContext.Provider value={{ user ,token,setUser,setToken}}>
            {children}
        </AuthContext.Provider>
    );

}

