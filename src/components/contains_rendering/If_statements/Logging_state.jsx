
export default function LoggedState ({isLogged}) {
    if (isLogged) {
        return <h1>User is already login </h1>
    }
    return <h1>User is not logged</h1>
}