import TodoList from "./Todos";

export default function TodoHome () {
    const data = [
        {id:1,text:'Learn React js'},
        {id:2, text : "Learn Next js"},
        {id:3, text : "Learn Node js"}
    ]
    return (
        <TodoList Todos = {data} />
    )
}