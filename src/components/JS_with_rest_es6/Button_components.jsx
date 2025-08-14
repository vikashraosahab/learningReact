export default function ButtonComponent ({label,...rest}) {
    return (
        <button {...rest}>{label}</button>
    )
}