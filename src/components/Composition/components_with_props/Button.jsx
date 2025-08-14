export default function Btn ({label,...rest}) {
    return (
       <button {...rest}>{label}</button>
    )
}