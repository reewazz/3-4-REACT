import axios from "axios";
import { useContext } from "react";
import { AuthContext } from "../src/context/AuthContext";

 

const token  = localStorage.getItem("token")
export const APIURL = import.meta.env.VITE_API_URL


 export async function GetRequest (path) {
 const response  =  await axios.get(`${APIURL}/${path}`,{
        headers : {
          Authorization : `Bearer ${token}`
        }
      })
      return response.data
 }
 
