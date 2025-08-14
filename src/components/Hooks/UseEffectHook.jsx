import {useState,useEffect} from 'react'

export default function useEffectHook () {
    let [isLoading,setLoading] = useState(true)
    let [data,setData] = useState([])
    useEffect (()=>{
        setTimeout(()=>{
         const url = "https://my-json-server.typicode.com/typicode/demo/posts"
         const fetchingData = async ()=>{
            const api = await fetch(url);
            if (api.status >= 200 && api.status < 300) {
                if (api.ok != true) {
                    throw new Error (api.status)
                }
                const res = await api.json ()
                setData(res)
            }
         }
         fetchingData ()
         setLoading (false)
        },1000)
    },[])
    return (
        <>
          {isLoading ? <h1>Loading...</h1> : <div>{data.map(item=> (<h2 key= {item.id}>{item.title}</h2>))} </div>}
        </>
    )
}