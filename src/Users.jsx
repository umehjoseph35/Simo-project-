import {
  useFetch
} from "./useFetch";

export default function Users() {
  const {
    data,
    loading
  } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  if (loading) {
    return (
      <div className='w-full h-[80vh] flex items-center justify-center gap-2 '>
        <div className='w-10 h-10 border-4 border-gray-400 border-l-green-500 rounded-full animate-spin'></div>
        <h1 className="text-2xl font-bold">
          Loading...
        </h1>
      </div>
    );
  }

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">Users</h1>

      {data.map((user) => (
        <p key={user.id}>
          {user.name}
        </p>
      ))}
    </div>
  );
}