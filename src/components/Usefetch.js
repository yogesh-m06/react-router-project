import {useEffect, useState} from 'react'
import axios from "axios"
function Usefetch (Url) {
  const [product, setProduct] = useState([]);
  const [error, setError] = useState("");
  const [isloading, setIsloading] = useState(true);

    useEffect (()=>{

         let fetchApi =  async()=>{ 

    try{
        //  let respones = await fetch(Url)
         let respones = await axios.get(Url)
        setProduct(respones.data)
    }
catch (error){
    setError(error.message)

}
finally{
    setIsloading(false)

}

         };
         fetchApi()
    },[])
    return{product,error,isloading,setProduct}




}

export default Usefetch