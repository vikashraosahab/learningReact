export default function TodoList ({Todos}) {
    return (
        <ul>
          {Todos.map((todo)=> <li key={todo.id}>{todo.text}</li>)}
        </ul>
    )
}