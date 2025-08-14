export default function ConditionalState ({isLogged}) {
    return (
        <>
         <h1>{isLogged ? "User is logged in" : "User is need to login or sign Up"} </h1>
        </>
    )
}