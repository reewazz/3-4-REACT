
import React, { useContext, useState } from 'react'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'

const Login = () => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const {setUser,setToken} = useContext(AuthContext)

  const handleLogin = async (e) => {
    e.preventDefault()

    try {
        const body  = {
            email : email,
            password : password
        }
      const response = await axios.post(
        "http://localhost:8000/auth/login",
       body
      )

      // Store token in localStorage
      localStorage.setItem("token", response.data.token)

      // Store user data in localStorage
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      )

     

      alert("Login successful!")

     
    } catch (error) {
      alert(error.response?.data?.message || "Login failed")
    }
  }

  return (
    <div>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">
          Login
        </button>

      </form>
    </div>
  )
}

export default Login
