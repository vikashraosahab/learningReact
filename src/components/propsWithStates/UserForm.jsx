'use client'
import React from "react"
export default function UserForms ({name,newState}) {
    function userName (e) {
      newState(e.target.value)
    }
    return (
        <>
         <label>Enter Name : </label>
         <input type="text" value={name} onChange={userName} />
         <p>{name}</p>
         <p>{name === "Vikash Yadav" ? "Demmy Name" : "correct Name"} </p>
        </>
    )
}