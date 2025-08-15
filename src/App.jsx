import useFetch from "./components/Hooks/customHooks/useFetch";

export default function App() {
  const { data: users, isLoading, error } = useFetch("https://my-json-server.typicode.com/typicode/demo/posts");

  if (isLoading) return <h1>Currently loading...</h1>;
  if (error) return <h1>Some error occurred...</h1>;

  return (
    <ul>
      {users && users.map((item) => (
        <li key={item.id}>{item.title}</li>
      ))}
    </ul>
  );
}