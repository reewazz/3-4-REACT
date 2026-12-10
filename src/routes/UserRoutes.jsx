import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const UserRoutes = () => {
       const token  = localStorage.getItem("token") || null
       const user  = JSON.parse(localStorage.getItem("user"))

    if(!token ) {
        return <Navigate to={"/login"} replace />
    }

    if (token && user.role !=="USER") {
        return <Navigate to={"/login"} replace />
        
    }
  return (
    <div>
      (parent)
       Userko Navbar xuttai banam
       <Outlet/>

        
        
         </div>
  )
}

export default UserRoutes