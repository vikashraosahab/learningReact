
export default function withHoc (WrappedComponent) {
    return function Auth(props) {
        const isAuthenticated = true
        if (isAuthenticated === false) {
            return <h1>Please Login</h1>
        }
        return <WrappedComponent {...props} />
    }
}