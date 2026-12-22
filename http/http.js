import axios from "axios";
import { useContext } from "react";
import { AuthContext } from "../src/context/AuthContext";

 

const token  = localStorage.getItem("token")


 export async function GetRequest (path) {
 const response  =  await axios.get(`http://localhost:8000/${path}`,{
        headers : {
          Authorization : `Bearer ${token}`
        }
      })
      return response.data
 }
 
