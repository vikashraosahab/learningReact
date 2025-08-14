import UserForms from "./UserForm";
import React from "react"
export default function Form () {
    const [name,setName] = React.useState("Vikash")
    return (
        <>
         <UserForms name = {name} newState = {setName} />
         <h1>{name}</h1>
        </>
    )
}