import {useState,useEffect} from 'react'

export default function useFetch (url) {
    const [isLoading,setLoading] = useState (true)
    const [error,setError] = useState (null)
    const [data,setData] = useState (null)
    // USEEFFECT HOOKS FOR UDATION STATE
    useEffect (()=>{
        setLoading (true)
        fetch (url)
        .then ((res)=>{
            if (!res.ok) throw new Error ("this is error")
            else return res.json ()
        })
        .then ((data)=> setData (data))
        .catch(err=>setError(err))
        .finally(()=>setLoading(false))

        setTimeout (()=>{
           setLoading(false)
        },1000)
    },[])
    return {data,isLoading,error}
}