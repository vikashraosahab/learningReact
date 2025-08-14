import React,{useMemo,useState} from 'react'

export default function useMemoState () {
	const [num,setNum] = useState (19)
	function fib (num) {
		if (num <= 1) return num;
		return fib (num - 1) + fib (num - 2);
	}
	const Result = useMemo (()=>fib (num),[num])
	return (
      <React.Fragment>
      	  <input onChange={(e)=>setNum(e.target.value)} value={num}/>
         <h2>{Result}</h2>
      </React.Fragment>
	)
}